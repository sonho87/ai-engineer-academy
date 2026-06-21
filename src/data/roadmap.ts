export interface Topic {
  id: string;
  name: string;
  desc: string;
  prereqs?: string[];
  nextUp?: string[];
  whyNext?: string;
}

export interface Phase {
  title: string;
  subtitle: string;
  topics: Topic[];
}

export const roadmap: Phase[] = [
  {
    title: 'Foundations & Tooling',
    subtitle: "Sharpen the basics you'll lean on",
    topics: [
      { id: 'f-python', name: 'Python for AI, refreshed', desc: 'Type hints, async/await, virtual envs', nextUp: ['f-git'], whyNext: 'Now that you can write clean Python, you need Git to save and share your work.' },
      { id: 'f-git', name: 'Git & GitHub that sells', desc: 'Clean repos, branches, READMEs recruiters read', prereqs: ['f-python'], nextUp: ['f-fastapi'], whyNext: 'You can code and save your work. Next: build an API so other programs can talk to your code.' },
      { id: 'f-fastapi', name: 'FastAPI basics', desc: 'Stand up a JSON API in minutes', prereqs: ['f-python', 'f-git'], nextUp: ['f-docker'], whyNext: 'You built an API. Now pack it in a container so it runs the same everywhere.' },
      { id: 'f-docker', name: 'Docker basics', desc: 'Containerise a Python app', prereqs: ['f-fastapi'], nextUp: ['f-env'], whyNext: 'Your app is containerised. Before connecting to AI services, learn to keep your keys safe.' },
      { id: 'f-env', name: 'Secrets & environments', desc: '.env files, safe API-key handling', prereqs: ['f-docker'], nextUp: ['l-claude'], whyNext: 'Foundations complete! You\'re ready to talk to your first AI model using an API key.' },
    ],
  },
  {
    title: 'LLM APIs & Prompting',
    subtitle: 'Talk to frontier models like a pro',
    topics: [
      { id: 'l-claude', name: 'Anthropic Claude API', desc: 'Messages API, system prompts, Opus vs Sonnet', prereqs: ['f-env'], nextUp: ['l-openai'], whyNext: 'You know Claude. Now learn OpenAI\'s API — same patterns, different provider. This makes you flexible.' },
      { id: 'l-openai', name: 'OpenAI GPT-4o API', desc: 'Chat completions & responses', prereqs: ['l-claude'], nextUp: ['l-gemini'], whyNext: 'Two providers down. Add Gemini & Mistral and you can pick the best model for any job.' },
      { id: 'l-gemini', name: 'Gemini & Mistral', desc: 'Work across multiple providers', prereqs: ['l-openai'], nextUp: ['l-prompt'], whyNext: 'You can call any model. Now learn to ask them the RIGHT questions — prompt engineering.' },
      { id: 'l-prompt', name: 'Prompt engineering', desc: 'Roles, few-shot, chain-of-thought, format', prereqs: ['l-gemini'], nextUp: ['l-struct'], whyNext: 'Great prompts, but you need machine-readable output. Learn structured outputs next.' },
      { id: 'l-struct', name: 'Structured outputs', desc: 'JSON mode & schemas you can trust', prereqs: ['l-prompt'], nextUp: ['l-tools'], whyNext: 'You get clean JSON back. Now let the model call YOUR code — this is where agents begin.' },
      { id: 'l-tools', name: 'Tool use / function calling', desc: 'Let the model call your code', prereqs: ['l-struct'], nextUp: ['l-cost'], whyNext: 'Tool use is powerful. Before building agents, understand what it costs and how to optimise.' },
      { id: 'l-cost', name: 'Tokens, cost & latency', desc: 'Pricing, streaming, keeping bills sane', prereqs: ['l-tools'], nextUp: ['a-langchain'], whyNext: 'You understand the full LLM stack. Time to build real agents with frameworks!' },
    ],
  },
  {
    title: 'Agents & Agentic Workflows',
    subtitle: 'The skill every job asked for',
    topics: [
      { id: 'a-langchain', name: 'LangChain fundamentals', desc: 'Chains, memory, tools', prereqs: ['l-cost'], nextUp: ['a-langgraph'], whyNext: 'LangChain gives you building blocks. LangGraph lets you build agents that can loop and retry.' },
      { id: 'a-langgraph', name: 'LangGraph', desc: 'Stateful agent graphs with cycles', prereqs: ['a-langchain'], nextUp: ['a-crewai'], whyNext: 'Single agents down. Now make TEAMS of agents that collaborate — that\'s CrewAI.' },
      { id: 'a-crewai', name: 'CrewAI', desc: 'Role-based multi-agent crews', prereqs: ['a-langgraph'], nextUp: ['a-autogen'], whyNext: 'You know CrewAI. Broaden your toolkit — learn what AutoGen and others offer.' },
      { id: 'a-autogen', name: 'AutoGen & Semantic Kernel', desc: 'Know the alternatives', prereqs: ['a-crewai'], nextUp: ['a-patterns'], whyNext: 'You know the frameworks. Now learn the PATTERNS that make multi-agent systems work.' },
      { id: 'a-patterns', name: 'Multi-agent patterns', desc: 'Planner/executor, supervisor, hand-offs', prereqs: ['a-autogen'], nextUp: ['a-memory'], whyNext: 'Patterns are clear. But agents forget between turns — they need memory.' },
      { id: 'a-memory', name: 'Agent memory & state', desc: 'Short- and long-term memory', prereqs: ['a-patterns'], nextUp: ['r-embed'], whyNext: 'Agents need to remember AND access your data. That\'s RAG — the next phase.' },
    ],
  },
  {
    title: 'RAG & Vector Databases',
    subtitle: 'Give agents your knowledge',
    topics: [
      { id: 'r-embed', name: 'Embeddings explained', desc: 'What they are and why they matter', prereqs: ['a-memory'], nextUp: ['r-chunk'], whyNext: 'You understand embeddings. Now learn how to chop documents into chunks that retrieve well.' },
      { id: 'r-chunk', name: 'Chunking & indexing', desc: 'Strategies that actually retrieve well', prereqs: ['r-embed'], nextUp: ['r-pgvector'], whyNext: 'You can chunk documents. Now store those chunks in a database that finds similar ones fast.' },
      { id: 'r-pgvector', name: 'pgvector', desc: 'Vector search inside Postgres', prereqs: ['r-chunk'], nextUp: ['r-vdb'], whyNext: 'pgvector is great for starters. Now see the dedicated vector databases for bigger scale.' },
      { id: 'r-vdb', name: 'Pinecone, Qdrant & Weaviate', desc: 'Managed vector databases', prereqs: ['r-pgvector'], nextUp: ['r-pipeline'], whyNext: 'You know where to store vectors. Time to wire it all together into a RAG pipeline.' },
      { id: 'r-pipeline', name: 'Build a RAG pipeline', desc: 'Retrieve, then generate', prereqs: ['r-vdb'], nextUp: ['r-rerank'], whyNext: 'Basic RAG works! Now improve answer quality with reranking.' },
      { id: 'r-rerank', name: 'Semantic search & reranking', desc: 'Push answer quality higher', prereqs: ['r-pipeline'], nextUp: ['n-n8n'], whyNext: 'RAG mastered. Now connect your AI to real business tools with automation.' },
    ],
  },
  {
    title: 'Automation & Integrations',
    subtitle: 'Turn AI into business workflows',
    topics: [
      { id: 'n-n8n', name: 'n8n fundamentals', desc: 'Nodes, workflows, webhooks', prereqs: ['r-rerank'], nextUp: ['n-whatsapp'], whyNext: 'You can build workflows. Now connect them to WhatsApp — a channel businesses actually use.' },
      { id: 'n-whatsapp', name: 'WhatsApp automation', desc: 'WhatsApp Cloud API / Twilio', prereqs: ['n-n8n'], nextUp: ['n-makezap'], whyNext: 'WhatsApp done. Learn Make & Zapier — many companies already use these.' },
      { id: 'n-makezap', name: 'Make & Zapier', desc: 'No-code glue between apps', prereqs: ['n-whatsapp'], nextUp: ['n-api'], whyNext: 'No-code tools are handy, but real integrations need API skills.' },
      { id: 'n-api', name: 'API integrations', desc: 'REST, auth, webhooks', prereqs: ['n-makezap'], nextUp: ['n-aiflow'], whyNext: 'You can call any API. Now wire LLMs INTO those workflows — AI-powered automation.' },
      { id: 'n-aiflow', name: 'LLMs inside workflows', desc: 'Wire AI nodes into automations', prereqs: ['n-api'], nextUp: ['m-what'], whyNext: 'You can automate with AI. Next: MCP — the new standard that\'s changing how AI tools connect.' },
    ],
  },
  {
    title: 'MCP — Model Context Protocol',
    subtitle: 'The 2025+ edge most candidates miss',
    topics: [
      { id: 'm-what', name: 'What MCP is & why it matters', desc: 'The open standard for tool access', prereqs: ['n-aiflow'], nextUp: ['m-arch'], whyNext: 'You know WHY MCP matters. Now learn HOW it\'s built — the architecture.' },
      { id: 'm-arch', name: 'MCP architecture', desc: 'Servers, clients, tools & resources', prereqs: ['m-what'], nextUp: ['m-build'], whyNext: 'You understand the architecture. Time to BUILD your own MCP server.' },
      { id: 'm-build', name: 'Build an MCP server', desc: 'Expose your own tools to Claude', prereqs: ['m-arch'], nextUp: ['m-connect'], whyNext: 'Your server works! Now connect it to a real agent end-to-end.' },
      { id: 'm-connect', name: 'Connect MCP to an agent', desc: 'End-to-end integration', prereqs: ['m-build'], nextUp: ['p-deploy'], whyNext: 'MCP complete. Now learn to deploy everything to production.' },
    ],
  },
  {
    title: 'Production, Safety & Deploy',
    subtitle: 'What makes you hireable, not just clever',
    topics: [
      { id: 'p-deploy', name: 'Deploy an LLM service', desc: 'FastAPI app live on the cloud', prereqs: ['m-connect'], nextUp: ['p-cloud'], whyNext: 'You deployed once. Now understand the major cloud platforms.' },
      { id: 'p-cloud', name: 'Cloud platforms', desc: 'AWS / Azure / GCP basics', prereqs: ['p-deploy'], nextUp: ['p-cicd'], whyNext: 'You know the clouds. Automate deployments with CI/CD next.' },
      { id: 'p-cicd', name: 'CI/CD for AI pipelines', desc: 'GitHub Actions, automated deploys', prereqs: ['p-cloud'], nextUp: ['p-observe'], whyNext: 'Deploys are automated. But how do you know things are working? Observability.' },
      { id: 'p-observe', name: 'Observability', desc: 'Track quality, latency, cost, traces', prereqs: ['p-cicd'], nextUp: ['p-guard'], whyNext: 'You can see what\'s happening. Now add guardrails to keep it safe.' },
      { id: 'p-guard', name: 'Guardrails & safety', desc: 'Validation, moderation, limits', prereqs: ['p-observe'], nextUp: ['p-hitl'], whyNext: 'Guardrails catch most issues. For critical decisions, add human oversight.' },
      { id: 'p-hitl', name: 'Human-in-the-loop', desc: 'Approvals & oversight where it counts', prereqs: ['p-guard'], nextUp: ['p-eval'], whyNext: 'Humans in the loop. Last piece: how do you MEASURE if your AI is good?' },
      { id: 'p-eval', name: 'Evaluation', desc: 'Test sets and scoring for agents', prereqs: ['p-hitl'], nextUp: ['g-readme'], whyNext: 'You can build, deploy, AND measure AI systems. Time to show the world!' },
    ],
  },
  {
    title: 'Present & Get Hired',
    subtitle: 'Convert skill into offers',
    topics: [
      { id: 'g-readme', name: 'Polish project READMEs', desc: 'Problem, demo, stack, results', prereqs: ['p-eval'], nextUp: ['g-portfolio'], whyNext: 'READMEs are ready. Publish your portfolio page next.' },
      { id: 'g-portfolio', name: 'Publish this page', desc: 'Live on GitHub Pages / Netlify', prereqs: ['g-readme'], nextUp: ['g-loom'], whyNext: 'Portfolio is live. Record quick video demos to make it pop.' },
      { id: 'g-loom', name: 'Record 2-min demos', desc: 'A Loom walkthrough per project', prereqs: ['g-portfolio'], nextUp: ['g-resume'], whyNext: 'Demos recorded. Now tailor your resume to match what you\'ve actually learned.' },
      { id: 'g-resume', name: 'Tailor your resume', desc: 'Mirror the JD keywords you now own', prereqs: ['g-loom'], nextUp: ['g-apply'], whyNext: 'Resume updated. Final step: apply with all this proof!' },
      { id: 'g-apply', name: 'Apply with proof', desc: 'Send this link to dream companies', prereqs: ['g-resume'] },
    ],
  },
];

