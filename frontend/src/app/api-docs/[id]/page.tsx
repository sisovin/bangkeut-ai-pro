// app/api-docs/[id]/page.tsx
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
  Shield,
  Code,
  Zap,
  ArrowRight,
  Play,
  Download,
  Target,
  BookOpen,
  Database,
  Globe,
  Brain
} from "lucide-react"

interface ApiDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function ApiDetailPage({ params }: ApiDetailPageProps) {
  const { id } = await params
  const api = apis.find(api => api.id === id)

  if (!api) {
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
            <Link href="/api-docs" className="hover:text-foreground">API Docs</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{api.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 md:py-24 theme-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/10 rounded-2xl">
                {api.icon}
              </div>
              <Badge variant="secondary" className="bg-white/10 text-white hover:bg-white/20 border-white/20">
                {api.category.toUpperCase()}
              </Badge>
              <Badge variant={api.status === 'stable' ? 'default' : 'secondary'} className="bg-white/20 text-white">
                {api.status === 'stable' ? 'Stable' : api.status === 'beta' ? 'Beta' : 'Preview'}
              </Badge>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {api.title}
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl">
              {api.longDescription}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-50 font-semibold">
                <Play className="mr-2 h-5 w-5" />
                Try API
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                <Download className="mr-2 h-5 w-5" />
                Download SDK
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-2xl font-bold">{api.endpoints}</div>
                <div className="text-blue-200">Endpoints</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{api.popularity}</div>
                <div className="text-blue-200">Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold">99.9%</div>
                <div className="text-blue-200">Uptime</div>
              </div>
              <div>
                <div className="text-2xl font-bold">&lt;100ms</div>
                <div className="text-blue-200">Response Time</div>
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
              <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
              <TabsTrigger value="examples">Examples</TabsTrigger>
              <TabsTrigger value="authentication">Authentication</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        What You Can Build
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {api.useCases.map((useCase, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="h-5 w-5" />
                        Key Features
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {api.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                            <Check className="h-4 w-4 text-green-500" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">API Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Stability</span>
                          <span>{api.status === 'stable' ? '100%' : api.status === 'beta' ? '85%' : '60%'}</span>
                        </div>
                        <Progress value={api.status === 'stable' ? 100 : api.status === 'beta' ? 85 : 60} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Documentation</span>
                          <span>95%</span>
                        </div>
                        <Progress value={95} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>SDK Coverage</span>
                          <span>90%</span>
                        </div>
                        <Progress value={90} />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Quick Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monthly Requests</span>
                        <span className="font-medium">2.1M+</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Avg Response Time</span>
                        <span className="font-medium">85ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Languages</span>
                        <span className="font-medium">12 SDKs</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Endpoints Tab */}
            <TabsContent value="endpoints" className="mt-8">
              <div className="space-y-6">
                {api.endpointsData.map((endpoint, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Badge variant={endpoint.method === 'GET' ? 'default' : endpoint.method === 'POST' ? 'secondary' : 'destructive'}>
                            {endpoint.method}
                          </Badge>
                          <code className="text-sm font-mono">{endpoint.path}</code>
                        </div>
                        <Badge variant="outline">{endpoint.status}</Badge>
                      </div>
                      <CardTitle className="text-lg">{endpoint.title}</CardTitle>
                      <CardDescription>{endpoint.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Parameters</h4>
                          <div className="bg-muted/50 p-3 rounded-lg">
                            <pre className="text-sm overflow-x-auto">
                              <code>{endpoint.parameters}</code>
                            </pre>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Response</h4>
                          <div className="bg-muted/50 p-3 rounded-lg">
                            <pre className="text-sm overflow-x-auto">
                              <code>{endpoint.response}</code>
                            </pre>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Examples Tab */}
            <TabsContent value="examples" className="mt-8">
              <div className="space-y-6">
                {api.examples.map((example, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Code className="h-5 w-5" />
                        {example.title}
                      </CardTitle>
                      <CardDescription>{example.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Request</h4>
                          <div className="bg-muted/50 p-4 rounded-lg">
                            <pre className="text-sm overflow-x-auto">
                              <code>{example.request}</code>
                            </pre>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Response</h4>
                          <div className="bg-muted/50 p-4 rounded-lg">
                            <pre className="text-sm overflow-x-auto">
                              <code>{example.response}</code>
                            </pre>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Authentication Tab */}
            <TabsContent value="authentication" className="mt-8">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      API Key Authentication
                    </CardTitle>
                    <CardDescription>
                      Secure your API requests with API key authentication
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Getting Your API Key</h4>
                      <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                        <li>Sign up for a free account at our developer portal</li>
                        <li>Navigate to the API Keys section in your dashboard</li>
                        <li>Generate a new API key with appropriate permissions</li>
                        <li>Copy the key and store it securely</li>
                      </ol>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Using Your API Key</h4>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <pre className="text-sm">
                          <code>{`Authorization: Bearer YOUR_API_KEY`}</code>
                        </pre>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Rate Limiting
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-primary">1000</div>
                        <div className="text-sm text-muted-foreground">Requests/minute</div>
                        <div className="text-xs text-muted-foreground mt-1">Free Tier</div>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-primary">10000</div>
                        <div className="text-sm text-muted-foreground">Requests/minute</div>
                        <div className="text-xs text-muted-foreground mt-1">Pro Tier</div>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-primary">Unlimited</div>
                        <div className="text-sm text-muted-foreground">Requests/minute</div>
                        <div className="text-xs text-muted-foreground mt-1">Enterprise</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Related APIs */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              Related APIs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {apis
                .filter(a => a.id !== api.id && a.category === api.category)
                .slice(0, 3)
                .map((relatedApi) => (
                  <Card key={relatedApi.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          {relatedApi.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{relatedApi.title}</CardTitle>
                          <CardDescription>{relatedApi.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="outline">{relatedApi.endpoints} endpoints</Badge>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-3 w-3 fill-current" />
                          {relatedApi.popularity}
                        </div>
                      </div>
                      <Button asChild variant="outline" className="w-full">
                        <Link href={`/api-docs/${relatedApi.id}`}>
                          View Documentation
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
            Ready to Integrate {api.title}?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Get started with our comprehensive documentation, SDKs, and developer support.
            Build something amazing with our AI-powered APIs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              <Zap className="mr-2 h-5 w-5" />
              Get API Key
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <BookOpen className="mr-2 h-5 w-5" />
              View Full Documentation
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

// API Data (would typically come from a database or API)
const apis = [
  {
    id: "text-analysis",
    title: "Text Analysis API",
    description: "Advanced natural language processing for text analysis, sentiment detection, and entity recognition.",
    category: "nlp",
    icon: <Brain className="h-6 w-6" />,
    endpoints: 12,
    status: "stable",
    popularity: "4.8/5",
    badge: "Most Popular",
    longDescription: "Our Text Analysis API provides comprehensive natural language processing capabilities including sentiment analysis, entity recognition, language detection, and text classification. Built on state-of-the-art transformer models.",
    useCases: [
      "Customer feedback analysis and sentiment scoring",
      "Content moderation and toxicity detection",
      "Entity extraction from news articles and documents",
      "Language detection for multilingual applications",
      "Text classification for automated tagging"
    ],
    features: [
      "Real-time processing",
      "Multi-language support",
      "Batch processing",
      "Custom model training",
      "Confidence scores",
      "Detailed analytics",
      "RESTful API",
      "SDK support"
    ],
    endpointsData: [
      {
        method: "POST",
        path: "/v1/analyze/sentiment",
        title: "Sentiment Analysis",
        description: "Analyze the sentiment of text content",
        status: "stable",
        parameters: `{
  "text": "string",
  "language": "string (optional)"
}`,
        response: `{
  "sentiment": "positive|negative|neutral",
  "confidence": 0.95,
  "scores": {
    "positive": 0.8,
    "negative": 0.1,
    "neutral": 0.1
  }
}`
      },
      {
        method: "POST",
        path: "/v1/analyze/entities",
        title: "Entity Recognition",
        description: "Extract named entities from text",
        status: "stable",
        parameters: `{
  "text": "string",
  "types": ["PERSON", "ORG", "LOC"] (optional)
}`,
        response: `{
  "entities": [
    {
      "text": "John Doe",
      "type": "PERSON",
      "confidence": 0.98,
      "start": 10,
      "end": 18
    }
  ]
}`
      }
    ],
    examples: [
      {
        title: "Sentiment Analysis Example",
        description: "Analyze customer review sentiment",
        request: `curl -X POST "https://api.example.com/v1/analyze/sentiment" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "This product is amazing! I love it so much."
  }'`,
        response: `{
  "sentiment": "positive",
  "confidence": 0.97,
  "scores": {
    "positive": 0.85,
    "negative": 0.02,
    "neutral": 0.13
  }
}`
      }
    ]
  },
  {
    id: "image-recognition",
    title: "Image Recognition API",
    description: "Powerful computer vision API for object detection, image classification, and scene understanding.",
    category: "vision",
    icon: <Globe className="h-6 w-6" />,
    endpoints: 8,
    status: "stable",
    popularity: "4.7/5",
    longDescription: "Our Image Recognition API leverages advanced computer vision models to analyze images, detect objects, classify content, and extract meaningful insights from visual data.",
    useCases: [
      "Product image categorization for e-commerce",
      "Content moderation for social media platforms",
      "Medical image analysis and diagnostics",
      "Autonomous vehicle perception systems",
      "Quality control in manufacturing"
    ],
    features: [
      "Object detection",
      "Image classification",
      "Scene understanding",
      "Face detection",
      "Text recognition (OCR)",
      "Color analysis",
      "Batch processing",
      "Real-time analysis"
    ],
    endpointsData: [
      {
        method: "POST",
        path: "/v1/vision/detect",
        title: "Object Detection",
        description: "Detect and classify objects in images",
        status: "stable",
        parameters: `{
  "image": "base64 encoded image",
  "confidence": 0.5 (optional)
}`,
        response: `{
  "objects": [
    {
      "label": "car",
      "confidence": 0.95,
      "bbox": [100, 200, 300, 400]
    }
  ]
}`
      }
    ],
    examples: [
      {
        title: "Object Detection Example",
        description: "Detect objects in an uploaded image",
        request: `curl -X POST "https://api.example.com/v1/vision/detect" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "image": "iVBORw0KGgoAAAANSUhEUgAA...",
    "confidence": 0.7
  }'`,
        response: `{
  "objects": [
    {
      "label": "person",
      "confidence": 0.92,
      "bbox": [50, 100, 200, 400]
    },
    {
      "label": "car",
      "confidence": 0.87,
      "bbox": [300, 150, 500, 350]
    }
  ]
}`
      }
    ]
  },
  {
    id: "speech-to-text",
    title: "Speech-to-Text API",
    description: "High-accuracy speech recognition with support for multiple languages and real-time processing.",
    category: "nlp",
    icon: <Code className="h-6 w-6" />,
    endpoints: 6,
    status: "stable",
    popularity: "4.6/5",
    longDescription: "Convert speech to text with industry-leading accuracy. Supports multiple languages, real-time streaming, and various audio formats.",
    useCases: [
      "Voice assistants and chatbots",
      "Transcription services",
      "Meeting recordings and notes",
      "Accessibility tools",
      "Voice search functionality"
    ],
    features: [
      "Real-time streaming",
      "Multiple languages",
      "Speaker diarization",
      "Punctuation insertion",
      "Profanity filtering",
      "Custom vocabulary",
      "Noise reduction",
      "Audio format support"
    ],
    endpointsData: [
      {
        method: "POST",
        path: "/v1/speech/recognize",
        title: "Speech Recognition",
        description: "Convert audio to text",
        status: "stable",
        parameters: `{
  "audio": "base64 encoded audio",
  "language": "en-US",
  "model": "default"
}`,
        response: `{
  "text": "Hello, how are you today?",
  "confidence": 0.94,
  "language": "en-US"
}`
      }
    ],
    examples: [
      {
        title: "Speech Recognition Example",
        description: "Transcribe an audio file",
        request: `curl -X POST "https://api.example.com/v1/speech/recognize" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "audio": "UklGRnoGAABXQVZFZm10...",
    "language": "en-US"
  }'`,
        response: `{
  "text": "The quick brown fox jumps over the lazy dog.",
  "confidence": 0.96,
  "language": "en-US",
  "duration": 3.2
}`
      }
    ]
  },
  {
    id: "data-transformation",
    title: "Data Transformation API",
    description: "Intelligent data processing and transformation with automated schema detection and validation.",
    category: "data",
    icon: <Database className="h-6 w-6" />,
    endpoints: 15,
    status: "beta",
    popularity: "4.5/5",
    badge: "New",
    longDescription: "Transform and process data intelligently with automated schema detection, validation, and conversion between different formats.",
    useCases: [
      "ETL pipeline automation",
      "Data migration projects",
      "API response normalization",
      "Data quality validation",
      "Format conversion services"
    ],
    features: [
      "Schema auto-detection",
      "Data validation",
      "Format conversion",
      "Data cleansing",
      "Duplicate detection",
      "Type inference",
      "Batch processing",
      "Real-time transformation"
    ],
    endpointsData: [
      {
        method: "POST",
        path: "/v1/data/transform",
        title: "Data Transformation",
        description: "Transform data between formats",
        status: "beta",
        parameters: `{
  "data": {...},
  "source_format": "json",
  "target_format": "xml",
  "schema": {...} (optional)
}`,
        response: `{
  "transformed_data": "<xml>...</xml>",
  "validation_errors": [],
  "processing_time": 0.15
}`
      }
    ],
    examples: [
      {
        title: "JSON to XML Conversion",
        description: "Convert JSON data to XML format",
        request: `curl -X POST "https://api.example.com/v1/data/transform" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "data": {
      "name": "John Doe",
      "age": 30,
      "city": "New York"
    },
    "source_format": "json",
    "target_format": "xml"
  }'`,
        response: `{
  "transformed_data": "<?xml version=\"1.0\"?><person><name>John Doe</name><age>30</age><city>New York</city></person>",
  "validation_errors": [],
  "processing_time": 0.08
}`
      }
    ]
  },
  {
    id: "translation",
    title: "Translation API",
    description: "Neural machine translation supporting 50+ languages with context-aware translations.",
    category: "nlp",
    icon: <Globe className="h-6 w-6" />,
    endpoints: 4,
    status: "stable",
    popularity: "4.9/5",
    longDescription: "High-quality neural machine translation with support for over 50 languages, context awareness, and domain-specific adaptations.",
    useCases: [
      "Website localization",
      "Document translation",
      "Real-time chat translation",
      "Content globalization",
      "Multilingual customer support"
    ],
    features: [
      "50+ languages",
      "Context awareness",
      "Domain adaptation",
      "Real-time translation",
      "Batch processing",
      "Glossary support",
      "Quality estimation",
      "Cultural adaptation"
    ],
    endpointsData: [
      {
        method: "POST",
        path: "/v1/translate",
        title: "Text Translation",
        description: "Translate text between languages",
        status: "stable",
        parameters: `{
  "text": "Hello world",
  "source_lang": "en",
  "target_lang": "es",
  "domain": "general" (optional)
}`,
        response: `{
  "translated_text": "Hola mundo",
  "source_lang": "en",
  "target_lang": "es",
  "confidence": 0.98
}`
      }
    ],
    examples: [
      {
        title: "Text Translation Example",
        description: "Translate English text to Spanish",
        request: `curl -X POST "https://api.example.com/v1/translate" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Welcome to our platform",
    "source_lang": "en",
    "target_lang": "es"
  }'`,
        response: `{
  "translated_text": "Bienvenido a nuestra plataforma",
  "source_lang": "en",
  "target_lang": "es",
  "confidence": 0.97
}`
      }
    ]
  },
  {
    id: "facial-recognition",
    title: "Facial Recognition API",
    description: "Advanced facial analysis including emotion detection, age estimation, and identity verification.",
    category: "vision",
    icon: <Shield className="h-6 w-6" />,
    endpoints: 10,
    status: "beta",
    popularity: "4.4/5",
    longDescription: "Comprehensive facial analysis API providing emotion detection, age estimation, gender recognition, and facial feature analysis.",
    useCases: [
      "User authentication",
      "Emotion analysis for marketing",
      "Age verification services",
      "Security and surveillance",
      "Personalized user experiences"
    ],
    features: [
      "Face detection",
      "Emotion recognition",
      "Age estimation",
      "Gender detection",
      "Facial landmarks",
      "Face comparison",
      "Liveness detection",
      "Privacy protection"
    ],
    endpointsData: [
      {
        method: "POST",
        path: "/v1/face/analyze",
        title: "Face Analysis",
        description: "Analyze facial features and emotions",
        status: "beta",
        parameters: `{
  "image": "base64 encoded image",
  "features": ["emotion", "age", "gender"]
}`,
        response: `{
  "faces": [
    {
      "bbox": [100, 50, 200, 150],
      "emotion": "happy",
      "emotion_confidence": 0.89,
      "age": 28,
      "age_range": [25, 32],
      "gender": "female",
      "gender_confidence": 0.95
    }
  ]
}`
      }
    ],
    examples: [
      {
        title: "Facial Analysis Example",
        description: "Analyze emotions and demographics from a face image",
        request: `curl -X POST "https://api.example.com/v1/face/analyze" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "image": "iVBORw0KGgoAAAANSUhEUgAA...",
    "features": ["emotion", "age", "gender"]
  }'`,
        response: `{
  "faces": [
    {
      "bbox": [120, 80, 220, 180],
      "emotion": "surprised",
      "emotion_confidence": 0.92,
      "age": 35,
      "age_range": [32, 38],
      "gender": "male",
      "gender_confidence": 0.98
    }
  ]
}`
      }
    ]
  },
  {
    id: "sentiment-analysis",
    title: "Sentiment Analysis API",
    description: "Real-time sentiment analysis with multi-language support and contextual understanding.",
    category: "nlp",
    icon: <Brain className="h-6 w-6" />,
    endpoints: 5,
    status: "stable",
    popularity: "4.7/5",
    longDescription: "Advanced sentiment analysis with deep contextual understanding, sarcasm detection, and multi-language support.",
    useCases: [
      "Social media monitoring",
      "Customer feedback analysis",
      "Brand reputation management",
      "Market research",
      "Content moderation"
    ],
    features: [
      "Multi-language support",
      "Context awareness",
      "Sarcasm detection",
      "Aspect-based analysis",
      "Real-time processing",
      "Batch analysis",
      "Confidence scoring",
      "Custom models"
    ],
    endpointsData: [
      {
        method: "POST",
        path: "/v1/sentiment/analyze",
        title: "Sentiment Analysis",
        description: "Analyze sentiment of text",
        status: "stable",
        parameters: `{
  "text": "This product is great!",
  "language": "en" (optional)
}`,
        response: `{
  "sentiment": "positive",
  "confidence": 0.94,
  "scores": {
    "positive": 0.85,
    "negative": 0.03,
    "neutral": 0.12
  }
}`
      }
    ],
    examples: [
      {
        title: "Sentiment Analysis Example",
        description: "Analyze sentiment of customer review",
        request: `curl -X POST "https://api.example.com/v1/sentiment/analyze" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "The service was excellent and the staff was very helpful."
  }'`,
        response: `{
  "sentiment": "positive",
  "confidence": 0.96,
  "scores": {
    "positive": 0.89,
    "negative": 0.02,
    "neutral": 0.09
  }
}`
      }
    ]
  },
  {
    id: "document-processing",
    title: "Document Processing API",
    description: "Intelligent document analysis, OCR, and structured data extraction from various formats.",
    category: "data",
    icon: <Database className="h-6 w-6" />,
    endpoints: 9,
    status: "stable",
    popularity: "4.6/5",
    longDescription: "Extract structured data from documents using advanced OCR, layout analysis, and machine learning techniques.",
    useCases: [
      "Invoice processing",
      "Contract analysis",
      "Form data extraction",
      "Document digitization",
      "Compliance checking"
    ],
    features: [
      "OCR (Optical Character Recognition)",
      "Layout analysis",
      "Table extraction",
      "Form recognition",
      "Handwriting recognition",
      "Multi-language support",
      "Batch processing",
      "Quality validation"
    ],
    endpointsData: [
      {
        method: "POST",
        path: "/v1/document/extract",
        title: "Document Data Extraction",
        description: "Extract structured data from documents",
        status: "stable",
        parameters: `{
  "document": "base64 encoded PDF/image",
  "extraction_type": "invoice|receipt|contract",
  "output_format": "json|xml"
}`,
        response: `{
  "extracted_data": {
    "invoice_number": "INV-001",
    "date": "2024-01-15",
    "total": 299.99,
    "vendor": "ABC Corp"
  },
  "confidence": 0.92
}`
      }
    ],
    examples: [
      {
        title: "Invoice Processing Example",
        description: "Extract data from an invoice document",
        request: `curl -X POST "https://api.example.com/v1/document/extract" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "document": "JVBERi0xLjQK...",
    "extraction_type": "invoice",
    "output_format": "json"
  }'`,
        response: `{
  "extracted_data": {
    "invoice_number": "INV-2024-001",
    "date": "2024-10-18",
    "total_amount": 1250.00,
    "tax_amount": 125.00,
    "vendor_name": "Tech Solutions Inc.",
    "line_items": [
      {
        "description": "Software License",
        "quantity": 1,
        "unit_price": 1000.00,
        "amount": 1000.00
      }
    ]
  },
  "confidence": 0.95,
  "processing_time": 2.3
}`
      }
    ]
  }
]