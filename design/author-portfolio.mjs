#!/usr/bin/env node
/**
 * Author the portfolio design in Open Pencil and write design/portfolio.fig.
 * Requires @open-pencil/cli on PATH or OPENPENCIL_CLI.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cli = process.env.OPENPENCIL_CLI || "openpencil";
const work = mkdtempSync(join(tmpdir(), "portfolio-op-"));

const data = {
  name: "Praneeth Ravuri",
  role: "AI Engineer · Chicago, USA",
  headline: "Building agents that help security teams investigate threats.",
  summary: "Fight AI with AI.",
  email: "ravpraneeth@gmail.com",
  socials: ["GitHub", "LinkedIn", "X"],
  work: [
    {
      company: "Tuskira",
      wide: true,
      title: "AI Engineer",
      dates: "Dec 2025 – Present · Chicago, IL, USA",
      description:
        "Building, maintaining, and optimizing SOC agents and the harness around them, working with multiple MCP tools and servers. Also building memory for security investigation agents, storing past investigations and analyst feedback in FalkorDB.",
      technologies: ["Python", "Go", "FalkorDB", "AWS", "Kubernetes", "Postgres"],
    },
    {
      company: "Lumen",
      wide: true,
      title: "Software Engineer",
      dates: "Oct 2024 – Nov 2025 · Richardson, TX, USA",
      description:
        "Turned millions of IPFIX flow records per minute into data network engineers could use: a Go decoder, Kafka between ingestion and processing, and a retry path for records that failed to decode.",
      technologies: ["Go", "Kafka", "BigQuery", "MongoDB", "GCP"],
    },
    {
      company: "ADP",
      wide: true,
      title: "Full Stack Engineer Intern",
      dates: "Jan 2022 – Jun 2022 · Hyderabad, IN",
      description:
        "Rebuilt an internal employee page in React with a Node.js and Redis backend, making an everyday page easier to use and maintain.",
      technologies: ["React", "Node.js", "Redis", "JavaScript"],
    },
  ],
  projects: [
    {
      name: "Agent Tools",
      tags: "CLI · Agent tooling",
      description:
        "A command-line toolkit for tasks like formatting JSON and compressing images, with structured output for scripts and AI agents.",
      techStack: ["Go"],
    },
    {
      name: "Tether",
      tags: "Agent coordination · CLI",
      description:
        "A shared inbox for coding agents in separate terminals: send questions, wait for replies, leave handoffs, and claim files, backed by a Go daemon and SQLite.",
      techStack: ["Go", "SQLite", "Unix Sockets"],
    },
    {
      name: "Gary",
      tags: "Resume tailoring · Agent workflows",
      description:
        "Turns a master resume and a job description into a tailored Word document through three agent passes: analyze the role, draft the resume, and check it against the source.",
      techStack: ["Python", "CrewAI", "Pydantic", "docxtpl", "Google Sheets API"],
    },
    {
      name: "Pitstop",
      tags: "MCP · Formula 1",
      description:
        "Brings Formula 1 data into AI chat through MCP: results, standings, schedules, telemetry, and news, plus lap-pace comparisons and stint analysis.",
      techStack: ["Python", "FastMCP", "FastF1", "HTTPX", "SQLite"],
    },
    {
      name: "Traffic Congestion Reduction",
      tags: "Reinforcement Learning",
      description:
        "A university project using a SARSA reinforcement-learning agent to control a four-way intersection's traffic lights.",
      techStack: ["Python", "NumPy", "Pygame", "Matplotlib"],
    },
    {
      name: "Notstuck",
      tags: "Document Q&A · RAG",
      description:
        "Upload a PDF, Word document, or text file, then ask questions about it: it chunks and embeds the document, retrieves passages from Pinecone, and shows answers with sources.",
      techStack: ["Next.js", "TypeScript", "FastAPI", "Pinecone", "CrewAI", "OpenAI Embeddings"],
    },
  ],
  education: [
    {
      degree: "Master’s in Computer Science",
      school: "George Mason University",
      location: "Fairfax, VA, USA",
    },
    {
      degree: "Bachelor’s in Computer Science",
      school: "Gokaraju Rangaraju Institute of Engineering and Technology",
      shortSchool: "GRIET",
      location: "Hyderabad, IN",
    },
  ],
  skills: [
    "Python",
    "Go",
    "TypeScript",
    "React",
    "AWS",
    "GCP",
    "Kubernetes",
    "Docker",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "FalkorDB",
    "BigQuery",
    "ClickHouse",
    "Agentic AI",
    "LLMs",
    "MCP",
  ],
};

const jsx = `
const lightTheme = defineVars(
  "Theme",
  {
    accent: "#2F6BFF",
    background: "#FDFDFC",
    foreground: "#1A1714",
    muted: "#6F6E68",
    secondary: "#595853",
    line: "#E5E5E3",
    logo: "#FFFFFF",
  },
  { mode: "Light" }
);

const darkTheme = defineVars(
  "Theme Dark",
  {
    accent: "#2F6BFF",
    background: "#161513",
    foreground: "#F3EFE6",
    muted: "#9A958B",
    secondary: "#C8C3B8",
    line: "#2F2D29",
    logo: "#FFFFFF",
  },
  { mode: "Dark" }
);

const data = ${JSON.stringify(data, null, 2)};

function SectionHeading(theme, label) {
  return (
    <Text font="Inter" size={16} weight="medium" color={theme.muted}>{label}</Text>
  );
}

function Tags(theme, items) {
  return (
    <Text font="Inter" size={13} color={theme.muted}>{items.join(" · ")}</Text>
  );
}

function Screen({ name, theme, width, padX, padTop, blob, stackDates, shortSchool }) {
  return (
    <Component name={name} flex="col" w={width} items="center" bg={theme.background}>
      <Frame name="column" flex="col" w="fill" maxW={600} px={padX} pt={padTop} pb={80} gap={56}>
        <Frame name="hero" flex="col" w="fill" gap={20}>
          <Frame name="hero-top" flex="row" w="fill" justify="between" items="start" gap={16}>
            <Frame name="identity" flex="row" gap={12} items="center" grow={1}>
              <Frame name="blobatar" w={blob} h={blob} bg={theme.accent} rounded={999} />
              <Frame name="identity-copy" flex="col" gap={2}>
                <Text font="Inter" size={18} weight={600} color={theme.foreground} letterSpacing={-0.27}>{data.name}</Text>
                <Text font="Inter" size={15} color={theme.muted}>{data.role}</Text>
              </Frame>
            </Frame>
            <Frame name="hero-actions" flex="row" gap={12} items="center">
              {data.socials.map((item) => (
                <Text font="Inter" size={13} color={theme.muted}>{item}</Text>
              ))}
              <Frame name="theme-switch" w={28} h={28} rounded={8} stroke={theme.line} />
            </Frame>
          </Frame>
          <Text font="Inter" size={16} weight="medium" color={theme.foreground} w="fill" textAutoResize="height" lineHeight="160%">{data.headline}</Text>
          <Text font="Inter" size={16} color={theme.secondary} w="fill" textAutoResize="height" lineHeight="160%">{data.summary}</Text>
          <Text font="Inter" size={15} color={theme.muted}>Get in touch</Text>
        </Frame>

        <Frame name="experience" flex="col" w="fill" gap={10}>
          {SectionHeading(theme, "Experience")}
          {data.work.map((job, index) => (
            <Frame name="job" flex="row" w="fill" gap={12} pt={index === 0 ? 8 : 10} pb={10}>
              <Frame name="logo" w={job.wide ? 88 : 40} h={40} rounded={10} bg={theme.logo} stroke={theme.line} />
              <Frame name="job-copy" flex="col" grow={1} gap={4}>
              <Frame name="meta" flex={stackDates ? "col" : "row"} w="fill" justify="between" items={stackDates ? "start" : "baseline"} gap={8}>
                <Frame name="title-line" flex="row" gap={6} wrap rowGap={4} items="baseline">
                  <Text font="Inter" size={16} weight={500} color={theme.foreground}>{job.company}</Text>
                  <Text font="Inter" size={16} color={theme.muted}>, {job.title}</Text>
                </Frame>
                <Text font="Inter" size={14} color={theme.muted}>{job.dates}</Text>
              </Frame>
              <Text font="Inter" size={15} color={theme.secondary} w="fill" textAutoResize="height" lineHeight="155%">{job.description}</Text>
              <Text font="Inter" size={13} color={theme.muted}>{job.technologies.join(" · ")}</Text>
              </Frame>
            </Frame>
          ))}
        </Frame>

        <Frame name="projects" flex="col" w="fill" gap={10}>
          {SectionHeading(theme, "Projects")}
          {data.projects.map((project) => (
            <Frame name="project" flex="col" w="fill" gap={4} py={10}>
              <Frame name="title-line" flex="row" gap={6} wrap rowGap={4} items="baseline">
                <Text font="Inter" size={16} weight={500} color={theme.foreground}>{project.name}</Text>
                <Text font="Inter" size={16} color={theme.muted}>, {project.tags}</Text>
              </Frame>
              <Text font="Inter" size={15} color={theme.secondary} w="fill" textAutoResize="height" lineHeight="155%">{project.description}</Text>
            </Frame>
          ))}
        </Frame>

        <Frame name="education" flex="col" w="fill" gap={10}>
          {SectionHeading(theme, "Education")}
          {data.education.map((edu) => (
            <Frame name="school" flex="row" w="fill" gap={12} py={10}>
              <Frame name="logo" w={88} h={40} rounded={10} bg={theme.logo} stroke={theme.line} />
              <Frame name="school-copy" flex="col" gap={2}>
                <Text font="Inter" size={16} weight={500} color={theme.foreground}>{edu.degree}</Text>
                <Text font="Inter" size={15} color={theme.secondary}>{shortSchool && edu.shortSchool ? edu.shortSchool : edu.school}</Text>
                <Text font="Inter" size={13} color={theme.muted}>{edu.location}</Text>
              </Frame>
            </Frame>
          ))}
        </Frame>

        <Frame name="skills" flex="col" w="fill" gap={12}>
          {SectionHeading(theme, "Skills")}
          {Tags(theme, data.skills)}
        </Frame>

        <Frame name="footer" flex="col" w="fill" gap={8} pt={8}>
          <Text font="Inter" size={15} color={theme.secondary}>Have something in mind? Get in touch.</Text>
          <Text font="Inter" size={14} color={theme.muted}>{data.email}</Text>
          <Text font="Inter" size={13} color={theme.muted}>© 2026 Praneeth Ravuri</Text>
        </Frame>
      </Frame>
    </Component>
  );
}

return (
  <Frame name="Portfolio board" flex="col" gap={80} p={48} items="start" bg="#E8E6E1">
    <Frame name="Light frames" flex="row" gap={80} items="start">
      {Screen({ name: "Portfolio Desktop Light", theme: lightTheme, width: 1280, padX: 24, padTop: 96, blob: 48, stackDates: false, shortSchool: false })}
      {Screen({ name: "Portfolio Mobile Light", theme: lightTheme, width: 390, padX: 24, padTop: 64, blob: 48, stackDates: true, shortSchool: true })}
    </Frame>
    <Frame name="Dark frames" flex="row" gap={80} items="start">
      {Screen({ name: "Portfolio Desktop Dark", theme: darkTheme, width: 1280, padX: 24, padTop: 96, blob: 48, stackDates: false, shortSchool: false })}
      {Screen({ name: "Portfolio Mobile Dark", theme: darkTheme, width: 390, padX: 24, padTop: 64, blob: 48, stackDates: true, shortSchool: true })}
    </Frame>
  </Frame>
);
`;

writeFileSync(join(root, "design/portfolio.jsx"), jsx.trim() + "\n");
execFileSync("pnpm", ["exec", "prettier", "--write", "design/portfolio.jsx"], {
  cwd: root,
  stdio: "inherit",
});

const seedHtml = join(work, "seed.html");
const seedFig = join(work, "seed.fig");
const renderedFig = join(work, "rendered.fig");
writeFileSync(
  seedHtml,
  '<!DOCTYPE html><html><body style="background:#fdfdfc;color:#1a1714;font-family:Inter">seed</body></html>\n'
);

function run(args) {
  execFileSync(cli, args, { stdio: "inherit" });
}

run(["import", seedHtml, "-o", seedFig]);
writeFileSync(join(work, "render.json"), JSON.stringify({ jsx }));
run([
  "tool",
  "call",
  "render",
  seedFig,
  "--args-file",
  join(work, "render.json"),
  "-o",
  renderedFig,
]);

const cleaned = join(root, "design/portfolio.fig");
run([
  "eval",
  renderedFig,
  "-c",
  'const page = figma.currentPage; page.name = "Portfolio"; for (const node of [...page.children]) { if (node.name !== "Portfolio board") node.remove(); }',
  "-o",
  cleaned,
]);

console.log("Wrote", cleaned);
console.log(
  readFileSync(join(root, "design/portfolio.jsx"), "utf8").split("\n").length,
  "JSX lines"
);
