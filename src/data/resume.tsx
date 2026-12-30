import React from "react";
import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";

export const DATA = {
  name: "Piyush Singh",
  initials: "PS",
  url: "https://piyush-singh.vercel.app",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/san+francisco",
  role: "Forward Deployed AI Engineer",
  headline:
    "I build LLM agents and put them into production inside other companies' systems.",
  description:
    "Forward deployed AI engineer. I build LLM agents, ship them into customers' production environments, and build the evaluation that proves they work.",
  summary:
    "Right now that is at Motive Partners, where I work with the AI engineering team on agents that run the month-end financial close for private equity portfolio companies. Most of my time goes to the part that decides whether an agent gets trusted: testing every change with real inference against live ERP data, and proving the data underneath it is right.",
  adaptability:
    "Each engagement has been a new domain, a new stack and a new customer team: finance, healthcare and retail in 17 months, across voice, vision and text. I started as a backend engineer, published computer vision research, and still treat agents as a systems problem first.",
  avatarUrl: "",
  shipped: [
    {
      system: "Month-end close agents",
      where: "Motive Partners, private equity",
      since: "2026",
      result: "900K+ rows verified per run, 20+ data defects caught before production",
    },
    {
      system: "Voice agent platform",
      where: "Top-100 US health system",
      since: "2025",
      result: "7 agents in 5 languages, call handling time down 60%",
    },
    {
      system: "Product proof QC",
      where: "National merchandise company",
      since: "2025",
      result: "52 inspection rules checked, about 70% of manual QC automated",
    },
    {
      system: "Reservation data pipelines",
      where: "Marriott International",
      since: "2024",
      result: "8,000+ properties served, batch runtime down 40%",
    },
  ],
  timeline: [
    {
      dates: "Aug 2025 to now",
      title: "Forward Deployed AI Engineer",
      company: "Webby Central (Proactive.AI)",
      href: "https://webbycentralllc.com",
      engagements: [
        {
          name: "Deployed with Motive Partners",
          dates: "since Jul 2026",
          points: [
            "Ship production LLM agents with the AI engineering team on AWS Bedrock that run the month-end financial close end to end: transaction analysis, accrual detection, reconciliation.",
            "Test agents continuously against live ERP data through real-inference evaluation pipelines, so every change is proven on production data before release.",
            "Own the verification layer: automated raw-versus-gold equivalence proofs over 900K+ rows per run, and SQL regression tooling that cut per-change verification from minutes to under 30 seconds.",
            "Lead migration of 100+ production queries onto a governed, multi-tenant Snowflake data model, so one agent codebase serves multiple ERPs.",
          ],
        },
        {
          name: "Healthcare and retail clients",
          dates: "Aug 2025 to Jul 2026",
          points: [
            "Architected a HIPAA-compliant voice platform for a top-100 US health system: 7 production agents in 5 languages calling 22 LLM tools over 50+ REST endpoints, grounded in verified medical policy via RAG.",
            "Delivered a vision-language QC platform that validates 52 inspection rules per product proof and writes results back to order management. Fine-tuned open-weight models with LoRA where off-the-shelf models plateaued.",
            "Built a multi-provider LLM abstraction layer with Model Context Protocol integration, reused across engagements.",
          ],
        },
      ],
    },
    {
      dates: "May 2024 to Aug 2025",
      title: "Software Engineer",
      company: "Marriott International",
      href: "https://marriott.com",
      engagements: [
        {
          name: "",
          dates: "",
          points: [
            "Built serverless ETL on AWS Lambda and Spring Boot microservices that ingested multi-GB reservation data for analytics across 8,000+ properties.",
            "Cut batch runtime 40% with asynchronous task design and caching, and held 99.9% uptime for analytics tooling.",
          ],
        },
      ],
    },
    {
      dates: "May 2021 to Jul 2022",
      title: "Software Engineer",
      company: "Flipkart",
      href: "https://flipkart.com",
      engagements: [
        {
          name: "",
          dates: "",
          points: [
            "Built Java backend services handling 100K+ daily requests, including an aggregator across 15+ microservices and a rewards engine with a 30% conversion rate.",
          ],
        },
      ],
    },
  ],
  research: [
    {
      title: "UStyle: Depth-Guided Transformer for Underwater Image Enhancement",
      venue: "arXiv, 2025",
      href: "https://arxiv.org/abs/2503.11893",
      note: "Built at the University of Florida RoboPI Lab. Uses estimated depth maps as structural priors for color correction and visibility restoration.",
      codeHref: "https://github.com/uf-robopi/UStyle",
    },
    {
      title: "Deep Learning Based Emotion Detection in an Online Class",
      venue: "IEEE, 2022",
      href: "https://ieeexplore.ieee.org/document/9752940",
      note: "",
      codeHref: "",
    },
  ],
  stack: [
    {
      group: "Agents and LLMs",
      items:
        "Tool calling, multi-agent orchestration, MCP, RAG, agent evaluation, LangGraph, LangChain, AWS Bedrock, LoRA fine-tuning, PyTorch",
    },
    { group: "Languages", items: "Python, Java, SQL, Go, TypeScript" },
    {
      group: "Data and infrastructure",
      items:
        "AWS Lambda, Snowflake, dbt, Docker, Kubernetes, CI/CD, Spring Boot, REST APIs",
    },
  ],
  skills: [
    { name: "Python", icon: Python },
    { name: "Java", icon: Java },
    { name: "TypeScript", icon: Typescript },
    { name: "Go", icon: Golang },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Node.js", icon: Nodejs },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "piyushsingh2104@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/psluke2104",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/piyush20002104",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:piyushsingh2104@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "Webby Central (Proactive.AI)",
      href: "https://webbycentralllc.com",
      badges: [],
      location: "San Francisco Bay Area",
      title: "Forward Deployed AI Engineer",
      logoUrl: "",
      start: "Aug 2025",
      end: "Present",
      description:
        "Forward deployed with Motive Partners on LLM agents for the month-end financial close; earlier shipped a HIPAA-compliant voice platform and a vision-language QC platform.",
    },
    {
      company: "Marriott International",
      badges: [],
      href: "https://marriott.com",
      location: "Remote, USA",
      title: "Software Engineer",
      logoUrl: "",
      start: "May 2024",
      end: "Aug 2025",
      description:
        "Serverless ETL on AWS Lambda and Spring Boot microservices for reservation analytics across 8,000+ properties.",
    },
    {
      company: "Flipkart",
      href: "https://flipkart.com",
      badges: [],
      location: "India",
      title: "Software Engineer",
      logoUrl: "",
      start: "May 2021",
      end: "Jul 2022",
      description:
        "Java backend services handling 100K+ daily requests, an aggregator across 15+ microservices, and a rewards engine.",
    },
  ],
  education: [
    {
      school: "University of Florida",
      href: "https://ufl.edu",
      degree: "MS, Computer Science",
      logoUrl: "",
      start: "2022",
      end: "2024",
    },
    {
      school: "Maharaja Surajmal Institute of Technology, GGSIPU",
      href: "https://msit.in",
      degree: "BTech, Computer Science",
      logoUrl: "",
      start: "2018",
      end: "2022",
    },
  ],
  projects: [] as readonly {
    title: string;
    href: string;
    dates: string;
    active: boolean;
    description: string;
    technologies: readonly string[];
    links: readonly { type: string; href: string; icon: React.ReactElement }[];
    image: string;
    video: string;
  }[],
  hackathons: [] as readonly {
    title: string;
    dates: string;
    location: string;
    description: string;
    image?: string;
    mlh?: string;
    win?: string;
    icon?: string;
    links: readonly { title: string; icon: React.ReactElement; href: string }[];
  }[],
} as const;
