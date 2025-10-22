<?php

namespace App\Controllers;

use PDO;
use Exception;

/**
 * Sync Controller
 * Handles data synchronization endpoints for cross-platform sync
 */
class SyncController extends BaseController
{
    public function __construct(PDO $db)
    {
        parent::__construct($db);
    }

    /**
     * Get sync data since last timestamp
     * GET /api/sync
     */
    public function getSyncData(): void
    {
        try {
            $this->requireAuth();
            $user = $this->getCurrentUser();

            if (!$user) {
                $this->json(['error' => 'Unauthorized'], 401);
                return;
            }

            $lastSyncTimestamp = $this->getParam('lastSyncTimestamp');
            $since = $lastSyncTimestamp ? date('Y-m-d H:i:s', strtotime($lastSyncTimestamp)) : '1970-01-01 00:00:00';

            // Get changed data since last sync
            $syncData = $this->getChangedData($user['id'], $since);

            $this->json($syncData);

        } catch (Exception $e) {
            $this->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Sync data from client to server
     * POST /api/sync
     */
    public function syncFromClient(): void
    {
        try {
            $this->requireAuth();
            $user = $this->getCurrentUser();

            if (!$user) {
                $this->json(['error' => 'Unauthorized'], 401);
                return;
            }

            $input = json_decode(file_get_contents('php://input'), true);
            if (!$input) {
                $this->json(['error' => 'Invalid JSON input'], 400);
                return;
            }

            $result = $this->processClientData($user['id'], $input);
            $this->json($result);

        } catch (Exception $e) {
            $this->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Perform bidirectional sync
     * POST /api/sync/bidirectional
     */
    public function bidirectionalSync(): void
    {
        try {
            $this->requireAuth();
            $user = $this->getCurrentUser();

            if (!$user) {
                $this->json(['error' => 'Unauthorized'], 401);
                return;
            }

            $input = json_decode(file_get_contents('php://input'), true);
            if (!$input) {
                $this->json(['error' => 'Invalid JSON input'], 400);
                return;
            }

            // First sync client data to server
            $syncResult = $this->processClientData($user['id'], $input);

            // Then get server data for client
            $lastSyncTimestamp = $input['lastSyncTimestamp'] ?? null;
            $since = $lastSyncTimestamp ? date('Y-m-d H:i:s', strtotime($lastSyncTimestamp)) : '1970-01-01 00:00:00';
            $serverData = $this->getChangedData($user['id'], $since);

            $result = array_merge($syncResult, ['serverData' => $serverData]);
            $this->json($result);

        } catch (Exception $e) {
            $this->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Get changed data since timestamp
     */
    private function getChangedData(string $userId, string $since): array
    {
        $syncData = [
            'lastSyncTimestamp' => date('c'),
        ];

        // Get changed packages (all packages as they don't belong to users)
        $stmt = $this->db->prepare("SELECT * FROM packages WHERE updated_at > ?");
        $stmt->execute([$since]);
        $syncData['packages'] = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get changed orders for user
        $stmt = $this->db->prepare("SELECT * FROM orders WHERE user_id = ? AND updated_at > ?");
        $stmt->execute([$userId, $since]);
        $syncData['orders'] = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get changed payments for user
        $stmt = $this->db->prepare("SELECT * FROM payments WHERE user_id = ? AND updated_at > ?");
        $stmt->execute([$userId, $since]);
        $syncData['payments'] = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get changed user services for user
        $stmt = $this->db->prepare("SELECT * FROM user_services WHERE user_id = ? AND updated_at > ?");
        $stmt->execute([$userId, $since]);
        $syncData['userServices'] = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get changed API keys for user
        $stmt = $this->db->prepare("SELECT * FROM api_keys WHERE user_id = ? AND updated_at > ?");
        $stmt->execute([$userId, $since]);
        $syncData['apiKeys'] = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return $syncData;
    }

    /**
     * Process client data and sync to server
     */
    private function processClientData(string $userId, array $clientData): array
    {
        $result = [
            'success' => true,
            'syncedRecords' => 0,
            'conflicts' => [],
            'errors' => [],
            'lastSyncTimestamp' => date('c'),
        ];

        try {
            // Sync orders
            if (isset($clientData['orders']) && is_array($clientData['orders'])) {
                foreach ($clientData['orders'] as $order) {
                    try {
                        $this->syncOrder($userId, $order);
                        $result['syncedRecords']++;
                    } catch (Exception $e) {
                        $result['errors'][] = "Order {$order['id']}: " . $e->getMessage();
                    }
                }
            }

            // Sync payments
            if (isset($clientData['payments']) && is_array($clientData['payments'])) {
                foreach ($clientData['payments'] as $payment) {
                    try {
                        $this->syncPayment($userId, $payment);
                        $result['syncedRecords']++;
                    } catch (Exception $e) {
                        $result['errors'][] = "Payment {$payment['id']}: " . $e->getMessage();
                    }
                }
            }

            // Sync user services
            if (isset($clientData['userServices']) && is_array($clientData['userServices'])) {
                foreach ($clientData['userServices'] as $userService) {
                    try {
                        $this->syncUserService($userId, $userService);
                        $result['syncedRecords']++;
                    } catch (Exception $e) {
                        $result['errors'][] = "UserService {$userService['id']}: " . $e->getMessage();
                    }
                }
            }

            // Sync API keys
            if (isset($clientData['apiKeys']) && is_array($clientData['apiKeys'])) {
                foreach ($clientData['apiKeys'] as $apiKey) {
                    try {
                        $this->syncApiKey($userId, $apiKey);
                        $result['syncedRecords']++;
                    } catch (Exception $e) {
                        $result['errors'][] = "ApiKey {$apiKey['id']}: " . $e->getMessage();
                    }
                }
            }

        } catch (Exception $e) {
            $result['success'] = false;
            $result['errors'][] = $e->getMessage();
        }

        return $result;
    }

    private function syncOrder(string $userId, array $orderData): void
    {
        // Check if order exists
        $stmt = $this->db->prepare("SELECT id, updated_at FROM orders WHERE id = ?");
        $stmt->execute([$orderData['id']]);
        $existing = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($existing) {
            // Update if client data is newer
            $clientUpdated = strtotime($orderData['updatedAt']);
            $serverUpdated = strtotime($existing['updated_at']);

            if ($clientUpdated > $serverUpdated) {
                $stmt = $this->db->prepare("
                    UPDATE orders SET
                        status = ?,
                        amount = ?,
                        metadata = ?,
                        updated_at = NOW()
                    WHERE id = ?
                ");
                $stmt->execute([
                    $orderData['status'],
                    $orderData['amount'],
                    json_encode($orderData['metadata'] ?? []),
                    $orderData['id']
                ]);
            }
        } else {
            // Create new order
            $stmt = $this->db->prepare("
                INSERT INTO orders (id, user_id, package_id, status, amount, currency, metadata, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
            ");
            $stmt->execute([
                $orderData['id'],
                $userId,
                $orderData['packageId'],
                $orderData['status'],
                $orderData['amount'],
                $orderData['currency'] ?? 'USD',
                json_encode($orderData['metadata'] ?? [])
            ]);
        }
    }

    private function syncPayment(string $userId, array $paymentData): void
    {
        // Check if payment exists
        $stmt = $this->db->prepare("SELECT id, updated_at FROM payments WHERE id = ?");
        $stmt->execute([$paymentData['id']]);
        $existing = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($existing) {
            // Update if client data is newer
            $clientUpdated = strtotime($paymentData['updatedAt']);
            $serverUpdated = strtotime($existing['updated_at']);

            if ($clientUpdated > $serverUpdated) {
                $stmt = $this->db->prepare("
                    UPDATE payments SET
                        status = ?,
                        method = ?,
                        stripe_payment_intent_id = ?,
                        metadata = ?,
                        updated_at = NOW()
                    WHERE id = ?
                ");
                $stmt->execute([
                    $paymentData['status'],
                    $paymentData['method'],
                    $paymentData['stripePaymentIntentId'] ?? null,
                    json_encode($paymentData['metadata'] ?? []),
                    $paymentData['id']
                ]);
            }
        } else {
            // Create new payment
            $stmt = $this->db->prepare("
                INSERT INTO payments (id, order_id, user_id, amount, currency, status, method, stripe_payment_intent_id, metadata, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
            ");
            $stmt->execute([
                $paymentData['id'],
                $paymentData['orderId'],
                $userId,
                $paymentData['amount'],
                $paymentData['currency'] ?? 'USD',
                $paymentData['status'],
                $paymentData['method'],
                $paymentData['stripePaymentIntentId'] ?? null,
                json_encode($paymentData['metadata'] ?? [])
            ]);
        }
    }

    private function syncUserService(string $userId, array $userServiceData): void
    {
        // Check if user service exists
        $stmt = $this->db->prepare("SELECT id, updated_at FROM user_services WHERE id = ?");
        $stmt->execute([$userServiceData['id']]);
        $existing = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($existing) {
            // Update if client data is newer
            $clientUpdated = strtotime($userServiceData['updatedAt']);
            $serverUpdated = strtotime($existing['updated_at']);

            if ($clientUpdated > $serverUpdated) {
                $stmt = $this->db->prepare("
                    UPDATE user_services SET
                        expires_at = ?,
                        credits = ?,
                        is_active = ?,
                        updated_at = NOW()
                    WHERE id = ?
                ");
                $stmt->execute([
                    date('Y-m-d H:i:s', strtotime($userServiceData['expiresAt'])),
                    $userServiceData['credits'] ?? null,
                    $userServiceData['isActive'] ? 1 : 0,
                    $userServiceData['id']
                ]);
            }
        } else {
            // Create new user service
            $stmt = $this->db->prepare("
                INSERT INTO user_services (id, user_id, service_id, package_id, expires_at, credits, is_active, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
            ");
            $stmt->execute([
                $userServiceData['id'],
                $userId,
                $userServiceData['serviceId'],
                $userServiceData['packageId'] ?? null,
                date('Y-m-d H:i:s', strtotime($userServiceData['expiresAt'])),
                $userServiceData['credits'] ?? null,
                $userServiceData['isActive'] ? 1 : 0
            ]);
        }
    }

    private function syncApiKey(string $userId, array $apiKeyData): void
    {
        // Check if API key exists
        $stmt = $this->db->prepare("SELECT id, updated_at FROM api_keys WHERE id = ?");
        $stmt->execute([$apiKeyData['id']]);
        $existing = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($existing) {
            // Update if client data is newer
            $clientUpdated = strtotime($apiKeyData['updatedAt']);
            $serverUpdated = strtotime($existing['updated_at']);

            if ($clientUpdated > $serverUpdated) {
                $stmt = $this->db->prepare("
                    UPDATE api_keys SET
                        name = ?,
                        last_used = ?,
                        is_active = ?,
                        updated_at = NOW()
                    WHERE id = ?
                ");
                $stmt->execute([
                    $apiKeyData['name'],
                    $apiKeyData['lastUsed'] ? date('Y-m-d H:i:s', strtotime($apiKeyData['lastUsed'])) : null,
                    $apiKeyData['isActive'] ? 1 : 0,
                    $apiKeyData['id']
                ]);
            }
        } else {
            // Create new API key
            $stmt = $this->db->prepare("
                INSERT INTO api_keys (id, user_id, name, key, prefix, last_used, is_active, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
            ");
            $stmt->execute([
                $apiKeyData['id'],
                $userId,
                $apiKeyData['name'],
                $apiKeyData['key'],
                $apiKeyData['prefix'],
                $apiKeyData['lastUsed'] ? date('Y-m-d H:i:s', strtotime($apiKeyData['lastUsed'])) : null,
                $apiKeyData['isActive'] ? 1 : 0
            ]);
        }
    }
}