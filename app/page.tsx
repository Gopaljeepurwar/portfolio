import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Code2,
  Database,
  Gauge,
  GitBranch,
  Layers3,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

import { MotionSection } from "@/components/motion-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const navItems = ["Home", "Impact", "Leadership", "Architecture", "Experience", "Writing", "Explorations", "Contact"];

const heroMetrics = [
  "11+ Years Experience",
  "9+ Engineers Mentored",
  "99.99% Platform Uptime",
  "15,000 TPS Monitoring Platform",
  "30% Bundle Reduction",
  "AI Readiness 15% -> 85%",
];

const impactMetrics = [
  {
    metric: "11+",
    label: "Years Experience",
    detail: "Delivered across frontend, backend, fintech platforms, and engineering leadership.",
    icon: TrendingUp,
  },
  {
    metric: "9+",
    label: "Engineers Mentored",
    detail: "Improved ownership, review quality, delivery discipline, and technical growth.",
    icon: Users,
  },
  {
    metric: "99.99%",
    label: "Platform Uptime",
    detail: "Reliability ownership for mission-critical banking platforms.",
    icon: ShieldCheck,
  },
  {
    metric: "15,000",
    label: "TPS Monitoring Capability",
    detail: "High-scale monitoring capability for operational confidence.",
    icon: Gauge,
  },
  {
    metric: "30%",
    label: "Bundle Reduction",
    detail: "Frontend optimization that improved platform performance and user experience.",
    icon: Zap,
  },
  {
    metric: "5 sec",
    label: "Faster Performance",
    detail: "Reduced critical experience latency through focused performance improvements.",
    icon: Workflow,
  },
  {
    metric: "15% -> 85%",
    label: "AI Readiness",
    detail: "Enabled practical AI adoption and engineering workflow transformation.",
    icon: BrainCircuit,
  },
  {
    metric: "Days -> Minutes",
    label: "Delivery Cycle",
    detail: "Improved delivery speed through modernization, automation, and better release flow.",
    icon: GitBranch,
  },
];

const leadershipPillars = [
  { title: "Team Leadership", description: "Clear ownership, delivery discipline, and engineering standards.", icon: Users },
  { title: "Mentorship", description: "Career growth, code review depth, and stronger engineering judgment.", icon: CheckCircle2 },
  { title: "Architecture Ownership", description: "System boundaries, frontend platforms, API contracts, and tradeoffs.", icon: Layers3 },
  { title: "Engineering Excellence", description: "Performance, quality, security, observability, and maintainability.", icon: Sparkles },
  { title: "Platform Modernization", description: "Modern frontend platforms, release automation, and scalable foundations.", icon: Workflow },
  { title: "Reliability Engineering", description: "Uptime, monitoring, incident learning, and operational readiness.", icon: ShieldCheck },
  { title: "Cross Functional Collaboration", description: "Product, QA, security, operations, and business alignment.", icon: Network },
  { title: "AI Transformation", description: "Practical AI-assisted engineering adoption and readiness initiatives.", icon: BrainCircuit },
];

const architectureDomains = [
  {
    title: "Frontend Engineering",
    description: "Scalable product interfaces and modern frontend architecture.",
    items: ["React", "Next.js", "Vue.js", "TypeScript"],
    icon: Code2,
  },
  {
    title: "Backend Engineering",
    description: "Service layers and APIs supporting business-critical workflows.",
    items: ["Node.js", "Express.js", "REST APIs"],
    icon: Network,
  },
  {
    title: "Data Layer",
    description: "Data modeling and integration across transactional systems.",
    items: ["MySQL", "MongoDB"],
    icon: Database,
  },
  {
    title: "Architecture",
    description: "Technical direction across boundaries, patterns, and system design.",
    items: ["BFF Architecture", "Microservices", "System Design"],
    icon: Layers3,
  },
  {
    title: "Platform Engineering",
    description: "Operational maturity, release confidence, and secure platform foundations.",
    items: ["Observability", "Reliability", "Security", "CI/CD"],
    icon: ShieldCheck,
  },
];

