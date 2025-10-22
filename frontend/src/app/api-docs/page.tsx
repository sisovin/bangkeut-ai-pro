// app/api-docs/page.tsx
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ApiDocsSection } from "@/components/api-docs-section"
import {
  ArrowRight,
  Code,
  Zap,
  Shield,
  Users,
  Globe,
  Database,
  Cloud,
  Cpu,
  Brain
} from "lucide-react"

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden theme-gradient text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 bg-white/10 text-white hover:bg-white/20 border-white/20">
              <Code className="h-4 w-4 mr-2" />
              API Documentation
            </Badge>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Power Your Apps with{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                AI APIs
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Integrate cutting-edge AI capabilities into your applications. Access comprehensive APIs
              for natural language processing, computer vision, and machine learning models.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-50 font-semibold px-8">
                Get API Key
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 px-8">
                View Documentation
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">50+</div>
                <div className="text-blue-200">API Endpoints</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">99.9%</div>
                <div className="text-blue-200">Uptime</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">10M+</div>
                <div className="text-blue-200">Requests/Day</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">150+</div>
                <div className="text-blue-200">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* API Categories */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Explore Our API Categories
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Choose from a wide range of AI-powered APIs to enhance your applications
                with intelligent capabilities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Brain className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Natural Language</h3>
                  <p className="text-muted-foreground mb-4">
                    Text analysis, generation, translation, and conversation APIs
                  </p>
                  <Badge variant="secondary">12 Endpoints</Badge>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Globe className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Computer Vision</h3>
                  <p className="text-muted-foreground mb-4">
                    Image recognition, object detection, and visual analysis
                  </p>
                  <Badge variant="secondary">8 Endpoints</Badge>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Database className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Data Processing</h3>
                  <p className="text-muted-foreground mb-4">
                    Data cleaning, transformation, and intelligent insights
                  </p>
                  <Badge variant="secondary">15 Endpoints</Badge>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Cloud className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Cloud Integration</h3>
                  <p className="text-muted-foreground mb-4">
                    Seamless integration with major cloud platforms
                  </p>
                  <Badge variant="secondary">6 Endpoints</Badge>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Security & Auth</h3>
                  <p className="text-muted-foreground mb-4">
                    Secure authentication and authorization APIs
                  </p>
                  <Badge variant="secondary">5 Endpoints</Badge>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Cpu className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Machine Learning</h3>
                  <p className="text-muted-foreground mb-4">
                    Custom model training and inference APIs
                  </p>
                  <Badge variant="secondary">9 Endpoints</Badge>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* API Docs Section */}
      <ApiDocsSection />

      {/* Getting Started */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of developers building the future with our AI APIs.
              Get started in minutes with our comprehensive documentation and SDKs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="font-semibold px-8">
                <Zap className="mr-2 h-5 w-5" />
                Start Building
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="px-8">
                <Users className="mr-2 h-5 w-5" />
                Join Developer Community
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}