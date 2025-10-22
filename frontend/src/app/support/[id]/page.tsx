// app/support/[id]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Check,
  Star,
  Users,
  HelpCircle,
  BookOpen,
  MessageSquare,
  ArrowRight,
  Play,
  Download,
  Target,
  FileText,
  Clock,
  CheckCircle
} from "lucide-react"

interface SupportDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function SupportDetailPage({ params }: SupportDetailPageProps) {
  const { id } = await params
  const supportTopic = supportTopics.find(topic => topic.id === id)

  if (!supportTopic) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/support" className="hover:text-foreground">Support</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{supportTopic.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 md:py-24 theme-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/10 rounded-2xl">
                {supportTopic.icon}
              </div>
              <Badge variant="secondary" className="bg-white/10 text-white hover:bg-white/20 border-white/20">
                {supportTopic.category.replace('-', ' ').toUpperCase()}
              </Badge>
              <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                {supportTopic.readTime} min read
              </Badge>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {supportTopic.title}
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl">
              {supportTopic.longDescription}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-50 font-semibold">
                <Play className="mr-2 h-5 w-5" />
                Watch Tutorial
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                <Download className="mr-2 h-5 w-5" />
                Download Guide
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-2xl font-bold">{supportTopic.helpful}%</div>
                <div className="text-blue-200">Found Helpful</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{supportTopic.views}</div>
                <div className="text-blue-200">Views</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{supportTopic.lastUpdated}</div>
                <div className="text-blue-200">Last Updated</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{supportTopic.relatedArticles}</div>
                <div className="text-blue-200">Related Articles</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="overview" className="mb-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="guide">Step-by-Step Guide</TabsTrigger>
              <TabsTrigger value="troubleshooting">Troubleshooting</TabsTrigger>
              <TabsTrigger value="contact">Contact Support</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        What You&apos;ll Learn
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {supportTopic.learningObjectives.map((objective, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{objective}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Prerequisites
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {supportTopic.prerequisites.map((prereq, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm">{prereq}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Article Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Helpfulness</span>
                          <span>{supportTopic.helpful}%</span>
                        </div>
                        <Progress value={supportTopic.helpful} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Completeness</span>
                          <span>95%</span>
                        </div>
                        <Progress value={95} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Accuracy</span>
                          <span>98%</span>
                        </div>
                        <Progress value={98} />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Quick Links</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <BookOpen className="mr-2 h-4 w-4" />
                        Related Documentation
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Community Discussion
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <HelpCircle className="mr-2 h-4 w-4" />
                        Video Tutorial
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Guide Tab */}
            <TabsContent value="guide" className="mt-8">
              <div className="space-y-6">
                {supportTopic.steps.map((step, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                          {index + 1}
                        </div>
                        <CardTitle className="text-lg">{step.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{step.description}</p>
                      {step.code && (
                        <div className="bg-muted/50 p-4 rounded-lg">
                          <pre className="text-sm overflow-x-auto">
                            <code>{step.code}</code>
                          </pre>
                        </div>
                      )}
                      {step.note && (
                        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-sm text-blue-800">
                            <strong>Note:</strong> {step.note}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Troubleshooting Tab */}
            <TabsContent value="troubleshooting" className="mt-8">
              <div className="space-y-6">
                {supportTopic.troubleshooting.map((issue, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-red-600">
                        <HelpCircle className="h-5 w-5" />
                        {issue.problem}
                      </CardTitle>
                      <CardDescription>{issue.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2 text-green-600">Solution</h4>
                          <p className="text-sm text-muted-foreground mb-3">{issue.solution}</p>
                          {issue.solutionSteps && (
                            <ol className="list-decimal list-inside space-y-1 text-sm">
                              {issue.solutionSteps.map((step, stepIndex) => (
                                <li key={stepIndex}>{step}</li>
                              ))}
                            </ol>
                          )}
                        </div>
                        {issue.code && (
                          <div>
                            <h4 className="font-medium mb-2">Code Example</h4>
                            <div className="bg-muted/50 p-3 rounded-lg">
                              <pre className="text-sm overflow-x-auto">
                                <code>{issue.code}</code>
                              </pre>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Contact Support Tab */}
            <TabsContent value="contact" className="mt-8">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5" />
                      Contact Our Support Team
                    </CardTitle>
                    <CardDescription>
                      Get personalized help from our expert support team
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <MessageSquare className="h-8 w-8 mx-auto mb-2 text-primary" />
                        <h4 className="font-medium">Live Chat</h4>
                        <p className="text-sm text-muted-foreground">Instant help 24/7</p>
                        <Button className="mt-2" size="sm">Start Chat</Button>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
                        <h4 className="font-medium">Email Support</h4>
                        <p className="text-sm text-muted-foreground">&lt;2 hour response</p>
                        <Button className="mt-2" size="sm" variant="outline">Send Email</Button>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
                        <h4 className="font-medium">Community</h4>
                        <p className="text-sm text-muted-foreground">Peer support</p>
                        <Button className="mt-2" size="sm" variant="outline">Join Community</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Support Hours & Response Times
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3">Live Chat</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Monday - Friday</span>
                            <span>24/7</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Saturday - Sunday</span>
                            <span>24/7</span>
                          </div>
                          <div className="flex justify-between font-medium text-green-600">
                            <span>Average Response</span>
                            <span>&lt; 1 minute</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-3">Email Support</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Business Hours</span>
                            <span>&lt; 2 hours</span>
                          </div>
                          <div className="flex justify-between">
                            <span>After Hours</span>
                            <span>&lt; 4 hours</span>
                          </div>
                          <div className="flex justify-between font-medium text-green-600">
                            <span>Resolution Rate</span>
                            <span>95%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Related Support Topics */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              Related Help Topics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {supportTopics
                .filter(t => t.id !== supportTopic.id && t.category === supportTopic.category)
                .slice(0, 3)
                .map((relatedTopic) => (
                  <Card key={relatedTopic.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          {relatedTopic.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{relatedTopic.title}</CardTitle>
                          <CardDescription>{relatedTopic.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="outline" className="text-xs">
                          {relatedTopic.readTime} min read
                        </Badge>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-3 w-3 fill-current" />
                          {relatedTopic.helpful}%
                        </div>
                      </div>
                      <Button asChild variant="outline" className="w-full">
                        <Link href={`/support/${relatedTopic.id}`}>
                          Read Article
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Still Need Help with {supportTopic.title}?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Our support team is here to help you every step of the way.
            Get personalized assistance from our experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              <MessageSquare className="mr-2 h-5 w-5" />
              Contact Support
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Users className="mr-2 h-5 w-5" />
              Join Community
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

// Support Topics Data (would typically come from a database or API)
const supportTopics = [
  {
    id: "getting-started-guide",
    title: "Getting Started with Our Platform",
    description: "Complete guide to setting up your account and first API integration",
    category: "getting-started",
    icon: <BookOpen className="h-6 w-6" />,
    readTime: 10,
    helpful: 95,
    badge: "Most Popular",
    longDescription: "This comprehensive guide will walk you through everything you need to know to get started with our platform. From account setup to your first API call, we cover all the essential steps.",
    learningObjectives: [
      "Create and verify your account",
      "Set up your development environment",
      "Make your first API call",
      "Understand authentication and security",
      "Explore available SDKs and tools"
    ],
    prerequisites: [
      "Basic programming knowledge",
      "A valid email address",
      "Internet connection",
      "Code editor or IDE"
    ],
    views: "12.5K",
    lastUpdated: "2 days ago",
    relatedArticles: 8,
    steps: [
      {
        title: "Create Your Account",
        description: "Sign up for a free account to get started with our platform.",
        code: `curl -X POST "https://api.example.com/auth/signup" \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "your-email@example.com",
    "password": "your-secure-password"
  }'`,
        note: "You'll receive a verification email to activate your account."
      },
      {
        title: "Verify Your Email",
        description: "Click the verification link in your email to activate your account.",
        note: "This step is required before you can access the API."
      },
      {
        title: "Generate API Key",
        description: "Create your first API key in the dashboard.",
        code: `curl -X POST "https://api.example.com/keys" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "My First API Key",
    "permissions": ["read", "write"]
  }'`
      },
      {
        title: "Make Your First API Call",
        description: "Test your setup with a simple API call.",
        code: `curl -X GET "https://api.example.com/test" \\
  -H "Authorization: Bearer YOUR_API_KEY"`
      }
    ],
    troubleshooting: [
      {
        problem: "Email verification not received",
        description: "You haven't received the account verification email.",
        solution: "Check your spam folder and ensure the email address is correct. You can request a new verification email from your account settings.",
        solutionSteps: [
          "Check your spam/junk folder",
          "Verify the email address is correct",
          "Request a new verification email",
          "Contact support if issues persist"
        ]
      },
      {
        problem: "API key generation fails",
        description: "Unable to create an API key in the dashboard.",
        solution: "Ensure your account is fully verified and you have the necessary permissions. Try refreshing the page or clearing your browser cache.",
        solutionSteps: [
          "Verify your account is activated",
          "Check your account permissions",
          "Refresh the dashboard page",
          "Clear browser cache and cookies",
          "Try a different browser"
        ],
        code: `// Check account status
curl -X GET "https://api.example.com/auth/status" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"`
      }
    ]
  },
  {
    id: "api-authentication",
    title: "API Authentication & Security",
    description: "Learn how to securely authenticate your API requests",
    category: "getting-started",
    icon: <CheckCircle className="h-6 w-6" />,
    readTime: 8,
    helpful: 92,
    longDescription: "Secure authentication is crucial for protecting your API requests and data. This guide covers all authentication methods and best practices for keeping your integrations secure.",
    learningObjectives: [
      "Understand different authentication methods",
      "Implement secure API key management",
      "Use JWT tokens effectively",
      "Apply security best practices",
      "Handle authentication errors"
    ],
    prerequisites: [
      "Active account with API access",
      "Basic understanding of HTTP requests",
      "Familiarity with your programming language"
    ],
    views: "8.2K",
    lastUpdated: "1 week ago",
    relatedArticles: 6,
    steps: [
      {
        title: "Choose Authentication Method",
        description: "Select the appropriate authentication method for your use case.",
        note: "API keys are recommended for most integrations, while JWT tokens are better for user-specific operations."
      },
      {
        title: "Generate API Key",
        description: "Create a secure API key with appropriate permissions.",
        code: `curl -X POST "https://api.example.com/keys" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Production API Key",
    "permissions": ["read", "write"],
    "expires_at": "2024-12-31T23:59:59Z"
  }'`
      },
      {
        title: "Include in Requests",
        description: "Add authentication headers to all API requests.",
        code: `curl -X GET "https://api.example.com/data" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`
      },
      {
        title: "Handle Token Refresh",
        description: "Implement proper token refresh logic for long-running applications.",
        code: `// Example token refresh logic
async function refreshToken() {
  const response = await fetch('/auth/refresh', {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${currentToken}\`
    }
  });
  const { token } = await response.json();
  return token;
}`
      }
    ],
    troubleshooting: [
      {
        problem: "401 Unauthorized Error",
        description: "Your API requests are being rejected with authentication errors.",
        solution: "Verify your API key is correct, hasn't expired, and has the necessary permissions for the requested operation.",
        solutionSteps: [
          "Check API key spelling and format",
          "Verify key hasn't expired",
          "Confirm key has required permissions",
          "Test with a simple authenticated request",
          "Regenerate key if compromised"
        ],
        code: `// Test authentication
curl -X GET "https://api.example.com/auth/test" \\
  -H "Authorization: Bearer YOUR_API_KEY"`
      },
      {
        problem: "403 Forbidden Error",
        description: "Your authenticated requests are being denied access.",
        solution: "Your API key may not have the necessary permissions for this operation. Check your key's scope and permissions.",
        solutionSteps: [
          "Review API key permissions in dashboard",
          "Check operation requirements in documentation",
          "Request elevated permissions if needed",
          "Create separate keys for different operations"
        ]
      }
    ]
  },
  {
    id: "rate-limits",
    title: "Understanding Rate Limits",
    description: "How to work with API rate limits and best practices",
    category: "troubleshooting",
    icon: <Clock className="h-6 w-6" />,
    readTime: 6,
    helpful: 88,
    longDescription: "Rate limiting helps ensure fair usage and system stability. Learn how our rate limits work and how to handle them effectively in your applications.",
    learningObjectives: [
      "Understand rate limit concepts",
      "Read rate limit headers",
      "Implement retry logic",
      "Optimize request patterns",
      "Handle rate limit errors"
    ],
    prerequisites: [
      "Active API integration",
      "Understanding of HTTP headers",
      "Basic error handling knowledge"
    ],
    views: "15.3K",
    lastUpdated: "3 days ago",
    relatedArticles: 4,
    steps: [
      {
        title: "Understand Rate Limits",
        description: "Learn about our rate limiting structure and limits.",
        note: "Free tier: 1000 requests/minute, Pro tier: 10,000 requests/minute, Enterprise: Unlimited"
      },
      {
        title: "Check Rate Limit Headers",
        description: "Monitor your usage with response headers.",
        code: `curl -v -X GET "https://api.example.com/data" \\
  -H "Authorization: Bearer YOUR_API_KEY"

# Response headers include:
# X-RateLimit-Limit: 1000
# X-RateLimit-Remaining: 999
# X-RateLimit-Reset: 1638360000`
      },
      {
        title: "Implement Retry Logic",
        description: "Handle rate limit errors gracefully with exponential backoff.",
        code: `async function apiCallWithRetry(url, options, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      if (response.status === 429) {
        const resetTime = response.headers.get('X-RateLimit-Reset');
        const waitTime = Math.pow(2, i) * 1000; // Exponential backoff
        await new Promise(resolve => setTimeout(resolve, waitTime));
        continue;
      }
      return response;
    } catch (error) {
      if (i === maxRetries - 1) throw error;
    }
  }
}`
      },
      {
        title: "Optimize Request Patterns",
        description: "Use batch operations and caching to reduce request frequency.",
        code: `// Batch multiple operations
const batchRequest = {
  operations: [
    { type: 'analyze', data: 'text1' },
    { type: 'analyze', data: 'text2' },
    { type: 'analyze', data: 'text3' }
  ]
};

fetch('/batch', {
  method: 'POST',
  headers: { 'Authorization': \`Bearer \${apiKey}\` },
  body: JSON.stringify(batchRequest)
});`
      }
    ],
    troubleshooting: [
      {
        problem: "429 Too Many Requests Error",
        description: "Your requests are being rate limited.",
        solution: "Implement proper rate limit handling with exponential backoff and request batching.",
        solutionSteps: [
          "Check current rate limit status",
          "Implement exponential backoff retry logic",
          "Consider upgrading your plan for higher limits",
          "Use batch operations to reduce request count",
          "Implement request caching where appropriate"
        ],
        code: `// Check rate limit status
curl -X GET "https://api.example.com/rate-limit" \\
  -H "Authorization: Bearer YOUR_API_KEY"`
      }
    ]
  },
  {
    id: "error-handling",
    title: "API Error Handling Guide",
    description: "Comprehensive guide to handling API errors and exceptions",
    category: "troubleshooting",
    icon: <HelpCircle className="h-6 w-6" />,
    readTime: 12,
    helpful: 90,
    badge: "Essential",
    longDescription: "Proper error handling is essential for robust API integrations. This guide covers all error types, status codes, and best practices for handling them effectively.",
    learningObjectives: [
      "Understand HTTP status codes",
      "Handle different error types",
      "Implement proper logging",
      "Create user-friendly error messages",
      "Set up error monitoring and alerts"
    ],
    prerequisites: [
      "Active API integration",
      "Programming experience",
      "Understanding of HTTP protocols"
    ],
    views: "9.8K",
    lastUpdated: "1 day ago",
    relatedArticles: 7,
    steps: [
      {
        title: "Understand Error Types",
        description: "Learn about different categories of API errors.",
        note: "Client errors (4xx) vs Server errors (5xx) require different handling approaches."
      },
      {
        title: "Implement Error Handling",
        description: "Create comprehensive error handling in your application.",
        code: `class APIError extends Error {
  constructor(public status: number, message: string, public details?: any) {
    super(message);
    this.name = 'APIError';
  }
}

async function handleAPIResponse(response: Response) {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new APIError(
      response.status,
      errorData.message || 'API request failed',
      errorData
    );
  }
  return response.json();
}`
      },
      {
        title: "Add Retry Logic",
        description: "Implement smart retry logic for transient errors.",
        code: `async function apiCallWithRetry(url: string, options: RequestInit, maxRetries = 3) {
  const retryableErrors = [408, 429, 500, 502, 503, 504];

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url, options);
      await handleAPIResponse(response);
      return response;

    } catch (error) {
      const isRetryable = error instanceof APIError && retryableErrors.includes(error.status);
      const isLastAttempt = attempt === maxRetries;

      if (!isRetryable || isLastAttempt) {
        throw error;
      }

      // Exponential backoff
      const delay = Math.pow(2, attempt - 1) * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}`
      },
      {
        title: "Log and Monitor Errors",
        description: "Set up proper error logging and monitoring.",
        code: `// Error logging utility
function logAPIError(error: APIError, context: any) {
  console.error('API Error:', {
    status: error.status,
    message: error.message,
    details: error.details,
    context,
    timestamp: new Date().toISOString(),
    url: window.location.href
  });

  // Send to error monitoring service
  if (typeof window !== 'undefined' && window.errorMonitoring) {
    window.errorMonitoring.captureException(error, { extra: context });
  }
}

// Usage in API calls
try {
  const result = await apiCall('/data');
  return result;
} catch (error) {
  logAPIError(error, { endpoint: '/data', userId: currentUser?.id });
  throw error;
}`
      }
    ],
    troubleshooting: [
      {
        problem: "500 Internal Server Error",
        description: "The API is experiencing internal server issues.",
        solution: "These are usually temporary. Implement retry logic with exponential backoff. If persistent, contact support.",
        solutionSteps: [
          "Check API status page for outages",
          "Implement retry with exponential backoff",
          "Monitor error frequency",
          "Contact support if errors persist",
          "Consider implementing circuit breaker pattern"
        ]
      },
      {
        problem: "Timeout Errors",
        description: "API requests are timing out.",
        solution: "Increase timeout values and implement proper error handling for slow network conditions.",
        solutionSteps: [
          "Increase request timeout to 30+ seconds",
          "Implement request cancellation",
          "Add loading states for long operations",
          "Consider breaking large requests into smaller ones",
          "Optimize network conditions"
        ],
        code: `// Configure fetch with timeout
function fetchWithTimeout(url: string, options: RequestInit = {}, timeout = 30000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  return fetch(url, {
    ...options,
    signal: controller.signal
  }).finally(() => {
    clearTimeout(timeoutId);
  });
}`
      }
    ]
  },
  {
    id: "account-verification",
    title: "Account Verification Process",
    description: "Step-by-step guide to verify your account and unlock features",
    category: "account",
    icon: <Users className="h-6 w-6" />,
    readTime: 5,
    helpful: 87,
    longDescription: "Account verification is required to access all platform features and ensure security. This guide walks you through the verification process.",
    learningObjectives: [
      "Understand verification requirements",
      "Complete email verification",
      "Submit identity verification if needed",
      "Verify payment method for billing",
      "Access all platform features"
    ],
    prerequisites: [
      "Newly created account",
      "Valid email address",
      "Access to email inbox",
      "Government-issued ID (if required)"
    ],
    views: "6.1K",
    lastUpdated: "5 days ago",
    relatedArticles: 3,
    steps: [
      {
        title: "Check Your Email",
        description: "Look for the verification email sent to your registered address.",
        note: "The email may take a few minutes to arrive. Check your spam folder if you don't see it."
      },
      {
        title: "Click Verification Link",
        description: "Click the verification link in the email to activate your account.",
        note: "The link expires after 24 hours. Request a new one if needed."
      },
      {
        title: "Complete Profile Setup",
        description: "Fill in your profile information to complete verification.",
        code: `curl -X PUT "https://api.example.com/user/profile" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "company": "Acme Corp",
    "phone": "+1-555-0123"
  }'`
      },
      {
        title: "Verify Payment Method (Optional)",
        description: "Add a payment method to unlock premium features.",
        note: "This step is optional but required for paid plans and increased rate limits."
      }
    ],
    troubleshooting: [
      {
        problem: "Verification Email Not Received",
        description: "The verification email hasn't arrived in your inbox.",
        solution: "Check your spam folder, ensure the email address is correct, and request a new verification email.",
        solutionSteps: [
          "Check spam/junk folder",
          "Verify email address is correct",
          "Request new verification email",
          "Add our domain to safe senders",
          "Contact support if still not received"
        ]
      }
    ]
  },
  {
    id: "billing-management",
    title: "Managing Your Billing & Subscription",
    description: "How to update payment methods, view invoices, and manage subscriptions",
    category: "account",
    icon: <FileText className="h-6 w-6" />,
    readTime: 7,
    helpful: 89,
    longDescription: "Learn how to manage your billing information, update payment methods, view invoices, and modify your subscription plan.",
    learningObjectives: [
      "Update payment methods securely",
      "View and download invoices",
      "Change subscription plans",
      "Monitor usage and billing",
      "Manage billing notifications"
    ],
    prerequisites: [
      "Active account",
      "Access to billing dashboard",
      "Valid payment method on file"
    ],
    views: "7.4K",
    lastUpdated: "1 week ago",
    relatedArticles: 5,
    steps: [
      {
        title: "Access Billing Dashboard",
        description: "Navigate to the billing section in your account dashboard.",
        note: "You can access billing from the main navigation or account settings."
      },
      {
        title: "Update Payment Method",
        description: "Add or change your payment method securely.",
        code: `curl -X POST "https://api.example.com/billing/payment-method" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "type": "card",
    "card_number": "4111111111111111",
    "expiry_month": 12,
    "expiry_year": 2025,
    "cvv": "123"
  }'`
      },
      {
        title: "View Invoices",
        description: "Access and download your billing history.",
        code: `curl -X GET "https://api.example.com/billing/invoices" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"`
      },
      {
        title: "Change Subscription Plan",
        description: "Upgrade or downgrade your subscription plan.",
        code: `curl -X POST "https://api.example.com/billing/subscription" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "plan_id": "pro_plan",
    "billing_cycle": "monthly"
  }'`
      }
    ],
    troubleshooting: [
      {
        problem: "Payment Method Declined",
        description: "Your payment method is being declined during billing.",
        solution: "Verify your payment information, check with your bank, and try a different payment method if needed.",
        solutionSteps: [
          "Verify card details and expiry date",
          "Check available balance/credit limit",
          "Contact your bank/card issuer",
          "Try alternative payment method",
          "Update billing address if required"
        ]
      }
    ]
  },
  {
    id: "webhook-setup",
    title: "Setting Up Webhooks",
    description: "Configure webhooks to receive real-time notifications from our APIs",
    category: "getting-started",
    icon: <MessageSquare className="h-6 w-6" />,
    readTime: 9,
    helpful: 85,
    longDescription: "Webhooks allow you to receive real-time notifications when events occur in our system. Learn how to set up and manage webhooks effectively.",
    learningObjectives: [
      "Understand webhook concepts",
      "Create webhook endpoints",
      "Configure webhook subscriptions",
      "Handle webhook payloads",
      "Implement security measures"
    ],
    prerequisites: [
      "Active API integration",
      "Server with HTTPS endpoint",
      "Ability to handle HTTP POST requests",
      "Basic security knowledge"
    ],
    views: "5.9K",
    lastUpdated: "2 weeks ago",
    relatedArticles: 4,
    steps: [
      {
        title: "Create Webhook Endpoint",
        description: "Set up an HTTPS endpoint to receive webhook notifications.",
        code: `// Example webhook endpoint in Node.js/Express
app.post('/webhooks/notifications', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  const payload = req.body;

  // Verify webhook signature
  if (verifySignature(payload, signature)) {
    // Process webhook
    console.log('Received webhook:', payload);
    res.status(200).send('OK');
  } else {
    res.status(401).send('Invalid signature');
  }
});`
      },
      {
        title: "Register Webhook URL",
        description: "Register your webhook endpoint with our system.",
        code: `curl -X POST "https://api.example.com/webhooks" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://your-app.com/webhooks/notifications",
    "events": ["job.completed", "job.failed"],
    "secret": "your-webhook-secret"
  }'`
      },
      {
        title: "Handle Webhook Payloads",
        description: "Process incoming webhook notifications appropriately.",
        code: `function handleWebhook(payload) {
  switch (payload.event) {
    case 'job.completed':
      // Handle job completion
      updateJobStatus(payload.job_id, 'completed');
      break;
    case 'job.failed':
      // Handle job failure
      updateJobStatus(payload.job_id, 'failed');
      sendFailureNotification(payload.error);
      break;
    default:
      console.log('Unknown event:', payload.event);
  }
}`
      },
      {
        title: "Implement Security",
        description: "Secure your webhook endpoints with signature verification.",
        code: `function verifySignature(payload, signature) {
  const crypto = require('crypto');
  const expectedSignature = crypto
    .createHmac('sha256', WEBHOOK_SECRET)
    .update(JSON.stringify(payload))
    .digest('hex');

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}`
      }
    ],
    troubleshooting: [
      {
        problem: "Webhook Not Triggering",
        description: "Your webhook endpoint is not receiving notifications.",
        solution: "Verify your endpoint URL, check webhook configuration, and ensure your server is accessible.",
        solutionSteps: [
          "Test endpoint accessibility with curl",
          "Verify webhook URL in dashboard",
          "Check webhook event subscriptions",
          "Review server logs for incoming requests",
          "Confirm HTTPS certificate is valid"
        ],
        code: `// Test webhook endpoint
curl -X POST "https://your-app.com/webhooks/test" \\
  -H "Content-Type: application/json" \\
  -d '{"test": "data"}'`
      }
    ]
  },
  {
    id: "sdk-installation",
    title: "SDK Installation & Setup",
    description: "Install and configure our SDKs for popular programming languages",
    category: "getting-started",
    icon: <BookOpen className="h-6 w-6" />,
    readTime: 11,
    helpful: 91,
    longDescription: "Our SDKs provide convenient wrappers around our APIs for popular programming languages. Learn how to install and configure them for your projects.",
    learningObjectives: [
      "Choose the right SDK for your language",
      "Install SDK dependencies",
      "Configure authentication",
      "Make your first SDK call",
      "Handle SDK-specific features"
    ],
    prerequisites: [
      "Programming environment set up",
      "Package manager installed (npm, pip, etc.)",
      "API key generated",
      "Basic programming knowledge"
    ],
    views: "11.2K",
    lastUpdated: "4 days ago",
    relatedArticles: 8,
    steps: [
      {
        title: "Choose Your SDK",
        description: "Select the appropriate SDK for your programming language.",
        note: "We support JavaScript/Node.js, Python, Java, C#, PHP, Ruby, and Go."
      },
      {
        title: "Install the SDK",
        description: "Install the SDK using your package manager.",
        code: `# JavaScript/Node.js
npm install @example-ai/sdk

# Python
pip install example-ai-sdk

# Java (Maven)
<dependency>
  <groupId>com.example</groupId>
  <artifactId>ai-sdk</artifactId>
  <version>1.0.0</version>
</dependency>

# C# (.NET)
dotnet add package Example.AI.SDK`
      },
      {
        title: "Initialize the SDK",
        description: "Configure the SDK with your API credentials.",
        code: `// JavaScript
import { ExampleAI } from '@example-ai/sdk';

const client = new ExampleAI({
  apiKey: 'your-api-key-here'
});

// Python
from example_ai import ExampleAI

client = ExampleAI(api_key='your-api-key-here')

# Java
import com.example.ai.sdk.ExampleAI;

ExampleAI client = new ExampleAI.Builder()
    .apiKey("your-api-key-here")
    .build();`
      },
      {
        title: "Make Your First Call",
        description: "Test the SDK with a simple API call.",
        code: `// JavaScript
async function testSDK() {
  try {
    const result = await client.analyze.sentiment({
      text: 'This is a great product!'
    });
    console.log('Sentiment:', result.sentiment);
  } catch (error) {
    console.error('Error:', error);
  }
}

// Python
def test_sdk():
    try:
        result = client.analyze.sentiment(
            text='This is a great product!'
        )
        print('Sentiment:', result.sentiment)
    except Exception as error:
        print('Error:', error)

# Java
public void testSDK() {
    try {
        SentimentResult result = client.analyze()
            .sentiment("This is a great product!");
        System.out.println("Sentiment: " + result.getSentiment());
    } catch (Exception error) {
        System.err.println("Error: " + error.getMessage());
    }
}`
      }
    ],
    troubleshooting: [
      {
        problem: "SDK Installation Fails",
        description: "Unable to install the SDK using the package manager.",
        solution: "Check your package manager version, network connectivity, and system requirements.",
        solutionSteps: [
          "Verify package manager is up to date",
          "Check network connectivity",
          "Clear package manager cache",
          "Check system requirements",
          "Try alternative installation methods"
        ],
        code: `# Clear npm cache
npm cache clean --force

# Clear pip cache
pip cache purge`
      },
      {
        problem: "Authentication Errors",
        description: "SDK calls fail with authentication errors.",
        solution: "Verify your API key is correct and properly configured in the SDK initialization.",
        solutionSteps: [
          "Double-check API key spelling",
          "Ensure key has required permissions",
          "Verify SDK initialization code",
          "Test API key directly with curl",
          "Check for special characters in key"
        ]
      }
    ]
  }
]