const experience = [
  {
    company: "Paytm Payments Bank",
    period: "Aug 2017 - Present",
    summary: "Engineering leadership across mission-critical banking platforms, architecture, reliability, modernization, and AI transformation.",
    roles: [
      { title: "Senior Technical Lead", period: "Apr 2022 - Present" },
      { title: "Technical Lead", period: "Nov 2020 - May 2022" },
      { title: "Senior Software Engineer", period: "Apr 2018 - Nov 2020" },
      { title: "Software Engineer", period: "Aug 2017 - Mar 2018" },
    ],
    highlights: [
      "Led and mentored 9+ engineers",
      "Architecture ownership",
      "Mission-critical banking platforms",
      "Platform modernization",
      "Reliability engineering",
      "AI transformation initiatives",
      "99.99% uptime",
    ],
  },
  {
    company: "Jugnoo",
    period: "Jun 2017 - Aug 2017",
    summary: "Senior Software Engineer focused on backend optimization and operational efficiency.",
    roles: [{ title: "Senior Software Engineer", period: "Jun 2017 - Aug 2017" }],
    highlights: ["Reduced invoicing processing time by 66%", "Backend optimization", "Operational efficiency improvements"],
  },
  {
    company: "Nearbuy",
    period: "Nov 2016 - Jun 2017",
    summary: "Software Development Engineer contributing to modernization, PWA implementation, and performance optimization.",
    roles: [{ title: "Software Development Engineer", period: "Nov 2016 - Jun 2017" }],
    highlights: ["SPA migration", "Progressive Web App implementation", "Performance optimization"],
  },
  {
    company: "Algoworks",
    period: "Jul 2014 - Nov 2016",
    summary: "Software Developer building full-stack and hybrid mobile application foundations.",
    roles: [{ title: "Software Developer", period: "Jul 2014 - Nov 2016" }],
    highlights: ["Full Stack Development", "Hybrid Mobile Applications", "AngularJS and Node.js development"],
  },
];

const writingTopics = ["AI Engineering", "RAG", "LangChain", "Engineering Leadership", "System Design", "Software Architecture"];

const articles = [
  {
    title: "AI Engineering Notes",
    description: "Practical thinking on applying AI to engineering workflows and product development.",
  },
  {
    title: "RAG & LangChain Experiments",
    description: "Explorations around retrieval augmented generation, context, and developer productivity.",
  },
  {
    title: "Architecture & Leadership",
    description: "Writing on system design, technical ownership, and engineering decision-making.",
  },
];

const explorations = ["RAG Playground", "Prompt Engineering", "LangChain Fundamentals", "Agentic Workflows", "AI-Assisted Development"];

const contactLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/gopal-jee-purwar-0719218a", icon: Network },
  { label: "Medium", href: "https://medium.com/@gopaljee1992", icon: BookOpen },
  { label: "GitHub", href: "https://github.com/Gopaljeepurwar", icon: Code2 },
  { label: "Email", href: "mailto:gopaljee1992@gmail.com", icon: Mail },
  { label: "Mobile", href: "tel:+919717950901", icon: Phone },
];

function SectionIntro({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
      <Badge>{eyebrow}</Badge>
      <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#111827] sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-[#6B7280] sm:text-lg">{description}</p>
    </div>
  );
}

