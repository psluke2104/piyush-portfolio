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
  url: "https://piyush-portfolio-j4ms.vercel.app",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/san+francisco",
  role: "Forward Deployed AI Engineer",
  headline: "Agentic systems in production.",
  intro:
    "I build LLM agents, deploy them inside customers' own environments, and build the evaluation that keeps them honest. Right now that is the month-end financial close at Motive Partners.",
  avatarRemote: "https://portfolio-ps-mu.vercel.app/avatar.jpg",
  stats: [
    { value: 900, suffix: "K+", label: "rows verified on every agent run" },
    { value: 100, suffix: "+", label: "production queries moved to a governed data model" },
    { value: 20, suffix: "+", label: "data defects caught before production" },
    { value: 30, suffix: "s", label: "to verify a change, down from minutes" },
  ],
  runs: [
    {
      id: "close",
      label: "Month-end close",
      command: "agent run month-end-close",
      hub: "close agent",
      idle: 0,
      graph: [
        ["close agent", "hub"],
        ["erp.query", "tool"],
        ["accruals.detect", "tool"],
        ["ledger.reconcile", "tool"],
        ["equivalence eval", "eval"],
        ["regression eval", "eval"],
        ["production", "pass"],
      ],
      lines: [
        ["plan", "analyze transactions, detect accruals, reconcile"],
        ["tool", "erp.query(transactions)"],
        ["tool", "accruals.detect()"],
        ["tool", "ledger.reconcile()"],
        ["eval", "raw vs gold equivalence over 900K+ rows"],
        ["eval", "SQL regression suite in under 30s"],
        ["pass", "20+ data defects caught before production"],
      ],
    },
    {
      id: "voice",
      label: "Voice agent",
      command: "agent run member-call --lang es",
      hub: "router",
      idle: 6,
      graph: [
        ["router", "hub"],
        ["eligibility.lookup", "tool"],
        ["policy RAG", "tool"],
        ["claims.status", "tool"],
        ["hallucination eval", "eval"],
        ["caller", "pass"],
      ],
      lines: [
        ["route", "intake to eligibility agent, 1 of 7"],
        ["tool", "eligibility.lookup(member)"],
        ["rag", "verified medical policy corpus"],
        ["tool", "claims.status(), 1 of 22 tools"],
        ["eval", "hallucination check on the answer"],
        ["pass", "call handling time down 60%"],
      ],
    },
    {
      id: "qc",
      label: "Proof QC",
      command: "agent run proof-qc",
      hub: "qc agent",
      idle: 0,
      graph: [
        ["vision model", "tool"],
        ["52 rules", "eval"],
        ["orders.write_result", "tool"],
        ["order system", "pass"],
      ],
      lines: [
        ["vision", "read the product proof"],
        ["rules", "validate 52 inspection rules"],
        ["tool", "orders.write_result()"],
        ["pass", "about 70% of manual QC automated"],
      ],
    },
  ],
  description:
    "Forward deployed AI engineer. I build LLM agents, ship them into customers' production environments, and build the evaluation that proves they work.",
  summary:
    "Right now that is at Motive Partners, where I work with the AI engineering team on agents that run the month-end financial close for private equity portfolio companies. Most of my time goes to the part that decides whether an agent gets trusted: testing every change with real inference against live ERP data, and proving the data underneath it is right.",
  adaptability:
    "Each engagement has been a new domain, a new stack and a new customer team: finance, healthcare and retail in 17 months, across voice, vision and text. I started as a backend engineer, published computer vision research, and still treat agents as a systems problem first.",
  avatarUrl: "",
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
            "Ship **production LLM agents** with the AI engineering team on AWS Bedrock that run the month-end financial close end to end: transaction analysis, accrual detection, reconciliation.",
            "Test agents continuously against live ERP data through **real-inference evaluation pipelines**, so every change is proven on production data before release.",
            "Own the verification layer: automated raw-versus-gold equivalence proofs over **900K+ rows per run**, and SQL regression tooling that cut per-change verification from minutes to **under 30 seconds**.",
            "Lead migration of **100+ production queries** onto a governed, multi-tenant Snowflake data model, so one agent codebase serves multiple ERPs.",
          ],
        },
        {
          name: "Healthcare and retail clients",
          dates: "Aug 2025 to Jul 2026",
          points: [
            "Architected a HIPAA-compliant voice platform for a top-100 US health system: **7 production agents** in 5 languages calling **22 LLM tools over 50+ REST endpoints**, grounded in verified medical policy via RAG.",
            "Delivered a vision-language QC platform that validates **52 inspection rules** per product proof and writes results back to order management. Fine-tuned open-weight models with LoRA where off-the-shelf models plateaued.",
            "Built a multi-provider LLM abstraction layer with **Model Context Protocol** integration, reused across engagements.",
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
            "Built serverless ETL on AWS Lambda and Spring Boot microservices that ingested multi-GB reservation data for analytics across **8,000+ properties**.",
            "Cut batch runtime **40%** with asynchronous task design and caching, and held 99.9% uptime for analytics tooling.",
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
            "Built Java backend services handling **100K+ daily requests**, including an aggregator across 15+ microservices and a rewards engine with a 30% conversion rate.",
          ],
        },
      ],
    },
  ],
  research: [
    {
      title:
        "UStyle: Waterbody Style Transfer of Underwater Scenes by Depth-Guided Feature Synthesis",
      venue: "IEEE",
      note: "Depth-guided style transfer for underwater images, built at the University of Florida RoboPI Lab and released with the UF7D benchmark dataset covering seven waterbody styles.",
      links: [
        { label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11359984/" },
        { label: "arXiv", href: "https://arxiv.org/abs/2503.11893" },
        { label: "Code and dataset", href: "https://github.com/uf-robopi/UStyle" },
        { label: "Project page", href: "https://robopi.ece.ufl.edu/ustyle.html" },
      ],
    },
    {
      title: "Deep Learning Based Emotion Detection in an Online Class",
      venue: "IEEE conference paper, 2022",
      note: "Facial emotion recognition for students in remote classrooms, to give instructors an engagement signal.",
      links: [
        { label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/9752940" },
      ],
    },
  ],
  stack: [
    {
      group: "Agents and LLMs",
      items: ["Tool calling", "Multi-agent orchestration", "MCP", "RAG", "Agent evaluation", "LangGraph", "LangChain", "AWS Bedrock", "LoRA fine-tuning", "PyTorch"],
    },
    { group: "Languages", items: ["Python", "Java", "SQL", "Go", "TypeScript"] },
    {
      group: "Data and infrastructure",
      items: ["AWS Lambda", "Snowflake", "dbt", "Docker", "Kubernetes", "CI/CD", "Spring Boot", "REST APIs"],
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
    email: "piyushsingh21042000@gmail.com",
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
        url: "mailto:piyushsingh21042000@gmail.com",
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
