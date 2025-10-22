// app/labs/[id]/page.tsx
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
  Shield,
  Brain,
  TestTube,
  Code,
  ArrowRight,
  Play,
  Download,
  ExternalLink,
  Target,
  BookOpen,
  MessageSquare
} from "lucide-react"

// Import labs data from labs-section.tsx
const labs = [
  {
    id: "quantum-ai",
    title: "Quantum AI Lab",
    description: "Exploring quantum computing applications in machine learning and optimization problems.",
    category: "research",
    icon: Brain,
    features: [
      "Quantum ML Algorithms",
      "Optimization Solvers",
      "Quantum Circuit Design",
      "Hybrid Classical-Quantum Models",
      "Research Publications",
      "Qiskit Integration",
      "Quantum Error Correction",
      "Performance Benchmarking"
    ],
    status: "active",
    participants: 25,
    badge: "Advanced Research",
    longDescription: "Our Quantum AI Lab pioneers the integration of quantum computing with artificial intelligence. We explore how quantum algorithms can solve complex optimization problems, enhance machine learning models, and accelerate computational tasks that are currently intractable for classical computers.",
    objectives: [
      "Develop quantum-enhanced machine learning algorithms",
      "Create hybrid quantum-classical optimization solvers",
      "Research quantum error mitigation techniques",
      "Build quantum AI applications for real-world problems"
    ],
    milestones: [
      { title: "Quantum ML Framework", progress: 85, status: "In Progress" },
      { title: "Optimization Solvers", progress: 70, status: "Active Development" },
      { title: "Benchmark Suite", progress: 60, status: "Testing Phase" },
      { title: "Real-world Applications", progress: 40, status: "Research Phase" }
    ],
    publications: [
      "Quantum Advantage in Machine Learning: A Comprehensive Survey",
      "Hybrid Quantum-Classical Optimization for Supply Chain Management",
      "Error Mitigation Techniques for Quantum Machine Learning"
    ],
    team: [
      { name: "Dr. Sarah Chen", role: "Lead Researcher", expertise: "Quantum Computing" },
      { name: "Prof. Michael Rodriguez", role: "Principal Investigator", expertise: "Quantum ML" },
      { name: "Dr. Emily Watson", role: "Research Scientist", expertise: "Optimization" }
    ]
  },
  {
    id: "multimodal-fusion",
    title: "Multimodal Fusion Lab",
    description: "Developing AI systems that seamlessly integrate vision, language, and audio processing.",
    category: "research",
    icon: Brain,
    features: [
      "Cross-Modal Learning",
      "Unified Representations",
      "Multitask Learning",
      "Attention Mechanisms",
      "Evaluation Benchmarks",
      "Vision-Language Models",
      "Audio-Visual Integration",
      "Multilingual Processing"
    ],
    status: "active",
    participants: 40,
    badge: "Hot Research",
    longDescription: "The Multimodal Fusion Lab focuses on creating AI systems that can understand and generate content across multiple modalities simultaneously. We develop unified models that can process text, images, audio, and video together, enabling more natural and comprehensive AI interactions.",
    objectives: [
      "Build unified multimodal representation learning",
      "Develop cross-modal attention mechanisms",
      "Create comprehensive evaluation benchmarks",
      "Advance multimodal generation capabilities"
    ],
    milestones: [
      { title: "Unified Architecture", progress: 90, status: "Completed" },
      { title: "Cross-Modal Attention", progress: 75, status: "In Progress" },
      { title: "Benchmark Dataset", progress: 80, status: "Completed" },
      { title: "Generation Models", progress: 55, status: "Active Development" }
    ],
    publications: [
      "Multimodal Fusion: A Survey of Recent Advances",
      "Attention Mechanisms for Cross-Modal Learning",
      "Evaluating Multimodal AI Systems: Benchmarks and Metrics"
    ],
    team: [
      { name: "Dr. James Park", role: "Lab Director", expertise: "Multimodal AI" },
      { name: "Dr. Lisa Thompson", role: "Senior Researcher", expertise: "Computer Vision" },
      { name: "Prof. David Kim", role: "Research Lead", expertise: "NLP" }
    ]
  },
  {
    id: "autonomous-systems",
    title: "Autonomous Systems Lab",
    description: "Building safe and reliable autonomous AI agents for real-world applications.",
    category: "beta",
    icon: Shield,
    features: [
      "Reinforcement Learning",
      "Safety Constraints",
      "Real-world Testing",
      "Human-AI Interaction",
      "Deployment Frameworks",
      "Safety Verification",
      "Explainable AI",
      "Robustness Testing"
    ],
    status: "beta",
    participants: 30,
    badge: "Beta Testing",
    longDescription: "Our Autonomous Systems Lab develops AI agents that can operate safely and reliably in complex real-world environments. We focus on reinforcement learning, safety constraints, and human-AI interaction to create autonomous systems that are trustworthy and beneficial.",
    objectives: [
      "Develop safe autonomous AI agents",
      "Create comprehensive safety verification frameworks",
      "Advance human-AI interaction paradigms",
      "Ensure robustness in real-world deployment"
    ],
    milestones: [
      { title: "Safety Framework", progress: 85, status: "Completed" },
      { title: "Autonomous Agent", progress: 70, status: "Beta Testing" },
      { title: "Safety Verification", progress: 60, status: "In Progress" },
      { title: "Real-world Deployment", progress: 30, status: "Pilot Phase" }
    ],
    publications: [
      "Safe Autonomous Systems: A Framework for Verification",
      "Human-AI Interaction in Autonomous Environments",
      "Robustness Testing for Autonomous AI Agents"
    ],
    team: [
      { name: "Dr. Robert Chen", role: "Lab Director", expertise: "Autonomous Systems" },
      { name: "Dr. Maria Gonzalez", role: "Safety Lead", expertise: "AI Safety" },
      { name: "Prof. Thomas Anderson", role: "Research Scientist", expertise: "Reinforcement Learning" }
    ]
  },
  {
    id: "neural-architecture",
    title: "Neural Architecture Lab",
    description: "Researching novel neural network architectures and training methodologies.",
    category: "research",
    icon: TestTube,
    features: [
      "Architecture Search",
      "Efficient Training",
      "Model Compression",
      "Hardware Optimization",
      "Scalability Studies",
      "Neural Architecture Search",
      "Efficient Transformers",
      "Hardware-Aware Design"
    ],
    status: "active",
    participants: 35,
    longDescription: "The Neural Architecture Lab explores innovative neural network designs and training techniques. We research automated architecture search, efficient training methods, model compression, and hardware-optimized neural networks to advance the state-of-the-art in deep learning.",
    objectives: [
      "Develop automated neural architecture search",
      "Create efficient training methodologies",
      "Advance model compression techniques",
      "Optimize neural networks for specific hardware"
    ],
    milestones: [
      { title: "NAS Algorithm", progress: 90, status: "Completed" },
      { title: "Efficient Training", progress: 75, status: "In Progress" },
      { title: "Model Compression", progress: 65, status: "Active Development" },
      { title: "Hardware Optimization", progress: 50, status: "Research Phase" }
    ],
    publications: [
      "Neural Architecture Search: Methods and Applications",
      "Efficient Training of Deep Neural Networks",
      "Model Compression for Edge Deployment"
    ],
    team: [
      { name: "Dr. Anna Lee", role: "Lab Director", expertise: "Neural Architecture" },
      { name: "Dr. Kevin Zhang", role: "Research Scientist", expertise: "AutoML" },
      { name: "Prof. Jennifer Liu", role: "Principal Researcher", expertise: "Deep Learning" }
    ]
  },
  {
    id: "ai-ethics",
    title: "AI Ethics & Fairness Lab",
    description: "Addressing ethical challenges and ensuring fairness in AI systems.",
    category: "research",
    icon: Users,
    features: [
      "Bias Detection",
      "Fairness Metrics",
      "Ethical Frameworks",
      "Policy Research",
      "Community Engagement",
      "Bias Mitigation",
      "Fairness Auditing",
      "Ethical AI Guidelines"
    ],
    status: "active",
    participants: 20,
    longDescription: "The AI Ethics & Fairness Lab addresses the critical ethical challenges in artificial intelligence development and deployment. We research bias detection, fairness metrics, ethical frameworks, and policy recommendations to ensure AI systems are developed and used responsibly.",
    objectives: [
      "Develop comprehensive bias detection methods",
      "Create fairness metrics and evaluation frameworks",
      "Establish ethical guidelines for AI development",
      "Influence policy and regulatory frameworks"
    ],
    milestones: [
      { title: "Bias Detection Tools", progress: 85, status: "Completed" },
      { title: "Fairness Framework", progress: 70, status: "In Progress" },
      { title: "Ethical Guidelines", progress: 60, status: "Active Development" },
      { title: "Policy Research", progress: 45, status: "Research Phase" }
    ],
    publications: [
      "Bias Detection in Machine Learning: A Comprehensive Survey",
      "Fairness Metrics for AI Systems",
      "Ethical Frameworks for Responsible AI Development"
    ],
    team: [
      { name: "Dr. Sophia Patel", role: "Lab Director", expertise: "AI Ethics" },
      { name: "Prof. Marcus Johnson", role: "Ethics Lead", expertise: "Philosophy of AI" },
      { name: "Dr. Rachel Green", role: "Research Scientist", expertise: "Fairness in ML" }
    ]
  },
  {
    id: "edge-ai",
    title: "Edge AI Lab",
    description: "Developing AI solutions that run efficiently on edge devices and IoT systems.",
    category: "beta",
    icon: Code,
    features: [
      "Model Optimization",
      "Edge Deployment",
      "Low-Power Inference",
      "Privacy Preservation",
      "Real-time Processing",
      "TinyML",
      "Federated Learning",
      "On-device Training"
    ],
    status: "beta",
    participants: 28,
    badge: "New",
    longDescription: "The Edge AI Lab focuses on bringing powerful AI capabilities to edge devices and IoT systems. We develop optimized models that run efficiently on low-power devices while maintaining privacy and enabling real-time processing for applications like smart homes, industrial IoT, and mobile devices.",
    objectives: [
      "Optimize AI models for edge deployment",
      "Develop low-power inference techniques",
      "Ensure privacy preservation on edge devices",
      "Enable real-time AI processing at the edge"
    ],
    milestones: [
      { title: "Model Optimization", progress: 80, status: "Completed" },
      { title: "Edge Framework", progress: 65, status: "In Progress" },
      { title: "Privacy Features", progress: 55, status: "Active Development" },
      { title: "Real-time Processing", progress: 40, status: "Research Phase" }
    ],
    publications: [
      "Edge AI: Optimization Techniques for Resource-Constrained Devices",
      "Privacy-Preserving AI at the Edge",
      "Real-time AI Processing for IoT Applications"
    ],
    team: [
      { name: "Dr. Alex Wong", role: "Lab Director", expertise: "Edge Computing" },
      { name: "Dr. Nina Chen", role: "Research Scientist", expertise: "TinyML" },
      { name: "Prof. Daniel Lee", role: "Principal Investigator", expertise: "IoT Systems" }
    ]
  },
  {
    id: "creative-ai",
    title: "Creative AI Lab",
    description: "Exploring AI's potential in creative fields like art, music, and design.",
    category: "community",
    icon: Star,
    features: [
      "Generative Art",
      "Music Composition",
      "Design Automation",
      "Creative Tools",
      "Artist Collaboration",
      "Style Transfer",
      "Content Generation",
      "Creative Assistance"
    ],
    status: "active",
    participants: 50,
    badge: "Community Favorite",
    longDescription: "The Creative AI Lab explores how artificial intelligence can enhance and augment human creativity. We develop AI tools for artists, musicians, and designers, research generative art techniques, and collaborate with creative professionals to push the boundaries of AI-assisted creation.",
    objectives: [
      "Develop AI tools for creative professionals",
      "Research generative art and music techniques",
      "Create human-AI collaborative frameworks",
      "Explore the intersection of AI and human creativity"
    ],
    milestones: [
      { title: "Creative Tools Suite", progress: 85, status: "Completed" },
      { title: "Generative Art Models", progress: 75, status: "In Progress" },
      { title: "Music Composition AI", progress: 65, status: "Active Development" },
      { title: "Artist Collaboration Platform", progress: 50, status: "Beta Testing" }
    ],
    publications: [
      "AI-Augmented Creativity: Tools and Techniques",
      "Generative Art: AI and Human Collaboration",
      "Music Composition with Artificial Intelligence"
    ],
    team: [
      { name: "Dr. Maya Rivera", role: "Lab Director", expertise: "Creative AI" },
      { name: "Prof. Carlos Mendez", role: "Research Lead", expertise: "Generative Art" },
      { name: "Dr. Zoe Taylor", role: "Artist-in-Residence", expertise: "Digital Art" }
    ]
  },
  {
    id: "federated-learning",
    title: "Federated Learning Lab",
    description: "Researching privacy-preserving machine learning across distributed data sources.",
    category: "research",
    icon: Shield,
    features: [
      "Privacy Preservation",
      "Distributed Training",
      "Secure Aggregation",
      "Communication Efficiency",
      "Scalability Solutions",
      "Differential Privacy",
      "Homomorphic Encryption",
      "Secure Multi-party Computation"
    ],
    status: "coming-soon",
    badge: "Coming Soon",
    longDescription: "The Federated Learning Lab researches privacy-preserving machine learning techniques that enable training AI models across distributed data sources without compromising individual privacy. We develop secure aggregation methods, communication-efficient protocols, and scalable solutions for federated learning.",
    objectives: [
      "Develop privacy-preserving federated learning algorithms",
      "Create secure model aggregation techniques",
      "Optimize communication efficiency",
      "Build scalable federated learning frameworks"
    ],
    milestones: [
      { title: "Privacy Framework", progress: 70, status: "In Progress" },
      { title: "Secure Aggregation", progress: 50, status: "Research Phase" },
      { title: "Communication Optimization", progress: 30, status: "Planning Phase" },
      { title: "Scalability Solutions", progress: 20, status: "Research Phase" }
    ],
    publications: [
      "Federated Learning: Privacy and Efficiency",
      "Secure Aggregation in Distributed Machine Learning",
      "Communication-Efficient Federated Learning"
    ],
    team: [
      { name: "Dr. Victor Kumar", role: "Lab Director", expertise: "Privacy-Preserving ML" },
      { name: "Prof. Alice Wang", role: "Research Lead", expertise: "Cryptography" },
      { name: "Dr. Benjamin Foster", role: "Research Scientist", expertise: "Distributed Systems" }
    ]
  }
]