function IconBox({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-[#2563EB]">
      <Icon aria-hidden="true" className="h-5 w-5" />
    </div>
  );
}

function slugFor(item: string) {
  return item.toLowerCase().replaceAll(" ", "-");
}

export default function Home() {
  return (
    <main className="bg-white text-[#111827]">
      <header className="sticky top-0 z-50 border-b border-[#E5E7EB]/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Gopal Jee Purwar home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111827] text-sm font-semibold text-white">
              GP
            </span>
            <span className="hidden text-sm font-semibold text-[#111827] sm:inline">Gopal Jee Purwar</span>
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-5 text-sm text-[#6B7280] lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${slugFor(item)}`} className="transition hover:text-[#111827]">
                {item}
              </a>
            ))}
          </nav>
          <Button href="#contact" size="sm">
            Contact
          </Button>
        </div>
      </header>

      <section id="home" className="relative mx-auto grid w-full max-w-7xl gap-10 px-6 pb-16 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-24 lg:pt-24">
        <div>
          <Badge>React • Next.js • Node.js • System Design • AI-Driven Engineering</Badge>
          <h1 className="text-balance mt-6 text-5xl font-semibold tracking-[-0.055em] text-[#111827] sm:text-6xl lg:text-7xl">
            Senior Technical Lead & Full Stack Engineering Leader
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6B7280]">
            Building scalable platforms, leading engineering teams, and driving AI-powered engineering transformation.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#6B7280]">
            Currently leading engineering initiatives at Paytm Payments Bank, focusing on platform modernization,
            architecture, reliability, and AI-driven engineering transformation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/Gopal%20Jee%20Purwar%20-%20Full%20Stack%20Lead.pdf" download="Gopal Jee Purwar - Full Stack Lead.pdf" size="lg">
              Download Resume
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
            <Button href="https://linkedin.com/in/gopal-jee-purwar-0719218a" target="_blank" rel="noreferrer" variant="secondary" size="lg">
              LinkedIn
            </Button>
            <Button href="#contact" variant="ghost" size="lg">
              Contact
            </Button>
          </div>
          <div className="mt-8 flex items-center gap-2 text-sm text-[#6B7280]">
            <MapPin aria-hidden="true" className="h-4 w-4 text-[#2563EB]" />
            Noida, India
          </div>
        </div>

        <Card className="self-start p-6">
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
            <p className="text-sm font-medium text-[#2563EB]">Professional Snapshot</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#111827]">Gopal Jee Purwar</h2>
            <p className="mt-2 text-sm leading-6 text-[#6B7280]">
              Senior Technical Lead and Full Stack Engineering Leader with measurable impact across teams,
              platforms, architecture, reliability, and AI readiness.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {heroMetrics.map((metric) => (
              <div key={metric} className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
                <p className="text-sm font-semibold text-[#111827]">{metric}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <MotionSection id="impact" className="bg-[#F8FAFC]">
        <SectionIntro
          eyebrow="Engineering Impact"
          title="Business impact, visible in under two minutes."
          description="Selected outcomes across scale, reliability, performance, engineering productivity, mentoring, and AI-enabled transformation."
          centered
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impactMetrics.map(({ metric, label, detail, icon }) => (
            <Card key={label} className="group h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]">
              <div className="flex items-center justify-between">
                <IconBox icon={icon} />
                <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-[#9CA3AF] transition group-hover:text-[#2563EB]" />
              </div>
              <p className="mt-6 text-4xl font-semibold tracking-tight text-[#111827]">{metric}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#2563EB]">{label}</p>
              <p className="mt-4 text-sm leading-6 text-[#6B7280]">{detail}</p>
            </Card>
          ))}
        </div>
      </MotionSection>

      <MotionSection id="leadership">
        <SectionIntro
          eyebrow="Leadership"
          title="Leadership pillars."
          description="Concise strengths that matter for senior technical leadership roles: people, systems, delivery, and transformation."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {leadershipPillars.map(({ title, description, icon }) => (
            <Card key={title} className="p-5">
              <IconBox icon={icon} />
              <h3 className="mt-5 text-lg font-semibold text-[#111827]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#6B7280]">{description}</p>
            </Card>
          ))}
        </div>
      </MotionSection>

      <MotionSection id="architecture" className="bg-[#F8FAFC]">
        <SectionIntro
          eyebrow="Architecture"
          title="Full stack architecture expertise."
          description="Presented as engineering domains, not a skills checklist, to show breadth across frontend, backend, data, architecture, and platform engineering."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {architectureDomains.map(({ title, description, items, icon }) => (
            <Card key={title} className="h-full p-6">
              <IconBox icon={icon} />
              <CardTitle className="mt-5">{title}</CardTitle>
              <CardDescription className="mt-2">{description}</CardDescription>
              <div className="mt-6 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1 text-sm text-[#6B7280]">
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </MotionSection>

      <MotionSection id="experience">
        <SectionIntro
          eyebrow="Experience"
          title="Career progression and ownership growth."
          description="A timeline from hands-on software development to technical leadership across mission-critical platforms."
        />
        <div className="mt-12 space-y-6">
          {experience.map((item, index) => (
            <Card key={item.company} className="relative overflow-hidden p-6">
              <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#2563EB]">
                      <Building2 aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B7280]">Step {index + 1}</p>
                      <h3 className="mt-1 text-xl font-semibold text-[#111827]">{item.company}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-medium text-[#2563EB]">{item.period}</p>
                </div>
                <div>
                  <p className="max-w-3xl text-base leading-7 text-[#6B7280]">{item.summary}</p>
                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    {item.roles.map((role) => (
                      <div key={`${item.company}-${role.title}`} className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4">
                        <p className="font-semibold text-[#111827]">{role.title}</p>
                        <p className="mt-1 text-sm text-[#6B7280]">{role.period}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => (
                      <span key={highlight} className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-sm text-[#6B7280]">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </MotionSection>

      <MotionSection id="writing" className="bg-[#F8FAFC]">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionIntro
            eyebrow="Writing"
            title="Writing & thought leadership."
            description="Medium writing is highlighted as a signal of communication, technical depth, and modern engineering thinking."
          />
          <div className="grid gap-4">
            {articles.map((article) => (
              <Card key={article.title} className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#111827]">{article.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#6B7280]">{article.description}</p>
                  </div>
                  <BookOpen aria-hidden="true" className="h-5 w-5 flex-none text-[#2563EB]" />
                </div>
              </Card>
            ))}
            <div className="flex flex-wrap gap-2">
              {writingTopics.map((topic) => (
                <span key={topic} className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-sm text-[#6B7280]">
                  {topic}
                </span>
              ))}
            </div>
            <Button className="w-fit" href="https://medium.com/@gopaljee1992" target="_blank" rel="noreferrer">
              Visit Medium
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </MotionSection>

      <MotionSection id="explorations">
        <div className="rounded-3xl border border-[#E5E7EB] bg-[#111827] p-8 text-white sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <Badge className="border-white/10 bg-white/10 text-white/70">Explorations</Badge>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">Current explorations and experiments.</h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/70">
                Ongoing learning and innovation in AI-assisted engineering. This is intentionally a supporting section, not a project showcase.
              </p>
              <Button className="mt-7" href="https://rag-payground.vercel.app/rag" target="_blank" rel="noreferrer" variant="secondary">
                RAG Playground
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {explorations.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-medium text-white">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection id="contact" className="pb-24">
        <Card className="p-8 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <div>
              <Badge>Contact</Badge>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#111827] sm:text-4xl">
                Open to senior engineering leadership conversations.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#6B7280]">
                Open to discussing Engineering Leadership, Full Stack Architecture, Platform Engineering,
                and AI-Driven Engineering opportunities.
              </p>
            </div>
            <div className="grid gap-3">
              {contactLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") || href.startsWith("tel:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") || href.startsWith("tel:") ? undefined : "noreferrer"}
                  className="group flex items-center justify-between rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 transition hover:border-[#2563EB] hover:bg-white"
                >
                  <span className="flex items-center gap-3 font-medium text-[#111827]">
                    <Icon aria-hidden="true" className="h-5 w-5 text-[#2563EB]" />
                    {label}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#9CA3AF] transition group-hover:text-[#2563EB]" />
                </a>
              ))}
            </div>
          </div>
        </Card>
      </MotionSection>

      <footer className="border-t border-[#E5E7EB] px-6 py-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 text-sm text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} Gopal Jee Purwar. Personal brand website.</p>
          <p>Senior Technical Lead & Full Stack Engineering Leader</p>
        </div>
      </footer>
    </main>
  );
}
