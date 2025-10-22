// components/contact-map.tsx
"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, AlertCircle, RefreshCw } from "lucide-react"

declare global {
  interface Window {
    google: {
      maps: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Map: any
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Marker: any
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        InfoWindow: any
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Size: any
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Point: any
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Animation: any
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        MapTypeId: any
      }
    }
    initMap?: () => void
  }
}

export function ContactMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [map, setMap] = useState<any>(null)

  useEffect(() => {
    // Check if Google Maps API is already loaded
    if (window.google && window.google.maps) {
      initializeMap()
      return
    }

    // Check if script is already in the DOM
    const existingScript = document.querySelector('script[src*="maps.googleapis.com"]')
    if (existingScript) {
      // Wait for the script to load
      const checkGoogle = () => {
        if (window.google && window.google.maps) {
          initializeMap()
        } else {
          setTimeout(checkGoogle, 100)
        }
      }
      checkGoogle()
      return
    }

    // Load Google Maps API script
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
    if (!apiKey) {
      setError("Google Maps API key not configured")
      setIsLoading(false)
      return
    }

    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=geometry&callback=initMap&v=weekly`
    script.async = true
    script.defer = true

    // Define the callback function
    window.initMap = () => {
      initializeMap()
    }

    // Handle script loading errors
    script.onerror = () => {
      setError("Failed to load Google Maps")
      setIsLoading(false)
    }

    document.head.appendChild(script)

    return () => {
      // Cleanup
      if (window.initMap) {
        delete window.initMap
      }
    }
  }, [])

  const initializeMap = () => {
    if (!mapRef.current || !window.google) return

    try {
      // Office location coordinates (San Francisco area as example)
      const officeLocation = { lat: 37.7749, lng: -122.4194 }

      // Create the map with 3D view
      const mapInstance = new window.google.maps.Map(mapRef.current, {
        center: officeLocation,
        zoom: 15,
        mapTypeId: window.google.maps.MapTypeId.ROADMAP,
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        scaleControl: true,
        streetViewControl: true,
        rotateControl: true,
        fullscreenControl: true,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          }
        ]
      })

      // Add a marker for the office
      const marker = new window.google.maps.Marker({
        position: officeLocation,
        map: mapInstance,
        title: "Our Office",
        animation: window.google.maps.Animation.DROP,
        icon: {
          url: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" fill="#3B82F6" stroke="white" stroke-width="4"/>
              <path d="M20 10C15.5 10 12 13.5 12 18C12 24 20 30 20 30C20 30 28 24 28 18C28 13.5 24.5 10 20 10Z" fill="white"/>
              <circle cx="20" cy="18" r="3" fill="#3B82F6"/>
            </svg>
          `),
          scaledSize: new window.google.maps.Size(40, 40),
          anchor: new window.google.maps.Point(20, 40)
        }
      })

      // Add an info window
      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="max-width: 200px; font-family: system-ui, sans-serif;">
            <h3 style="margin: 0 0 8px 0; color: #1f2937; font-size: 16px; font-weight: 600;">Our Office</h3>
            <p style="margin: 0 0 4px 0; color: #6b7280; font-size: 14px;">123 Innovation Drive</p>
            <p style="margin: 0 0 4px 0; color: #6b7280; font-size: 14px;">Tech Valley, CA 94043</p>
            <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 14px;">United States</p>
            <p style="margin: 0; color: #3b82f6; font-size: 14px; font-weight: 500;">📞 +1 (555) 123-4567</p>
          </div>
        `
      })

      // Open info window when marker is clicked
      marker.addListener('click', () => {
        infoWindow.open(mapInstance, marker)
      })

      // Try to enable 3D view if supported
      if (mapInstance.setTilt) {
        mapInstance.setTilt(45)
      }

      setMap(mapInstance)
      setIsLoading(false)
      setError(null)

    } catch (err) {
      console.error('Error initializing map:', err)
      setError("Failed to initialize map")
      setIsLoading(false)
    }
  }

  const retryLoad = () => {
    setError(null)
    setIsLoading(true)
    // Reload the page or reinitialize
    window.location.reload()
  }

  if (error) {
    return (
      <Card className="h-80">
        <CardContent className="p-6 flex flex-col items-center justify-center h-full text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Map Unavailable</h3>
          <p className="text-muted-foreground mb-4 max-w-md">
            {error === "Google Maps API key not configured"
              ? "Google Maps integration is not configured. Please check your API key configuration."
              : "Unable to load the map at this time. Please try again later."
            }
          </p>
          <Button onClick={retryLoad} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="relative h-80">
          {isLoading && (
            <div className="absolute inset-0 bg-muted flex items-center justify-center z-10">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Loading map...</p>
              </div>
            </div>
          )}

          <div
            ref={mapRef}
            className="w-full h-full min-h-[320px]"
          />

          {/* Map overlay with location info */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg max-w-xs">
            <div className="flex items-start gap-2">
              <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Our Office</h4>
                <p className="text-xs text-muted-foreground">
                  123 Innovation Drive<br />
                  Tech Valley, CA 94043
                </p>
              </div>
            </div>
          </div>

          {/* 3D View Toggle */}
          {map && (
            <div className="absolute top-4 right-4">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  if (map.getTilt() === 0) {
                    map.setTilt(45)
                  } else {
                    map.setTilt(0)
                  }
                }}
                className="bg-white/90 backdrop-blur-sm hover:bg-white"
              >
                3D View
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}