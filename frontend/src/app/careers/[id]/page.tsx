// app/careers/[id]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  ArrowLeft,
  MapPin,
  Users,
  Clock,
  Calendar,
  Building,
  Briefcase,
  Send,
  Share2,
  Bookmark,
  ExternalLink
} from "lucide-react"

interface CareerDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function CareerDetailPage({ params }: CareerDetailPageProps) {
  const { id } = await params
  const career = careers.find(c => c.slug === id)

  if (!career) {
    notFound()
  }

  const formattedDate = new Date(career.postedDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/careers" className="hover:text-foreground">Careers</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{career.title}</span>
          </nav>
        </div>
      </div>

      {/* Header Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link href="/careers">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Careers
              </Button>
            </Link>

            {/* Job Header */}
            <div className="flex flex-col lg:flex-row gap-8 mb-8">
              {/* Company Logo */}
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary">
                    {career.company.charAt(0)}
                  </span>
                </div>
              </div>

              {/* Job Details */}
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">{career.title}</h1>
                <p className="text-xl text-muted-foreground mb-6">{career.company}</p>

                {/* Job Meta */}
                <div className="flex flex-wrap items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">{career.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-muted-foreground" />
                    <span>{career.type}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <span>Career ID: {career.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <span>{career.daysPosted} days ago</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-red-500" />
                    <span className="text-red-500 font-medium">{formattedDate}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="outline">{career.level}</Badge>
                  <Badge variant="outline">{career.department}</Badge>
                  <Badge variant="outline">{career.employmentType}</Badge>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="flex-1 sm:flex-none">
                    <Send className="h-4 w-4 mr-2" />
                    Apply Now
                  </Button>
                  <Button variant="outline" size="lg">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Save Job
                  </Button>
                  <Button variant="outline" size="lg">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Job Description */}
                <Card>
                  <CardHeader>
                    <CardTitle>Job Description</CardTitle>
                  </CardHeader>
                  <CardContent className="prose prose-lg max-w-none">
                    <div dangerouslySetInnerHTML={{ __html: career.fullDescription }} />
                  </CardContent>
                </Card>

                {/* Requirements */}
                <Card>
                  <CardHeader>
                    <CardTitle>Requirements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {career.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Benefits */}
                <Card>
                  <CardHeader>
                    <CardTitle>What We Offer</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {career.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Application Form */}
                <Card>
                  <CardHeader>
                    <CardTitle>Apply for this position</CardTitle>
                    <CardDescription>
                      Fill out the form below to submit your application
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input id="firstName" placeholder="Your first name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input id="lastName" placeholder="Your last name" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" placeholder="your.email@example.com" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" placeholder="+84 XX XXX XXXX" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="linkedin">LinkedIn Profile</Label>
                      <Input id="linkedin" placeholder="https://linkedin.com/in/yourprofile" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="portfolio">Portfolio/Resume Link</Label>
                      <Input id="portfolio" placeholder="https://yourportfolio.com or resume link" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="coverLetter">Cover Letter</Label>
                      <Textarea
                        id="coverLetter"
                        placeholder="Tell us why you're interested in this position..."
                        rows={4}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="resume">Resume/CV *</Label>
                      <Input id="resume" type="file" accept=".pdf,.doc,.docx" />
                      <p className="text-sm text-muted-foreground">
                        Upload your resume in PDF, DOC, or DOCX format (max 5MB)
                      </p>
                    </div>

                    <Button className="w-full" size="lg">
                      <Send className="h-4 w-4 mr-2" />
                      Submit Application
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Job Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Job Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Department:</span>
                      <span className="font-medium">{career.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="font-medium">{career.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="font-medium">{career.employmentType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Level:</span>
                      <span className="font-medium">{career.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Salary:</span>
                      <span className="font-medium">{career.salary}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Company Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">About {career.company}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {career.companyDescription}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Building className="h-4 w-4" />
                        <span>{career.companySize} employees</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{career.location}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Related Jobs */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Similar Positions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {careers
                      .filter(c => c.id !== career.id && c.department === career.department)
                      .slice(0, 3)
                      .map((relatedCareer) => (
                        <Link
                          key={relatedCareer.id}
                          href={`/careers/${relatedCareer.slug}`}
                          className="block p-3 rounded-lg hover:bg-muted transition-colors"
                        >
                          <h4 className="font-medium mb-1 line-clamp-1">{relatedCareer.title}</h4>
                          <p className="text-sm text-muted-foreground">{relatedCareer.location}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-xs">{relatedCareer.level}</Badge>
                            <span className="text-xs text-muted-foreground">
                              {relatedCareer.daysPosted} days ago
                            </span>
                          </div>
                        </Link>
                      ))}
                  </CardContent>
                </Card>

                {/* Contact */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Questions?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Have questions about this position? We&apos;re here to help.
                    </p>
                    <Button variant="outline" className="w-full" asChild>
                      <Link href="/contact">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Contact Us
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Extended career data with full details
const careers = [
  {
    id: "001",
    slug: "senior-ai-engineer",
    title: "Senior AI Engineer",
    company: "BangkeutAIPro",
    department: "Engineering",
    level: "Senior",
    type: "Full-time",
    employmentType: "Permanent",
    location: "Remote",
    salary: "$80k - $120k",
    daysPosted: 3,
    postedDate: "2025-10-15",
    companySize: "50-100",
    companyDescription: "Leading AI solutions provider focused on democratizing access to advanced AI technologies.",
    description: "Lead the development of cutting-edge AI solutions and mentor junior engineers in best practices for machine learning and deep learning technologies.",
    fullDescription: `
      <h3>About the Role</h3>
      <p>As a Senior AI Engineer at BangkeutAIPro, you will lead the development of our core AI systems and mentor a team of talented engineers. You will work on cutting-edge machine learning projects that impact millions of users worldwide.</p>

      <h3>Key Responsibilities</h3>
      <ul>
        <li>Design and implement scalable AI/ML systems and infrastructure</li>
        <li>Lead technical architecture decisions for AI products</li>
        <li>Mentor junior engineers and conduct code reviews</li>
        <li>Collaborate with product and research teams on new features</li>
        <li>Optimize AI models for performance and scalability</li>
        <li>Stay current with latest AI/ML research and technologies</li>
      </ul>

      <h3>What We Look For</h3>
      <p>We are looking for engineers who are passionate about AI and have a proven track record of building production-ready ML systems. You should be comfortable with both research and engineering aspects of AI development.</p>
    `,
    requirements: [
      "5+ years of experience in AI/ML engineering",
      "Strong proficiency in Python, TensorFlow, and PyTorch",
      "Experience with distributed computing and MLOps",
      "Bachelor's or Master's degree in Computer Science, AI, or related field",
      "Experience leading technical teams and mentoring engineers",
      "Strong problem-solving and communication skills"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Remote work flexibility",
      "Health, dental, and vision insurance",
      "Professional development budget",
      "Flexible PTO policy",
      "Top-tier equipment and tools"
    ]
  },
  {
    id: "002",
    slug: "machine-learning-researcher",
    title: "Machine Learning Researcher",
    company: "BangkeutAIPro",
    department: "Research",
    level: "Mid-level",
    type: "Full-time",
    employmentType: "Permanent",
    location: "Hanoi",
    salary: "$60k - $90k",
    daysPosted: 5,
    postedDate: "2025-10-13",
    companySize: "50-100",
    companyDescription: "Leading AI solutions provider focused on democratizing access to advanced AI technologies.",
    description: "Conduct research on novel machine learning algorithms and publish findings in top-tier conferences. Work closely with the engineering team to implement research insights.",
    fullDescription: `
      <h3>About the Role</h3>
      <p>Join our research team to advance the frontiers of machine learning. You will conduct cutting-edge research, publish in top conferences, and collaborate with engineers to bring your research to production.</p>

      <h3>Key Responsibilities</h3>
      <ul>
        <li>Conduct original research in machine learning and AI</li>
        <li>Publish research findings in top-tier conferences and journals</li>
        <li>Collaborate with engineering teams on technology transfer</li>
        <li>Present research at internal and external events</li>
        <li>Mentor junior researchers and interns</li>
      </ul>
    `,
    requirements: [
      "PhD in Machine Learning, AI, or related field",
      "Strong publication record in top conferences",
      "Expertise in deep learning and neural networks",
      "Proficiency in Python and ML frameworks",
      "Experience with research collaboration",
      "Strong mathematical and analytical skills"
    ],
    benefits: [
      "Competitive research-focused compensation",
      "Conference and publication travel budget",
      "Access to latest research tools and datasets",
      "Flexible work arrangements",
      "Health insurance coverage",
      "Professional development opportunities"
    ]
  },
  {
    id: "003",
    slug: "frontend-developer-react",
    title: "Frontend Developer (React)",
    company: "BangkeutAIPro",
    department: "Engineering",
    level: "Mid-level",
    type: "Full-time",
    employmentType: "Permanent",
    location: "Ho Chi Minh",
    salary: "$50k - $80k",
    daysPosted: 7,
    postedDate: "2025-10-11",
    companySize: "50-100",
    companyDescription: "Leading AI solutions provider focused on democratizing access to advanced AI technologies.",
    description: "Build responsive and interactive user interfaces for our AI-powered applications using React, TypeScript, and modern frontend technologies.",
    fullDescription: `
      <h3>About the Role</h3>
      <p>As a Frontend Developer at BangkeutAIPro, you will be responsible for creating beautiful, responsive, and user-friendly interfaces for our AI-powered applications. You will work closely with our design and backend teams to deliver exceptional user experiences.</p>

      <h3>Key Responsibilities</h3>
      <ul>
        <li>Develop and maintain responsive web applications using React and TypeScript</li>
        <li>Collaborate with UX/UI designers to implement pixel-perfect designs</li>
        <li>Optimize applications for maximum speed and scalability</li>
        <li>Write clean, maintainable, and well-documented code</li>
        <li>Participate in code reviews and contribute to team best practices</li>
        <li>Stay up-to-date with latest frontend technologies and trends</li>
      </ul>

      <h3>What We Look For</h3>
      <p>We are looking for passionate frontend developers who love creating amazing user experiences. You should have a strong foundation in modern web technologies and a keen eye for design and usability.</p>
    `,
    requirements: [
      "3+ years of experience with React and TypeScript",
      "Strong proficiency in HTML, CSS, and JavaScript",
      "Experience with modern frontend build tools (Webpack, Vite, etc.)",
      "Knowledge of state management (Redux, Zustand, etc.)",
      "Understanding of responsive design and cross-browser compatibility",
      "Experience with version control (Git) and agile development"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Flexible work arrangements",
      "Health insurance coverage",
      "Professional development budget",
      "Modern development tools and equipment",
      "Collaborative and innovative work environment"
    ]
  },
  {
    id: "004",
    slug: "devops-engineer",
    title: "DevOps Engineer",
    company: "BangkeutAIPro",
    department: "Engineering",
    level: "Senior",
    type: "Full-time",
    employmentType: "Permanent",
    location: "Remote",
    salary: "$70k - $100k",
    daysPosted: 10,
    postedDate: "2025-10-08",
    companySize: "50-100",
    companyDescription: "Leading AI solutions provider focused on democratizing access to advanced AI technologies.",
    description: "Design and maintain scalable infrastructure for AI model training and deployment. Implement CI/CD pipelines and ensure high availability of our services.",
    fullDescription: `
      <h3>About the Role</h3>
      <p>As a DevOps Engineer at BangkeutAIPro, you will be responsible for our infrastructure and deployment pipelines. You will work on automating our development and deployment processes to ensure reliable and scalable AI services.</p>

      <h3>Key Responsibilities</h3>
      <ul>
        <li>Design and maintain cloud infrastructure (AWS, GCP, or Azure)</li>
        <li>Implement and maintain CI/CD pipelines</li>
        <li>Monitor system performance and ensure high availability</li>
        <li>Automate deployment and scaling processes</li>
        <li>Collaborate with development teams on infrastructure needs</li>
        <li>Implement security best practices and compliance</li>
      </ul>

      <h3>What We Look For</h3>
      <p>We are looking for experienced DevOps engineers who are passionate about automation and scalable infrastructure. You should have a strong background in cloud technologies and infrastructure as code.</p>
    `,
    requirements: [
      "4+ years of experience in DevOps or SRE roles",
      "Strong experience with cloud platforms (AWS, GCP, or Azure)",
      "Proficiency in infrastructure as code (Terraform, CloudFormation)",
      "Experience with containerization (Docker, Kubernetes)",
      "Knowledge of CI/CD tools (Jenkins, GitLab CI, GitHub Actions)",
      "Strong scripting skills (Python, Bash, etc.)"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Remote work flexibility",
      "Health, dental, and vision insurance",
      "Professional development budget",
      "Flexible PTO policy",
      "Top-tier equipment and tools"
    ]
  },
  {
    id: "005",
    slug: "product-manager-ai",
    title: "Product Manager - AI Products",
    company: "BangkeutAIPro",
    department: "Product",
    level: "Senior",
    type: "Full-time",
    employmentType: "Permanent",
    location: "Hanoi",
    salary: "$60k - $90k",
    daysPosted: 12,
    postedDate: "2025-10-06",
    companySize: "50-100",
    companyDescription: "Leading AI solutions provider focused on democratizing access to advanced AI technologies.",
    description: "Define product strategy for AI-powered solutions, work with engineering teams to deliver features, and drive product growth through data-driven decisions.",
    fullDescription: `
      <h3>About the Role</h3>
      <p>As a Product Manager for AI Products at BangkeutAIPro, you will drive the product strategy and roadmap for our AI-powered solutions. You will work closely with engineering, design, and business teams to deliver innovative products that solve real customer problems.</p>

      <h3>Key Responsibilities</h3>
      <ul>
        <li>Define product vision and strategy for AI products</li>
        <li>Conduct market research and competitive analysis</li>
        <li>Work with engineering teams to prioritize and deliver features</li>
        <li>Analyze product metrics and user feedback</li>
        <li>Collaborate with marketing and sales teams on go-to-market strategies</li>
        <li>Present product plans to stakeholders and executives</li>
      </ul>

      <h3>What We Look For</h3>
      <p>We are looking for product managers who understand both technology and business. You should have experience in AI/ML products and a track record of launching successful products.</p>
    `,
    requirements: [
      "4+ years of product management experience",
      "Experience with AI/ML products or technical products",
      "Strong analytical and data-driven decision making skills",
      "Excellent communication and presentation skills",
      "Experience with agile development methodologies",
      "Technical background or ability to understand complex systems"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Health insurance coverage",
      "Professional development budget",
      "Flexible work arrangements",
      "Collaborative and innovative work environment",
      "Opportunity to shape the future of AI products"
    ]
  },
  {
    id: "006",
    slug: "data-scientist",
    title: "Data Scientist",
    company: "BangkeutAIPro",
    department: "Data Science",
    level: "Mid-level",
    type: "Full-time",
    employmentType: "Permanent",
    location: "Da Nang",
    salary: "$55k - $85k",
    daysPosted: 15,
    postedDate: "2025-10-03",
    companySize: "50-100",
    companyDescription: "Leading AI solutions provider focused on democratizing access to advanced AI technologies.",
    description: "Analyze large datasets to extract insights, build predictive models, and collaborate with engineering teams to deploy ML solutions in production.",
    fullDescription: `
      <h3>About the Role</h3>
      <p>As a Data Scientist at BangkeutAIPro, you will work on extracting insights from complex datasets and building predictive models. You will collaborate with cross-functional teams to deploy ML solutions that drive business value.</p>

      <h3>Key Responsibilities</h3>
      <ul>
        <li>Analyze large and complex datasets to extract actionable insights</li>
        <li>Build and validate predictive models using statistical and machine learning techniques</li>
        <li>Collaborate with engineering teams to deploy models in production</li>
        <li>Communicate findings and recommendations to stakeholders</li>
        <li>Develop and maintain data pipelines and automated reporting</li>
        <li>Stay current with latest data science techniques and tools</li>
      </ul>

      <h3>What We Look For</h3>
      <p>We are looking for data scientists who are passionate about solving real-world problems with data. You should have strong analytical skills and experience with both statistical modeling and machine learning.</p>
    `,
    requirements: [
      "3+ years of experience in data science or analytics",
      "Strong proficiency in Python, R, or similar languages",
      "Experience with machine learning frameworks (scikit-learn, TensorFlow, etc.)",
      "Knowledge of statistical analysis and experimental design",
      "Experience with SQL and big data technologies",
      "Strong communication and visualization skills"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Health insurance coverage",
      "Professional development budget",
      "Flexible work arrangements",
      "Access to cutting-edge tools and datasets",
      "Collaborative and innovative work environment"
    ]
  },
  {
    id: "007",
    slug: "ux-ui-designer",
    title: "UX/UI Designer",
    company: "BangkeutAIPro",
    department: "Design",
    level: "Mid-level",
    type: "Full-time",
    employmentType: "Permanent",
    location: "Ho Chi Minh",
    salary: "$45k - $70k",
    daysPosted: 18,
    postedDate: "2025-09-30",
    companySize: "50-100",
    companyDescription: "Leading AI solutions provider focused on democratizing access to advanced AI technologies.",
    description: "Create intuitive and beautiful user experiences for our AI applications. Conduct user research, design wireframes, and collaborate with development teams.",
    fullDescription: `
      <h3>About the Role</h3>
      <p>As a UX/UI Designer at BangkeutAIPro, you will create intuitive and beautiful user experiences for our AI-powered applications. You will work closely with product and engineering teams to design interfaces that delight users and drive engagement.</p>

      <h3>Key Responsibilities</h3>
      <ul>
        <li>Conduct user research and usability testing</li>
        <li>Create wireframes, prototypes, and high-fidelity designs</li>
        <li>Design user interfaces for web and mobile applications</li>
        <li>Collaborate with product managers and developers on design requirements</li>
        <li>Maintain and evolve our design system</li>
        <li>Present design concepts and rationale to stakeholders</li>
      </ul>

      <h3>What We Look For</h3>
      <p>We are looking for designers who are passionate about creating exceptional user experiences. You should have a strong portfolio demonstrating your design skills and understanding of user-centered design principles.</p>
    `,
    requirements: [
      "3+ years of experience in UX/UI design",
      "Proficiency in design tools (Figma, Sketch, Adobe Creative Suite)",
      "Strong portfolio demonstrating design skills",
      "Understanding of user-centered design principles",
      "Experience with prototyping and user testing",
      "Knowledge of design systems and component libraries"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Health insurance coverage",
      "Professional development budget",
      "Flexible work arrangements",
      "Modern design tools and equipment",
      "Creative and collaborative work environment"
    ]
  },
  {
    id: "008",
    slug: "backend-engineer-nodejs",
    title: "Backend Engineer (Node.js)",
    company: "BangkeutAIPro",
    department: "Engineering",
    level: "Mid-level",
    type: "Full-time",
    employmentType: "Permanent",
    location: "Can Tho",
    salary: "$50k - $80k",
    daysPosted: 20,
    postedDate: "2025-09-28",
    companySize: "50-100",
    companyDescription: "Leading AI solutions provider focused on democratizing access to advanced AI technologies.",
    description: "Develop robust backend services and APIs using Node.js, implement database solutions, and ensure scalability and security of our platform.",
    fullDescription: `
      <h3>About the Role</h3>
      <p>As a Backend Engineer at BangkeutAIPro, you will develop and maintain the server-side logic and APIs that power our AI applications. You will work on building scalable, secure, and performant backend systems.</p>

      <h3>Key Responsibilities</h3>
      <ul>
        <li>Design and develop RESTful APIs and microservices</li>
        <li>Implement database solutions and data models</li>
        <li>Ensure application security and data protection</li>
        <li>Optimize application performance and scalability</li>
        <li>Write clean, maintainable, and well-tested code</li>
        <li>Collaborate with frontend and DevOps teams</li>
      </ul>

      <h3>What We Look For</h3>
      <p>We are looking for backend engineers who are passionate about building robust and scalable systems. You should have experience with Node.js and modern backend technologies.</p>
    `,
    requirements: [
      "3+ years of experience with Node.js and JavaScript/TypeScript",
      "Experience with databases (PostgreSQL, MongoDB, etc.)",
      "Knowledge of RESTful API design and microservices",
      "Understanding of security best practices",
      "Experience with testing frameworks and CI/CD",
      "Strong problem-solving and debugging skills"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Health insurance coverage",
      "Professional development budget",
      "Flexible work arrangements",
      "Modern development tools and equipment",
      "Collaborative and innovative work environment"
    ]
  }
]