interface LabPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function LabPage({ params }: LabPageProps) {
  const { id: labId } = await params
  const lab = labs.find(l => l.id === labId)

  if (!lab) {
    notFound()
  }

  const IconComponent = lab.icon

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
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/labs" className="hover:text-foreground">Labs</Link>
            <span>/</span>
            <span className="text-foreground">{lab.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden theme-gradient text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                <IconComponent className="h-12 w-12" />
              </div>
              <div className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(lab.status)} text-white`}>
                {lab.status.replace('-', ' ').toUpperCase()}
              </div>
              {lab.badge && (
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {lab.badge}
                </Badge>
              )}
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              {lab.title}
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              {lab.longDescription || lab.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-50 font-semibold px-8">
                Join Research Team
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 px-8">
                <Play className="mr-2 h-5 w-5" />
                View Demos
              </Button>
            </div>

            {lab.participants && (
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-6 py-3 backdrop-blur-sm">
                <Users className="h-5 w-5" />
                <span className="text-lg font-semibold">{lab.participants} Active Researchers</span>
              </div>
            )}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-purple-500/20 rounded-full blur-xl" />
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <Tabs defaultValue="overview" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="objectives">Objectives</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="publications">Publications</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-12">
            {/* Key Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lab.features.slice(0, 6).map((feature, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <Check className="h-8 w-8 text-green-500 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">{feature}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Lab Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">{lab.participants || 0}</div>
                <div className="text-muted-foreground">Researchers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">{lab.features.length}</div>
                <div className="text-muted-foreground">Features</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">{lab.publications?.length || 0}</div>
                <div className="text-muted-foreground">Publications</div>
              </div>
              <div>
                <div className={`text-3xl font-bold mb-2 ${lab.status === 'active' ? 'text-green-500' :
                    lab.status === 'beta' ? 'text-blue-500' :
                      lab.status === 'coming-soon' ? 'text-orange-500' : 'text-gray-500'
                  }`}>
                  {lab.status === 'active' ? 'Active' :
                    lab.status === 'beta' ? 'Beta' :
                      lab.status === 'coming-soon' ? 'Soon' : 'Unknown'}
                </div>
                <div className="text-muted-foreground">Status</div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="objectives" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Research Objectives
                </CardTitle>
                <CardDescription>
                  Our mission and key goals for {lab.title}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lab.objectives?.map((objective, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                      <Target className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{objective}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {lab.milestones?.map((milestone, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{milestone.title}</CardTitle>
                    <CardDescription>{milestone.status}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{milestone.progress}%</span>
                      </div>
                      <Progress value={milestone.progress} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="team" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {lab.team?.map((member, index) => (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-1">{member.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{member.role}</p>
                    <Badge variant="outline" className="text-xs">
                      {member.expertise}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="publications" className="space-y-8">
            {lab.publications && lab.publications.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {lab.publications.map((publication, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <BookOpen className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-semibold mb-2">{publication}</h3>
                          <p className="text-muted-foreground text-sm mb-3">
                            Published research paper exploring key findings from {lab.title}
                          </p>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Publications Coming Soon</h3>
                  <p className="text-muted-foreground">
                    Research publications from {lab.title} will be available here.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Labs */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Related Research Labs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {labs
                .filter(l => l.id !== lab.id && l.category === lab.category && l.status !== 'coming-soon')
                .slice(0, 3)
                .map((relatedLab) => {
                  const RelatedIcon = relatedLab.icon
                  return (
                    <Card key={relatedLab.id} className="group hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <RelatedIcon className="h-6 w-6 text-primary" />
                          <CardTitle className="text-lg">{relatedLab.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="mb-4">
                          {relatedLab.description}
                        </CardDescription>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className={getStatusColor(relatedLab.status) + ' text-white border-0'}>
                            {relatedLab.status.replace('-', ' ').toUpperCase()}
                          </Badge>
                          <Button variant="outline" asChild className="group-hover:bg-primary group-hover:text-primary-foreground">
                            <Link href={`/labs/${relatedLab.id}`}>
                              Learn More
                              <ExternalLink className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Contribute to {lab.title}?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join our research team and help shape the future of AI. We&apos;re always looking for talented researchers and collaborators.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="font-semibold px-8">
              Apply to Join
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8">
              <MessageSquare className="mr-2 h-5 w-5" />
              Contact Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}