// app/careers/page.tsx
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  MapPin,
  Users,
  Clock,
  Calendar,
  ChevronRight,
  Building,
  Briefcase,
  TrendingUp
} from "lucide-react"

export default function CareersPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-purple-500/5 to-blue-500/10 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Join Our Team
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Shape the future of AI with us. We&apos;re looking for passionate innovators,
              creative thinkers, and problem solvers to join our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8">
                <Briefcase className="h-5 w-5 mr-2" />
                View Open Positions
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8">
                <TrendingUp className="h-5 w-5 mr-2" />
                Our Culture
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Sidebar - Locations */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Locations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {locations.map((location) => (
                    <Link
                      key={location.id}
                      href={`/careers?location=${location.id}`}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                        <span className="font-medium">{location.name}</span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {location.count}
                      </Badge>
                    </Link>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="mt-6">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Why Join Us?</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-sm">50+ Team Members</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Building className="h-4 w-4 text-primary" />
                      <span className="text-sm">Remote First</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-4 w-4 text-primary" />
                      <span className="text-sm">Fast Growing</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Content - Career Listings */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Open Positions</h2>
                  <p className="text-muted-foreground">
                    Discover exciting opportunities to grow your career with us
                  </p>
                </div>
                <Badge variant="outline" className="text-sm">
                  {careers.length} positions available
                </Badge>
              </div>

              {/* Career Cards */}
              <div className="space-y-6">
                {careers.map((career) => (
                  <Card key={career.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        {/* Logo Section - 1/4 */}
                        <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-2xl font-bold text-primary">
                            {career.company.charAt(0)}
                          </span>
                        </div>

                        {/* Content Section - 3/4 */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <Link
                                href={`/careers/${career.slug}`}
                                className="text-xl font-semibold hover:text-primary transition-colors line-clamp-1"
                              >
                                {career.title}
                              </Link>
                              <p className="text-muted-foreground mt-1">{career.company}</p>
                            </div>
                            <Button variant="ghost" size="sm" asChild>
                              <Link href={`/careers/${career.slug}`}>
                                <ChevronRight className="h-4 w-4" />
                              </Link>
                            </Button>
                          </div>

                          {/* Career Meta */}
                          <div className="flex flex-wrap items-center gap-4 mb-4">
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Users className="h-4 w-4" />
                              <span>Career ID: {career.id}</span>
                            </div>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span>{career.daysPosted} days ago</span>
                            </div>
                            <div className="flex items-center gap-1 text-sm">
                              <Calendar className="h-4 w-4 text-red-500" />
                              <span className="text-red-500 font-medium">
                                {new Date(career.postedDate).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </span>
                            </div>
                          </div>

                          {/* Tags and Location */}
                          <div className="flex flex-wrap items-center gap-2 mb-4">
                            <Badge variant="outline">{career.type}</Badge>
                            <Badge variant="outline">{career.level}</Badge>
                            <Badge variant="outline">{career.location}</Badge>
                          </div>

                          {/* Description Preview */}
                          <p className="text-muted-foreground text-sm line-clamp-2">
                            {career.description}
                          </p>
                        </div>
                      </div>

                      <Separator className="mt-6" />
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center mt-12">
                <div className="flex items-center gap-2">
                  <Button variant="outline" disabled>
                    Previous
                  </Button>
                  <Button variant="default">1</Button>
                  <Button variant="outline">2</Button>
                  <Button variant="outline">3</Button>
                  <span className="px-2">...</span>
                  <Button variant="outline">10</Button>
                  <Button variant="outline">
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Don&apos;t see the perfect role?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            We&apos;re always looking for talented individuals. Send us your resume and
            we&apos;ll keep you in mind for future opportunities.
          </p>
          <Button size="lg" className="text-lg px-8">
            Send Your Resume
          </Button>
        </div>
      </section>
    </div>
  )
}

// Sample data
const locations = [
  { id: "remote", name: "Remote", count: 12 },
  { id: "hanoi", name: "Hanoi", count: 8 },
  { id: "ho-chi-minh", name: "Ho Chi Minh", count: 6 },
  { id: "da-nang", name: "Da Nang", count: 4 },
  { id: "can-tho", name: "Can Tho", count: 2 },
  { id: "hai-phong", name: "Hai Phong", count: 1 }
]

const careers = [
  {
    id: "001",
    slug: "senior-ai-engineer",
    title: "Senior AI Engineer",
    company: "BangkeutAIPro",
    type: "Full-time",
    level: "Senior",
    location: "Remote",
    daysPosted: 3,
    postedDate: "2025-10-15",
    description: "Lead the development of cutting-edge AI solutions and mentor junior engineers in best practices for machine learning and deep learning technologies."
  },
  {
    id: "002",
    slug: "machine-learning-researcher",
    title: "Machine Learning Researcher",
    company: "BangkeutAIPro",
    type: "Full-time",
    level: "Mid-level",
    location: "Hanoi",
    daysPosted: 5,
    postedDate: "2025-10-13",
    description: "Conduct research on novel machine learning algorithms and publish findings in top-tier conferences. Work closely with the engineering team to implement research insights."
  },
  {
    id: "003",
    slug: "frontend-developer-react",
    title: "Frontend Developer (React)",
    company: "BangkeutAIPro",
    type: "Full-time",
    level: "Mid-level",
    location: "Ho Chi Minh",
    daysPosted: 7,
    postedDate: "2025-10-11",
    description: "Build responsive and interactive user interfaces for our AI-powered applications using React, TypeScript, and modern frontend technologies."
  },
  {
    id: "004",
    slug: "devops-engineer",
    title: "DevOps Engineer",
    company: "BangkeutAIPro",
    type: "Full-time",
    level: "Senior",
    location: "Remote",
    daysPosted: 10,
    postedDate: "2025-10-08",
    description: "Design and maintain scalable infrastructure for AI model training and deployment. Implement CI/CD pipelines and ensure high availability of our services."
  },
  {
    id: "005",
    slug: "product-manager-ai",
    title: "Product Manager - AI Products",
    company: "BangkeutAIPro",
    type: "Full-time",
    level: "Senior",
    location: "Hanoi",
    daysPosted: 12,
    postedDate: "2025-10-06",
    description: "Define product strategy for AI-powered solutions, work with engineering teams to deliver features, and drive product growth through data-driven decisions."
  },
  {
    id: "006",
    slug: "data-scientist",
    title: "Data Scientist",
    company: "BangkeutAIPro",
    type: "Full-time",
    level: "Mid-level",
    location: "Da Nang",
    daysPosted: 15,
    postedDate: "2025-10-03",
    description: "Analyze large datasets to extract insights, build predictive models, and collaborate with engineering teams to deploy ML solutions in production."
  },
  {
    id: "007",
    slug: "ux-ui-designer",
    title: "UX/UI Designer",
    company: "BangkeutAIPro",
    type: "Full-time",
    level: "Mid-level",
    location: "Ho Chi Minh",
    daysPosted: 18,
    postedDate: "2025-09-30",
    description: "Create intuitive and beautiful user experiences for our AI applications. Conduct user research, design wireframes, and collaborate with development teams."
  },
  {
    id: "008",
    slug: "backend-engineer-nodejs",
    title: "Backend Engineer (Node.js)",
    company: "BangkeutAIPro",
    type: "Full-time",
    level: "Mid-level",
    location: "Can Tho",
    daysPosted: 20,
    postedDate: "2025-09-28",
    description: "Develop robust backend services and APIs using Node.js, implement database solutions, and ensure scalability and security of our platform."
  }
]