export const skillDefs = [
  { label: 'Python', id: 'f-python' },
  { label: 'Anthropic Claude', id: 'l-claude' },
  { label: 'OpenAI GPT-4o', id: 'l-openai' },
  { label: 'Gemini / Mistral', id: 'l-gemini' },
  { label: 'Prompt Engineering', id: 'l-prompt' },
  { label: 'Function Calling', id: 'l-tools' },
  { label: 'LangChain', id: 'a-langchain' },
  { label: 'LangGraph', id: 'a-langgraph' },
  { label: 'CrewAI', id: 'a-crewai' },
  { label: 'RAG', id: 'r-pipeline' },
  { label: 'pgvector', id: 'r-pgvector' },
  { label: 'Pinecone / Qdrant', id: 'r-vdb' },
  { label: 'n8n', id: 'n-n8n' },
  { label: 'WhatsApp API', id: 'n-whatsapp' },
  { label: 'MCP Servers', id: 'm-build' },
  { label: 'FastAPI', id: 'f-fastapi' },
  { label: 'Docker', id: 'f-docker' },
  { label: 'Cloud Deploy', id: 'p-deploy' },
  { label: 'CI/CD', id: 'p-cicd' },
  { label: 'Observability', id: 'p-observe' },
];

export const seedProjects = [
  { id: 'p_sigmaops', title: 'Sigma-Ops ERP', blurb: 'Production warehouse-intelligence platform operationalising Six Sigma DMAIC — detects 6 costly failure modes with an AI root-cause assistant.', stack: 'React · TypeScript · Tailwind · Cloud', status: 'Shipped' as const, link: 'https://sigmaops.netlify.app' },
  { id: 'p_accord', title: 'Accord Map — FTA Compliance SaaS', blurb: 'B2B platform automating HS-code mapping & tariff alerts for the India–EU FTA, built for Customs House Agents.', stack: 'Python · FastAPI · SQLite · LLM · REST', status: 'Shipped' as const, link: 'https://accordmap-fta.netlify.app' },
  { id: 'p_toolkit', title: 'Python Automation Toolkit (D2C)', blurb: 'COD/prepaid routing, tracking ingestion, thermal labels & payment reconciliation — cut manual ops ~70% on a live store.', stack: 'Python · WooCommerce · APIs', status: 'Shipped' as const, link: '' },
  { id: 'p_claude', title: 'Claude Tool-Use Chat Agent', blurb: 'A chat agent that calls real tools (search, calculator, your APIs) through Claude function-calling.', stack: 'Python · Anthropic API · FastAPI', status: 'Idea' as const, link: '' },
  { id: 'p_wa', title: 'WhatsApp × n8n Automation', blurb: 'Auto-reply & lead-capture bot wiring WhatsApp to an LLM through n8n workflows.', stack: 'n8n · WhatsApp Cloud API · OpenAI', status: 'Idea' as const, link: '' },
];

export function getAllTopics(): Topic[] {
  return roadmap.flatMap(p => p.topics);
}

export function getTopicById(id: string): Topic | undefined {
  return getAllTopics().find(t => t.id === id);
}

export function getPhaseForTopic(id: string): Phase | undefined {
  return roadmap.find(p => p.topics.some(t => t.id === id));
}
