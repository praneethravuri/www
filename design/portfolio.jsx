const theme = defineVars(
  "Theme",
  {
    accent: "#2F6BFF",
    background: "#1E1E1C",
    foreground: "#D8CBB3",
    line: "#3F3D37",
  },
  { mode: "Default" }
);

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
      title: "AI Engineer",
      dates: "Dec 2025 – Present · Chicago, IL, USA",
      description:
        "Building, maintaining, and optimizing SOC agents and the harness around them, working with multiple MCP tools and servers. Also building memory for security investigation agents, storing past investigations and analyst feedback in FalkorDB.",
      technologies: ["Python", "Go", "FalkorDB", "AWS", "Kubernetes", "Postgres"],
    },
    {
      company: "Lumen",
      title: "Software Engineer",
      dates: "Oct 2024 – Nov 2025 · Richardson, TX, USA",
      description:
        "Turned millions of IPFIX flow records per minute into data network engineers could use: a Go decoder, Kafka between ingestion and processing, and a retry path for records that failed to decode.",
      technologies: ["Go", "Kafka", "BigQuery", "MongoDB", "GCP"],
    },
    {
      company: "ADP",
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

function Badge(label) {
  return (
    <Frame name="badge" flex="row" items="center" py={2} px={8} stroke={theme.line} rounded={999}>
      <Text font="Inter" size={12} weight="medium" color={theme.foreground}>
        {label}
      </Text>
    </Frame>
  );
}

function SectionHeading(label) {
  return (
    <Frame name="heading" flex="row" w="fill" gap={14} items="center">
      <Text
        font="Inter"
        size={13}
        weight="medium"
        color={theme.foreground}
        letterSpacing={2.34}
        textCase="upper"
      >
        {label}
      </Text>
      <Frame name="rule" grow={1} h={1} bg={theme.line} />
    </Frame>
  );
}

function Tags(items) {
  return (
    <Frame name="tags" flex="row" w="fill" gap={6} wrap rowGap={6}>
      {items.map((item) => Badge(item))}
    </Frame>
  );
}

function Screen({
  name,
  width,
  padX,
  padTop,
  blob,
  headlineSize,
  headlineLeading,
  headlineMinH,
  stackDates,
  shortSchool,
}) {
  return (
    <Component name={name} flex="col" w={width} items="center" bg={theme.background}>
      <Frame name="column" flex="col" w="fill" maxW={768} px={padX} pt={padTop} pb={96} gap={80}>
        <Frame name="hero" flex="col" w="fill" gap={20}>
          <Frame name="hero-top" flex="row" w="fill" justify="between" items="start" gap={24}>
            <Frame name="identity" flex="col" gap={4} grow={1}>
              <Text
                font="Inter"
                size={24}
                weight="medium"
                color={theme.foreground}
                letterSpacing={-0.6}
              >
                {data.name}
              </Text>
              <Text font="Inter" size={14} color={theme.foreground}>
                {data.role}
              </Text>
            </Frame>
            <Frame name="blobatar" w={blob} h={blob} bg={theme.accent} rounded={999} />
          </Frame>
          <Text
            font="Inter"
            size={headlineSize}
            weight="medium"
            color={theme.foreground}
            w="fill"
            minH={headlineMinH}
            textAutoResize="height"
            lineHeight={headlineLeading}
            letterSpacing={-0.75}
          >
            {data.headline}
          </Text>
          <Text font="Inter" size={16} color={theme.foreground} w="fill" textAutoResize="height">
            {data.summary}
          </Text>
          <Frame name="actions" flex="row" w="fill" gap={20} wrap rowGap={12} items="center">
            <Frame
              name="button"
              flex="row"
              justify="center"
              items="center"
              py={8}
              px={16}
              bg={theme.accent}
              rounded={6}
              minH={44}
            >
              <Text font="Inter" size={14} weight="medium" color={theme.foreground}>
                Get in touch
              </Text>
            </Frame>
            {data.socials.map((item) => (
              <Frame name="text-link" flex="row" items="center" minH={44}>
                <Text font="Inter" size={14} color={theme.foreground}>
                  {item}
                </Text>
              </Frame>
            ))}
          </Frame>
        </Frame>

        <Frame name="experience" flex="col" w="fill" gap={10}>
          {SectionHeading("Experience")}
          {data.work.map((job, index) => (
            <Frame name="job" flex="col" w="fill" gap={14} pt={index === 0 ? 20 : 30} pb={30}>
              <Frame
                name="meta"
                flex={stackDates ? "col" : "row"}
                w="fill"
                justify="between"
                items={stackDates ? "start" : "baseline"}
                gap={8}
              >
                <Frame name="title-line" flex="row" gap={10} wrap rowGap={4} items="baseline">
                  <Text
                    font="Inter"
                    size={18}
                    weight={600}
                    color={theme.foreground}
                    letterSpacing={-0.36}
                  >
                    {job.company}
                  </Text>
                  <Text font="Inter" size={15} weight="medium" color={theme.foreground}>
                    {job.title}
                  </Text>
                </Frame>
                <Text font="Inter" size={13} color={theme.foreground}>
                  {job.dates}
                </Text>
              </Frame>
              <Text
                font="Inter"
                size={16}
                color={theme.foreground}
                w="fill"
                textAutoResize="height"
                lineHeight="150%"
              >
                {job.description}
              </Text>
              {Tags(job.technologies)}
            </Frame>
          ))}
        </Frame>

        <Frame name="projects" flex="col" w="fill" gap={10}>
          {SectionHeading("Projects")}
          {data.projects.map((project, index) => (
            <Frame name="project" flex="col" w="fill" gap={14} pt={index === 0 ? 20 : 30} pb={30}>
              <Frame name="title-line" flex="row" gap={10} wrap rowGap={4} items="baseline">
                <Text
                  font="Inter"
                  size={18}
                  weight={600}
                  color={theme.foreground}
                  letterSpacing={-0.36}
                >
                  {project.name}
                </Text>
                <Text font="Inter" size={15} weight="medium" color={theme.foreground}>
                  {project.tags}
                </Text>
              </Frame>
              <Text
                font="Inter"
                size={16}
                color={theme.foreground}
                w="fill"
                textAutoResize="height"
                lineHeight="150%"
              >
                {project.description}
              </Text>
              {Tags(project.techStack)}
            </Frame>
          ))}
        </Frame>

        <Frame name="education" flex="col" w="fill" gap={10}>
          {SectionHeading("Education")}
          {data.education.map((edu) => (
            <Frame name="school" flex="col" w="fill" gap={2} py={20}>
              <Text font="Inter" size={18} weight={600} color={theme.foreground}>
                {edu.degree}
              </Text>
              <Text font="Inter" size={14} weight="medium" color={theme.foreground}>
                {shortSchool && edu.shortSchool ? edu.shortSchool : edu.school}
              </Text>
              <Text font="Inter" size={14} color={theme.foreground}>
                {edu.location}
              </Text>
            </Frame>
          ))}
        </Frame>

        <Frame name="skills" flex="col" w="fill" gap={20}>
          {SectionHeading("Skills")}
          {Tags(data.skills)}
        </Frame>

        <Frame name="footer" flex="col" w="fill" gap={8} pt={8}>
          <Text font="Inter" size={18} weight="medium" color={theme.foreground}>
            Have something in mind? Get in touch.
          </Text>
          <Text font="Inter" size={14} color={theme.foreground}>
            {data.email}
          </Text>
          <Text font="Inter" size={12} color={theme.foreground}>
            © 2026 Praneeth Ravuri
          </Text>
        </Frame>
      </Frame>
    </Component>
  );
}

return (
  <Frame name="Portfolio board" flex="row" gap={80} p={48} items="start" bg={theme.background}>
    {Screen({
      name: "Portfolio Desktop",
      width: 1280,
      padX: 24,
      padTop: 96,
      blob: 76,
      headlineSize: 30,
      headlineLeading: "120%",
      headlineMinH: 72,
      stackDates: false,
      shortSchool: false,
    })}
    {Screen({
      name: "Portfolio Mobile",
      width: 390,
      padX: 20,
      padTop: 64,
      blob: 56,
      headlineSize: 24,
      headlineLeading: "138%",
      headlineMinH: 108,
      stackDates: true,
      shortSchool: true,
    })}
  </Frame>
);
