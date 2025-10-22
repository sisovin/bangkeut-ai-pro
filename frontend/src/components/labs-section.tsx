// components/labs-section.tsx
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Brain,
  TestTube,
  Zap,
  Code,
  Shield,
  Users,
  Star,
  ArrowRight,
  Play,
  Clock,
  Check
} from "lucide-react"

interface LabsSectionProps {
  onLabSelect?: (labId: string) => void
}

export function LabsSection({ onLabSelect }: LabsSectionProps) {
  const [activeTab, setActiveTab] = useState("all")
  const router = useRouter()

  const handleLabSelect = (labId: string) => {
    // Call the optional prop callback if provided
    onLabSelect?.(labId)
    // Navigate to the lab detail page
    router.push(`/labs/${labId}`)
  }

  const filteredLabs = activeTab === "all"
    ? labs
    : labs.filter(lab => lab.category === activeTab)

  return (
    <section id="labs" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            <TestTube className="h-3 w-3 mr-1 fill-current" />
            Experimental AI
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Cutting-Edge Research{" "}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Laboratories
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our experimental AI projects and research initiatives.
            Access beta features, contribute to groundbreaking research, and shape the future of AI.
          </p>
        </div>

        {/* Lab Categories Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Labs</TabsTrigger>
            <TabsTrigger value="research">Research</TabsTrigger>
            <TabsTrigger value="beta">Beta Features</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Labs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredLabs.map((lab) => (
            <LabCard
              key={lab.id}
              {...lab}
              onSelect={handleLabSelect}
            />
          ))}
        </div>

        {/* Research Impact Section */}
        <div className="bg-muted/50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Why Join Our Research Labs?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our labs provide unparalleled access to cutting-edge AI research and development opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {researchBenefits.map((benefit, index) => (
              <ResearchBenefitCard key={index} {...benefit} />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Innovate?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of researchers, developers, and AI enthusiasts pushing the boundaries of artificial intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-50">
                Apply for Lab Access
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                <Play className="mr-2 h-4 w-4" />
                Watch Research Demos
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Types
interface Lab {
  id: string
  title: string
  description: string
  category: string
  icon: React.ReactNode
  features: string[]
  status: 'active' | 'beta' | 'coming-soon'
  participants?: number
  badge?: string
}

interface ResearchBenefit {
  title: string
  description: string
  icon: React.ReactNode
}

// Labs Data
const labs: Lab[] = [
  {
    id: "quantum-ai",
    title: "Quantum AI Lab",
    description: "Exploring quantum computing applications in machine learning and optimization problems.",
    category: "research",
    icon: <Zap className="h-8 w-8" />,
    features: [
      "Quantum ML Algorithms",
      "Optimization Solvers",
      "Quantum Circuit Design",
      "Hybrid Classical-Quantum Models",
      "Research Publications"
    ],
    status: "active",
    participants: 25,
    badge: "Advanced Research"
  },
  {
    id: "multimodal-fusion",
    title: "Multimodal Fusion Lab",
    description: "Developing AI systems that seamlessly integrate vision, language, and audio processing.",
    category: "research",
    icon: <Brain className="h-8 w-8" />,
    features: [
      "Cross-Modal Learning",
      "Unified Representations",
      "Multitask Learning",
      "Attention Mechanisms",
      "Evaluation Benchmarks"
    ],
    status: "active",
    participants: 40,
    badge: "Hot Research"
  },
  {
    id: "autonomous-systems",
    title: "Autonomous Systems Lab",
    description: "Building safe and reliable autonomous AI agents for real-world applications.",
    category: "beta",
    icon: <Shield className="h-8 w-8" />,
    features: [
      "Reinforcement Learning",
      "Safety Constraints",
      "Real-world Testing",
      "Human-AI Interaction",
      "Deployment Frameworks"
    ],
    status: "beta",
    participants: 30,
    badge: "Beta Testing"
  },
  {
    id: "neural-architecture",
    title: "Neural Architecture Lab",
    description: "Researching novel neural network architectures and training methodologies.",
    category: "research",
    icon: <TestTube className="h-8 w-8" />,
    features: [
      "Architecture Search",
      "Efficient Training",
      "Model Compression",
      "Hardware Optimization",
      "Scalability Studies"
    ],
    status: "active",
    participants: 35
  },
  {
    id: "ai-ethics",
    title: "AI Ethics & Fairness Lab",
    description: "Addressing ethical challenges and ensuring fairness in AI systems.",
    category: "research",
    icon: <Users className="h-8 w-8" />,
    features: [
      "Bias Detection",
      "Fairness Metrics",
      "Ethical Frameworks",
      "Policy Research",
      "Community Engagement"
    ],
    status: "active",
    participants: 20
  },
  {
    id: "edge-ai",
    title: "Edge AI Lab",
    description: "Developing AI solutions that run efficiently on edge devices and IoT systems.",
    category: "beta",
    icon: <Code className="h-8 w-8" />,
    features: [
      "Model Optimization",
      "Edge Deployment",
      "Low-Power Inference",
      "Privacy Preservation",
      "Real-time Processing"
    ],
    status: "beta",
    participants: 28,
    badge: "New"
  },
  {
    id: "creative-ai",
    title: "Creative AI Lab",
    description: "Exploring AI's potential in creative fields like art, music, and design.",
    category: "community",
    icon: <Star className="h-8 w-8" />,
    features: [
      "Generative Art",
      "Music Composition",
      "Design Automation",
      "Creative Tools",
      "Artist Collaboration"
    ],
    status: "active",
    participants: 50,
    badge: "Community Favorite"
  },
  {
    id: "federated-learning",
    title: "Federated Learning Lab",
    description: "Researching privacy-preserving machine learning across distributed data sources.",
    category: "research",
    icon: <Shield className="h-8 w-8" />,
    features: [
      "Privacy Preservation",
      "Distributed Training",
      "Secure Aggregation",
      "Communication Efficiency",
      "Scalability Solutions"
    ],
    status: "coming-soon",
    badge: "Coming Soon"
  }
]

const researchBenefits: ResearchBenefit[] = [
  {
    title: "Early Access",
    description: "Get access to cutting-edge AI technologies before they're publicly available.",
    icon: <Clock className="h-6 w-6" />
  },
  {
    title: "Collaborative Research",
    description: "Work alongside leading researchers and contribute to groundbreaking discoveries.",
    icon: <Users className="h-6 w-6" />
  },
  {
    title: "Publication Opportunities",
    description: "Contribute to research papers and present findings at top conferences.",
    icon: <Star className="h-6 w-6" />
  },
  {
    title: "Skill Development",
    description: "Learn advanced AI techniques and stay at the forefront of the field.",
    icon: <Check className="h-6 w-6" />
  }
]

// Lab Card Component
interface LabCardProps extends Lab {
  onSelect: (labId: string) => void
}

function LabCard({
  id,
  title,
  description,
  icon,
  features,
  status,
  participants,
  badge,
  onSelect
}: LabCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500'
      case 'beta':
        return 'bg-blue-500'
      case 'coming-soon':
        return 'bg-orange-500'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <Card className={`group relative overflow-hidden transition-all duration-300 hover:shadow-lg ${status === 'coming-soon' ? 'opacity-75' : ''
      }`}>
      {badge && (
        <div className="absolute -top-3 -right-3">
          <Badge variant="secondary" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
            <Star className="h-3 w-3 mr-1 fill-current" />
            {badge}
          </Badge>
        </div>
      )}

      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              {icon}
            </div>
            <CardTitle className="text-xl">{title}</CardTitle>
          </div>
          <div className={`px-2 py-1 rounded-full text-xs text-white ${getStatusColor(status)}`}>
            {status.replace('-', ' ').toUpperCase()}
          </div>
        </div>
        <CardDescription className="text-base mt-2">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-6">
        <ul className="space-y-3 mb-6">
          {features.slice(0, 3).map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm">
              <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
          {features.length > 3 && (
            <li className="text-sm text-muted-foreground">
              +{features.length - 3} more features
            </li>
          )}
        </ul>

        {participants && (
          <div className="mb-4">
            <span className="text-sm text-muted-foreground">
              {participants} active participants
            </span>
          </div>
        )}

        <Button
          className="w-full"
          onClick={() => onSelect(id)}
          variant={status === 'coming-soon' ? 'outline' : 'default'}
          disabled={status === 'coming-soon'}
        >
          {status === 'coming-soon' ? 'Coming Soon' : 'Join Lab'}
          {status !== 'coming-soon' && <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />}
        </Button>
      </CardContent>
    </Card>
  )
}

// Research Benefit Card Component
function ResearchBenefitCard({ title, description, icon }: ResearchBenefit) {
  return (
    <div className="text-center group">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl text-primary mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}