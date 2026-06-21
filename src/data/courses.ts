export interface CourseRec {
  title: string;
  platform: string;
  type: 'video' | 'article' | 'docs' | 'interactive' | 'project';
  free: boolean;
  url: string;
  why: string;
}

export const coursesByTopic: Record<string, CourseRec[]> = {
  'f-python': [
    { title: 'Python for Everybody', platform: 'Coursera / Dr. Chuck', type: 'video', free: true, url: 'https://www.py4e.com/', why: 'Best beginner-friendly Python course, teaches from zero with real exercises.' },
    { title: 'Real Python — Type Hints Guide', platform: 'Real Python', type: 'article', free: true, url: 'https://realpython.com/python-type-checking/', why: 'Practical guide to type hints — exactly what AI code uses.' },
    { title: 'Async IO in Python', platform: 'Real Python', type: 'article', free: true, url: 'https://realpython.com/async-io-python/', why: 'Clear async/await tutorial with real examples.' },
    { title: 'Python Official Tutorial', platform: 'python.org', type: 'docs', free: true, url: 'https://docs.python.org/3/tutorial/', why: 'The official tutorial — great as a reference when you get stuck.' },
  ],
  'f-git': [
    { title: 'Git & GitHub Crash Course', platform: 'freeCodeCamp / YouTube', type: 'video', free: true, url: 'https://www.youtube.com/watch?v=RGOj5yH7evk', why: 'One-hour crash course that covers everything you need.' },
    { title: 'GitHub Skills', platform: 'GitHub', type: 'interactive', free: true, url: 'https://skills.github.com/', why: 'Learn by doing — GitHub teaches you git inside actual repos.' },
    { title: 'Oh My Git!', platform: 'Game', type: 'interactive', free: true, url: 'https://ohmygit.org/', why: 'A game that teaches git visually — makes branching click.' },
  ],
  'f-fastapi': [
    { title: 'FastAPI Official Tutorial', platform: 'FastAPI Docs', type: 'docs', free: true, url: 'https://fastapi.tiangolo.com/tutorial/', why: 'The best docs in Python — follow along and you\'ll have a working API.' },
    { title: 'FastAPI Full Course', platform: 'freeCodeCamp / YouTube', type: 'video', free: true, url: 'https://www.youtube.com/watch?v=0sOvCWFmrtA', why: 'Build a complete API from scratch in one sitting.' },
    { title: 'Build a REST API with FastAPI', platform: 'Real Python', type: 'article', free: true, url: 'https://realpython.com/fastapi-python-web-apis/', why: 'Step-by-step article with code you can copy.' },
  ],
  'f-docker': [
    { title: 'Docker Tutorial for Beginners', platform: 'TechWorld with Nana / YouTube', type: 'video', free: true, url: 'https://www.youtube.com/watch?v=3c-iBn73dDE', why: 'Nana explains Docker like a friend — best beginner video.' },
    { title: 'Docker Getting Started', platform: 'Docker Docs', type: 'docs', free: true, url: 'https://docs.docker.com/get-started/', why: 'Official hands-on guide — containerise your first app in 30 minutes.' },
    { title: 'Docker for Python Developers', platform: 'Real Python', type: 'article', free: true, url: 'https://realpython.com/docker-in-action-fitter-happier-more-productive/', why: 'Python-specific Docker guide — directly relevant to your AI apps.' },
  ],
  'f-env': [
    { title: 'How to Use .env Files', platform: 'Dev.to', type: 'article', free: true, url: 'https://dev.to/jakewitcher/using-env-files-for-environment-variables-in-python-applications-55a1', why: 'Quick practical guide to .env files in Python.' },
    { title: 'Python-dotenv Documentation', platform: 'PyPI', type: 'docs', free: true, url: 'https://pypi.org/project/python-dotenv/', why: 'The library you\'ll actually use — read the 5-minute docs.' },
    { title: 'Git Secrets & Security', platform: 'GitHub', type: 'docs', free: true, url: 'https://docs.github.com/en/code-security/secret-scanning', why: 'Understand how GitHub catches leaked secrets.' },
  ],
  'l-claude': [
    { title: 'Anthropic API Documentation', platform: 'Anthropic', type: 'docs', free: true, url: 'https://docs.anthropic.com/', why: 'The official docs — start here, everything else builds on this.' },
    { title: 'Anthropic Cookbook', platform: 'GitHub', type: 'interactive', free: true, url: 'https://github.com/anthropics/anthropic-cookbook', why: 'Ready-to-run code examples for every Claude feature.' },
    { title: 'Claude Prompt Engineering Guide', platform: 'Anthropic', type: 'docs', free: true, url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering', why: 'Official guide to getting the best results from Claude.' },
  ],
  'l-openai': [
    { title: 'OpenAI API Quickstart', platform: 'OpenAI', type: 'docs', free: true, url: 'https://platform.openai.com/docs/quickstart', why: 'Get your first API call working in 5 minutes.' },
    { title: 'OpenAI Cookbook', platform: 'GitHub', type: 'interactive', free: true, url: 'https://github.com/openai/openai-cookbook', why: 'Hundreds of practical examples — search by use case.' },
    { title: 'Building AI Apps with OpenAI', platform: 'DeepLearning.AI', type: 'video', free: true, url: 'https://www.deeplearning.ai/short-courses/', why: 'Short courses by Andrew Ng\'s team — bite-sized and practical.' },
  ],
  'l-gemini': [
    { title: 'Google AI Studio', platform: 'Google', type: 'interactive', free: true, url: 'https://aistudio.google.com/', why: 'Try Gemini models instantly in the browser — no code needed to start.' },
    { title: 'Gemini API Documentation', platform: 'Google', type: 'docs', free: true, url: 'https://ai.google.dev/docs', why: 'Official docs with Python SDK examples.' },
    { title: 'Mistral AI Documentation', platform: 'Mistral', type: 'docs', free: true, url: 'https://docs.mistral.ai/', why: 'Clean docs — see how a different provider works.' },
  ],
  'l-prompt': [
    { title: 'Prompt Engineering Guide', platform: 'DAIR.AI', type: 'article', free: true, url: 'https://www.promptingguide.ai/', why: 'The most comprehensive free guide — covers every technique.' },
    { title: 'ChatGPT Prompt Engineering for Developers', platform: 'DeepLearning.AI', type: 'video', free: true, url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/', why: 'Andrew Ng + OpenAI — 1 hour, practical, life-changing.' },
    { title: 'Anthropic Prompt Library', platform: 'Anthropic', type: 'interactive', free: true, url: 'https://docs.anthropic.com/en/prompt-library', why: 'Copy-paste prompts that actually work — great for learning patterns.' },
  ],
  'l-struct': [
    { title: 'Structured Outputs with Pydantic', platform: 'Anthropic Docs', type: 'docs', free: true, url: 'https://docs.anthropic.com/en/docs/build-with-claude/tool-use', why: 'How Claude returns structured data — with Pydantic validation.' },
    { title: 'Pydantic V2 Tutorial', platform: 'Pydantic Docs', type: 'docs', free: true, url: 'https://docs.pydantic.dev/latest/', why: 'The validation library everyone uses — learn it once, use it everywhere.' },
    { title: 'Instructor Library', platform: 'GitHub', type: 'docs', free: true, url: 'https://github.com/jxnl/instructor', why: 'Makes structured outputs easy with any LLM provider.' },
  ],
  'l-tools': [
    { title: 'Claude Tool Use Guide', platform: 'Anthropic', type: 'docs', free: true, url: 'https://docs.anthropic.com/en/docs/build-with-claude/tool-use', why: 'The official guide — this is THE skill that makes agents possible.' },
    { title: 'Function Calling with OpenAI', platform: 'OpenAI', type: 'docs', free: true, url: 'https://platform.openai.com/docs/guides/function-calling', why: 'Same concept, different provider — see how it compares.' },
    { title: 'Build AI Agents with Tool Use', platform: 'DeepLearning.AI', type: 'video', free: true, url: 'https://www.deeplearning.ai/short-courses/', why: 'Hands-on course building agents that call real tools.' },
  ],
  'l-cost': [
    { title: 'Anthropic Pricing', platform: 'Anthropic', type: 'docs', free: true, url: 'https://www.anthropic.com/pricing', why: 'Know the actual prices — compare Opus vs Sonnet vs Haiku.' },
    { title: 'OpenAI Pricing', platform: 'OpenAI', type: 'docs', free: true, url: 'https://openai.com/pricing', why: 'Compare with Claude to make smart model choices.' },
    { title: 'Token Counter / Tokenizer', platform: 'OpenAI', type: 'interactive', free: true, url: 'https://platform.openai.com/tokenizer', why: 'See exactly how text becomes tokens — makes costs click.' },
  ],
  'a-langchain': [
    { title: 'LangChain Official Tutorial', platform: 'LangChain', type: 'docs', free: true, url: 'https://python.langchain.com/docs/get_started/introduction', why: 'Start here — the official getting-started guide.' },
    { title: 'LangChain for LLM Application Development', platform: 'DeepLearning.AI', type: 'video', free: true, url: 'https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development/', why: 'Harrison Chase (LangChain creator) teaches it himself.' },
    { title: 'LangChain Crash Course', platform: 'freeCodeCamp / YouTube', type: 'video', free: true, url: 'https://www.youtube.com/watch?v=lG7Uxts9SXs', why: 'Quick video walkthrough with code examples.' },
  ],
  'a-langgraph': [
    { title: 'LangGraph Official Docs', platform: 'LangChain', type: 'docs', free: true, url: 'https://langchain-ai.github.io/langgraph/', why: 'The source of truth — tutorials, concepts, and API reference.' },
    { title: 'Build Agents with LangGraph', platform: 'DeepLearning.AI', type: 'video', free: true, url: 'https://www.deeplearning.ai/short-courses/', why: 'Short course specifically on LangGraph agent patterns.' },
    { title: 'LangGraph Examples', platform: 'GitHub', type: 'interactive', free: true, url: 'https://github.com/langchain-ai/langgraph/tree/main/examples', why: 'Copy working examples and modify them — fastest way to learn.' },
  ],
  'a-crewai': [
    { title: 'CrewAI Documentation', platform: 'CrewAI', type: 'docs', free: true, url: 'https://docs.crewai.com/', why: 'Official docs — clear structure, good examples.' },
    { title: 'Multi AI Agent Systems with CrewAI', platform: 'DeepLearning.AI', type: 'video', free: true, url: 'https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/', why: 'Build a multi-agent team step by step.' },
    { title: 'CrewAI GitHub Examples', platform: 'GitHub', type: 'interactive', free: true, url: 'https://github.com/crewAIInc/crewAI-examples', why: 'Real working examples you can run immediately.' },
  ],
  'a-autogen': [
    { title: 'AutoGen Documentation', platform: 'Microsoft', type: 'docs', free: true, url: 'https://microsoft.github.io/autogen/', why: 'Microsoft\'s multi-agent framework — worth knowing.' },
    { title: 'Semantic Kernel Docs', platform: 'Microsoft', type: 'docs', free: true, url: 'https://learn.microsoft.com/en-us/semantic-kernel/', why: 'How Microsoft integrates AI into enterprise apps.' },
    { title: 'AI Agentic Design Patterns', platform: 'DeepLearning.AI', type: 'video', free: true, url: 'https://www.deeplearning.ai/short-courses/', why: 'Andrew Ng covers the key agentic patterns across frameworks.' },
  ],
  'a-patterns': [
    { title: 'AI Agent Patterns by Andrew Ng', platform: 'DeepLearning.AI', type: 'video', free: true, url: 'https://www.deeplearning.ai/the-batch/how-agents-can-improve-llm-performance/', why: 'Clear explanation of planner/executor, reflection, and tool use patterns.' },
    { title: 'Building Effective Agents', platform: 'Anthropic Blog', type: 'article', free: true, url: 'https://www.anthropic.com/research/building-effective-agents', why: 'Anthropic\'s own guide to agent architecture — authoritative.' },
    { title: 'Multi-Agent Orchestration', platform: 'LangGraph Docs', type: 'docs', free: true, url: 'https://langchain-ai.github.io/langgraph/concepts/multi_agent/', why: 'Practical guide to supervisor and swarm patterns.' },
  ],
  'a-memory': [
    { title: 'Conversation Memory in LangChain', platform: 'LangChain', type: 'docs', free: true, url: 'https://python.langchain.com/docs/modules/memory/', why: 'How to add short-term and long-term memory to agents.' },
    { title: 'Building Long-Term Memory for Agents', platform: 'LangGraph', type: 'docs', free: true, url: 'https://langchain-ai.github.io/langgraph/concepts/memory/', why: 'Persistent memory patterns that work in production.' },
    { title: 'Mem0 — Memory for AI Agents', platform: 'GitHub', type: 'docs', free: true, url: 'https://github.com/mem0ai/mem0', why: 'Open-source memory layer — great to study and use.' },
  ],
  'r-embed': [
    { title: 'What Are Embeddings?', platform: 'Vicki Boykis', type: 'article', free: true, url: 'https://vickiboykis.com/what_are_embeddings/', why: 'The clearest explanation of embeddings on the internet.' },
    { title: 'OpenAI Embeddings Guide', platform: 'OpenAI', type: 'docs', free: true, url: 'https://platform.openai.com/docs/guides/embeddings', why: 'How to create embeddings with API calls — simple and practical.' },
    { title: 'Visualizing Embeddings', platform: 'TensorFlow', type: 'interactive', free: true, url: 'https://projector.tensorflow.org/', why: 'SEE what embeddings look like in 3D — makes the concept real.' },
  ],
  'r-chunk': [
    { title: 'Chunking Strategies for RAG', platform: 'Pinecone', type: 'article', free: true, url: 'https://www.pinecone.io/learn/chunking-strategies/', why: 'Comprehensive guide to different chunking approaches.' },
    { title: 'LangChain Text Splitters', platform: 'LangChain', type: 'docs', free: true, url: 'https://python.langchain.com/docs/modules/data_connection/document_transformers/', why: 'Ready-to-use text splitting tools — use these in your RAG.' },
    { title: 'RAG From Scratch', platform: 'LangChain / YouTube', type: 'video', free: true, url: 'https://www.youtube.com/watch?v=wd7TZ4w1mSw', why: 'Build RAG from zero — covers chunking in real context.' },
  ],
  'r-pgvector': [
    { title: 'pgvector GitHub', platform: 'GitHub', type: 'docs', free: true, url: 'https://github.com/pgvector/pgvector', why: 'The extension itself — clear README with setup instructions.' },
    { title: 'Vector Search with Postgres', platform: 'Supabase', type: 'article', free: true, url: 'https://supabase.com/docs/guides/ai', why: 'Supabase makes pgvector easy — great for getting started.' },
    { title: 'pgvector Tutorial', platform: 'Real Python', type: 'article', free: true, url: 'https://www.timescale.com/blog/how-to-use-pgvector/', why: 'Step-by-step tutorial with Python code.' },
  ],
  'r-vdb': [
    { title: 'Pinecone Quickstart', platform: 'Pinecone', type: 'docs', free: true, url: 'https://docs.pinecone.io/docs/quickstart', why: 'Easiest managed vector DB to start with — free tier available.' },
    { title: 'Qdrant Documentation', platform: 'Qdrant', type: 'docs', free: true, url: 'https://qdrant.tech/documentation/', why: 'Open-source, fast, Rust-based — great docs.' },
    { title: 'Vector Database Comparison', platform: 'Superlinked', type: 'article', free: true, url: 'https://superlinked.com/vector-db-comparison', why: 'Compare all major vector DBs side by side.' },
  ],
  'r-pipeline': [
    { title: 'RAG Tutorial with LangChain', platform: 'LangChain', type: 'docs', free: true, url: 'https://python.langchain.com/docs/tutorials/rag/', why: 'Build a complete RAG pipeline step by step.' },
    { title: 'Building RAG Applications', platform: 'DeepLearning.AI', type: 'video', free: true, url: 'https://www.deeplearning.ai/short-courses/', why: 'Short course that builds a full RAG system.' },
    { title: 'RAG Best Practices', platform: 'Anthropic', type: 'docs', free: true, url: 'https://docs.anthropic.com/en/docs/build-with-claude/retrieval-augmented-generation', why: 'How to do RAG with Claude specifically.' },
  ],
  'r-rerank': [
    { title: 'Cohere Reranking Guide', platform: 'Cohere', type: 'docs', free: true, url: 'https://docs.cohere.com/docs/reranking', why: 'The most popular reranker — understand the concept and API.' },
    { title: 'Advanced RAG Techniques', platform: 'LangChain', type: 'docs', free: true, url: 'https://python.langchain.com/docs/how_to/#retrievers', why: 'Hybrid search, reranking, and query transformation.' },
    { title: 'Semantic Search Explained', platform: 'Pinecone', type: 'article', free: true, url: 'https://www.pinecone.io/learn/semantic-search/', why: 'Clear visual explanation of how semantic search beats keyword search.' },
  ],
  'n-n8n': [
    { title: 'n8n Official Docs', platform: 'n8n', type: 'docs', free: true, url: 'https://docs.n8n.io/', why: 'Start here — well-written docs with tutorials.' },
    { title: 'n8n Beginner Course', platform: 'n8n / YouTube', type: 'video', free: true, url: 'https://www.youtube.com/c/n8n-io', why: 'Video tutorials from the n8n team themselves.' },
    { title: 'n8n Templates', platform: 'n8n', type: 'interactive', free: true, url: 'https://n8n.io/workflows/', why: 'Copy working workflows and learn by modifying them.' },
  ],
  'n-whatsapp': [
    { title: 'WhatsApp Cloud API Docs', platform: 'Meta', type: 'docs', free: true, url: 'https://developers.facebook.com/docs/whatsapp/cloud-api/', why: 'The official API — free for development.' },
    { title: 'Twilio WhatsApp API', platform: 'Twilio', type: 'docs', free: true, url: 'https://www.twilio.com/docs/whatsapp', why: 'Easier alternative to raw Meta API — great for prototypes.' },
    { title: 'WhatsApp Bot with Python', platform: 'YouTube', type: 'video', free: true, url: 'https://www.youtube.com/results?search_query=whatsapp+bot+python+tutorial', why: 'Hands-on video building a WhatsApp bot step by step.' },
  ],
  'n-makezap': [
    { title: 'Make (Integromat) Academy', platform: 'Make', type: 'video', free: true, url: 'https://academy.make.com/', why: 'Free official training — structured and comprehensive.' },
    { title: 'Zapier Getting Started', platform: 'Zapier', type: 'docs', free: true, url: 'https://zapier.com/learn', why: 'Learn no-code automation basics — most companies know Zapier.' },
    { title: 'Make vs Zapier Comparison', platform: 'Make Blog', type: 'article', free: true, url: 'https://www.make.com/en/blog/make-vs-zapier', why: 'Understand the trade-offs between the two.' },
  ],
  'n-api': [
    { title: 'REST API Tutorial', platform: 'restfulapi.net', type: 'article', free: true, url: 'https://restfulapi.net/', why: 'Learn REST fundamentals — GET, POST, PUT, DELETE explained simply.' },
    { title: 'httpbin.org', platform: 'httpbin', type: 'interactive', free: true, url: 'https://httpbin.org/', why: 'Test API calls in your browser — great for learning.' },
    { title: 'OAuth 2.0 Simplified', platform: 'Aaron Parecki', type: 'article', free: true, url: 'https://aaronparecki.com/oauth-2-simplified/', why: 'The best OAuth explanation — you\'ll need this for real integrations.' },
  ],
  'n-aiflow': [
    { title: 'n8n AI Agent Workflows', platform: 'n8n', type: 'docs', free: true, url: 'https://docs.n8n.io/advanced-ai/', why: 'Wire LLMs directly into n8n workflows — official guide.' },
    { title: 'Build AI Workflows with n8n', platform: 'YouTube', type: 'video', free: true, url: 'https://www.youtube.com/results?search_query=n8n+ai+agent+workflow', why: 'See AI + automation in action.' },
    { title: 'Zapier AI Actions', platform: 'Zapier', type: 'docs', free: true, url: 'https://zapier.com/ai', why: 'How Zapier integrates AI — good to know for clients who use it.' },
  ],
  'm-what': [
    { title: 'MCP Specification', platform: 'Anthropic', type: 'docs', free: true, url: 'https://modelcontextprotocol.io/', why: 'The official spec — understand what MCP is and why it exists.' },
    { title: 'Introducing MCP', platform: 'Anthropic Blog', type: 'article', free: true, url: 'https://www.anthropic.com/news/model-context-protocol', why: 'The announcement post — explains the vision clearly.' },
    { title: 'MCP GitHub Repository', platform: 'GitHub', type: 'docs', free: true, url: 'https://github.com/modelcontextprotocol', why: 'All the code, SDKs, and examples in one place.' },
  ],
  'm-arch': [
    { title: 'MCP Architecture Overview', platform: 'MCP Docs', type: 'docs', free: true, url: 'https://modelcontextprotocol.io/docs/concepts/architecture', why: 'Understand servers, clients, tools, resources, and prompts.' },
    { title: 'MCP SDK for Python', platform: 'GitHub', type: 'docs', free: true, url: 'https://github.com/modelcontextprotocol/python-sdk', why: 'The Python SDK you\'ll build with — read the README.' },
    { title: 'MCP SDK for TypeScript', platform: 'GitHub', type: 'docs', free: true, url: 'https://github.com/modelcontextprotocol/typescript-sdk', why: 'TypeScript option — good if you prefer Node.js.' },
  ],
  'm-build': [
    { title: 'Build an MCP Server (Python)', platform: 'MCP Docs', type: 'docs', free: true, url: 'https://modelcontextprotocol.io/docs/first-server/python', why: 'Step-by-step guide to building your first MCP server.' },
    { title: 'MCP Server Examples', platform: 'GitHub', type: 'interactive', free: true, url: 'https://github.com/modelcontextprotocol/servers', why: 'Working MCP servers you can study and modify.' },
    { title: 'Claude Desktop + MCP', platform: 'Anthropic', type: 'docs', free: true, url: 'https://modelcontextprotocol.io/docs/tools/claude-desktop', why: 'Test your MCP server with Claude Desktop — instant feedback.' },
  ],
  'm-connect': [
    { title: 'MCP Integration Guide', platform: 'MCP Docs', type: 'docs', free: true, url: 'https://modelcontextprotocol.io/docs/concepts/transports', why: 'How to connect MCP servers to real agents and clients.' },
    { title: 'Claude Code + MCP', platform: 'Anthropic', type: 'docs', free: true, url: 'https://docs.anthropic.com/en/docs/claude-code', why: 'Use Claude Code with your MCP servers — real end-to-end.' },
    { title: 'MCP Community Servers', platform: 'GitHub', type: 'interactive', free: true, url: 'https://github.com/modelcontextprotocol/servers', why: 'Browse community servers for inspiration and learning.' },
  ],
  'p-deploy': [
    { title: 'Deploy FastAPI to Railway', platform: 'Railway', type: 'docs', free: true, url: 'https://docs.railway.app/', why: 'Easiest way to deploy a Python API — push and it\'s live.' },
    { title: 'Deploy to Render', platform: 'Render', type: 'docs', free: true, url: 'https://docs.render.com/deploy-fastapi', why: 'Free tier, auto-deploys from GitHub — great for learning.' },
    { title: 'FastAPI Deployment Guide', platform: 'FastAPI Docs', type: 'docs', free: true, url: 'https://fastapi.tiangolo.com/deployment/', why: 'Official deployment options — covers all the ways.' },
  ],
  'p-cloud': [
    { title: 'AWS Cloud Practitioner Essentials', platform: 'AWS', type: 'video', free: true, url: 'https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/', why: 'Free official course — understand AWS basics in a few hours.' },
    { title: 'Azure Fundamentals', platform: 'Microsoft Learn', type: 'video', free: true, url: 'https://learn.microsoft.com/en-us/training/paths/azure-fundamentals/', why: 'Free Microsoft course — many enterprise jobs use Azure.' },
    { title: 'GCP Fundamentals', platform: 'Google Cloud', type: 'video', free: true, url: 'https://cloud.google.com/training/free', why: 'Free Google Cloud training — covers the basics well.' },
  ],
  'p-cicd': [
    { title: 'GitHub Actions Quickstart', platform: 'GitHub', type: 'docs', free: true, url: 'https://docs.github.com/en/actions/quickstart', why: 'The most popular CI/CD — and it\'s free for public repos.' },
    { title: 'GitHub Actions for ML', platform: 'GitHub', type: 'article', free: true, url: 'https://github.blog/developer-skills/github/testing-machine-learning-projects-with-github-actions/', why: 'CI/CD specifically for AI/ML projects.' },
    { title: 'Docker + GitHub Actions', platform: 'Docker Docs', type: 'docs', free: true, url: 'https://docs.docker.com/build/ci/github-actions/', why: 'Auto-build and push Docker images — real-world deployment.' },
  ],
  'p-observe': [
    { title: 'LangSmith Documentation', platform: 'LangChain', type: 'docs', free: true, url: 'https://docs.smith.langchain.com/', why: 'Trace and debug LLM calls — free tier available.' },
    { title: 'Weights & Biases for LLMs', platform: 'W&B', type: 'docs', free: true, url: 'https://docs.wandb.ai/', why: 'Track experiments, compare models, visualize results.' },
    { title: 'OpenTelemetry for Python', platform: 'OpenTelemetry', type: 'docs', free: true, url: 'https://opentelemetry.io/docs/languages/python/', why: 'Industry standard for tracing — good to know.' },
  ],
  'p-guard': [
    { title: 'Guardrails AI', platform: 'GitHub', type: 'docs', free: true, url: 'https://github.com/guardrails-ai/guardrails', why: 'Add input/output validation to any LLM call.' },
    { title: 'NeMo Guardrails', platform: 'NVIDIA', type: 'docs', free: true, url: 'https://github.com/NVIDIA/NeMo-Guardrails', why: 'NVIDIA\'s guardrails toolkit — powerful for production.' },
    { title: 'LLM Safety Best Practices', platform: 'Anthropic', type: 'docs', free: true, url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/mitigate-misuse', why: 'How to prevent misuse and jailbreaks — critical knowledge.' },
  ],
  'p-hitl': [
    { title: 'Human-in-the-Loop Agents', platform: 'LangGraph', type: 'docs', free: true, url: 'https://langchain-ai.github.io/langgraph/concepts/human_in_the_loop/', why: 'How to add approval steps to your agents.' },
    { title: 'HITL Patterns in AI', platform: 'Anthropic Blog', type: 'article', free: true, url: 'https://www.anthropic.com/research/building-effective-agents', why: 'When and how to involve humans in AI decisions.' },
    { title: 'Designing HITL Workflows', platform: 'n8n', type: 'docs', free: true, url: 'https://docs.n8n.io/', why: 'Build approval workflows with n8n — practical and visual.' },
  ],
  'p-eval': [
    { title: 'Evaluating LLM Applications', platform: 'DeepLearning.AI', type: 'video', free: true, url: 'https://www.deeplearning.ai/short-courses/', why: 'Short course on measuring AI quality — essential skill.' },
    { title: 'LangSmith Evaluations', platform: 'LangChain', type: 'docs', free: true, url: 'https://docs.smith.langchain.com/evaluation', why: 'Run evaluations on your agents systematically.' },
    { title: 'Braintrust Eval Guide', platform: 'Braintrust', type: 'docs', free: true, url: 'https://www.braintrustdata.com/docs', why: 'Modern evaluation framework — simple and effective.' },
  ],
  'g-readme': [
    { title: 'Awesome README Templates', platform: 'GitHub', type: 'interactive', free: true, url: 'https://github.com/matiassingers/awesome-readme', why: 'See the best READMEs for inspiration — copy the structure.' },
    { title: 'Make a README', platform: 'makeareadme.com', type: 'interactive', free: true, url: 'https://www.makeareadme.com/', why: 'Interactive tool that generates a README from your answers.' },
    { title: 'How to Write a Good README', platform: 'freeCodeCamp', type: 'article', free: true, url: 'https://www.freecodecamp.org/news/how-to-write-a-good-readme-file/', why: 'Step-by-step guide with real examples.' },
  ],
  'g-portfolio': [
    { title: 'GitHub Pages Quickstart', platform: 'GitHub', type: 'docs', free: true, url: 'https://pages.github.com/', why: 'Free hosting from your GitHub repo — one click deploy.' },
    { title: 'Netlify Deploy Guide', platform: 'Netlify', type: 'docs', free: true, url: 'https://docs.netlify.com/', why: 'Drag-and-drop deploy — even easier than GitHub Pages.' },
    { title: 'Vercel Getting Started', platform: 'Vercel', type: 'docs', free: true, url: 'https://vercel.com/docs/getting-started-with-vercel', why: 'Best for Next.js apps — free tier, auto-deploys.' },
  ],
  'g-loom': [
    { title: 'Loom — Free Screen Recording', platform: 'Loom', type: 'interactive', free: true, url: 'https://www.loom.com/', why: 'Record your screen in seconds — share a link, done.' },
    { title: 'Tips for Great Demo Videos', platform: 'Loom Blog', type: 'article', free: true, url: 'https://www.loom.com/blog/how-to-make-a-good-video', why: 'Make your demos polished and professional.' },
    { title: 'OBS Studio', platform: 'OBS', type: 'interactive', free: true, url: 'https://obsproject.com/', why: 'Free, open-source alternative to Loom — more control.' },
  ],
  'g-resume': [
    { title: 'AI Engineer Resume Tips', platform: 'levels.fyi', type: 'article', free: true, url: 'https://www.levels.fyi/blog/', why: 'See what top AI companies look for in resumes.' },
    { title: 'Resume Keywords for AI Roles', platform: 'LinkedIn', type: 'article', free: true, url: 'https://www.linkedin.com/jobs/', why: 'Search AI Engineer jobs and note the keywords they repeat.' },
    { title: 'Overleaf Resume Templates', platform: 'Overleaf', type: 'interactive', free: true, url: 'https://www.overleaf.com/gallery/tagged/cv', why: 'Clean LaTeX resume templates — look professional.' },
  ],
  'g-apply': [
    { title: 'LinkedIn Job Search Tips', platform: 'LinkedIn', type: 'article', free: true, url: 'https://www.linkedin.com/business/talent/blog', why: 'How to make your LinkedIn profile attract recruiters.' },
    { title: 'Interview Prep for AI Engineers', platform: 'Interviewing.io', type: 'interactive', free: true, url: 'https://interviewing.io/', why: 'Practice real interviews with feedback.' },
    { title: 'AI Engineer Job Boards', platform: 'Various', type: 'article', free: true, url: 'https://aijobs.net/', why: 'Dedicated AI job board — filter by role and location.' },
  ],
};
