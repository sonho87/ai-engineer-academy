export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Lesson {
  eli10: string;
  analogy: string;
  points: string[];
  quiz: QuizQuestion[];
}

export const lessons: Record<string, Lesson> = {

/* ===== FOUNDATIONS ===== */
"f-python": {
  eli10: `Python is the main language AI engineers write in — it reads almost like English and has a ready-made library for nearly everything. To look "pro" you need three habits: type hints, async, and virtual environments.`,
  analogy: `Think of a tidy kitchen. Type hints are labels on the jars, async lets you cook several dishes while one is in the oven, and a virtual environment is a separate clean counter for each recipe so ingredients don't get mixed up.`,
  points: [`Type hints like def add(x: int) -> int document your code and catch silly bugs early.`, `async/await lets your program wait for slow things (API calls, network) without freezing.`, `Every project gets its own virtual environment so libraries from one project don't break another.`],
  quiz: [
    { q:`What is a virtual environment for?`, options:[`Keeping each project's libraries separate and clean`,`Making the CPU faster`,`Storing your passwords`,`Hosting a website`], answer:0, why:`A venv isolates one project's packages so versions never clash with another project's.` },
    { q:`Why use type hints?`, options:[`To document expected types and catch bugs early`,`To make code run twice as fast`,`To encrypt your data`,`Python refuses to run without them`], answer:0, why:`Hints are optional but help tools and humans spot mistakes before runtime.` },
    { q:`async/await is most useful when you are...`, options:[`Waiting on slow input/output like an API call`,`Doing heavy maths on one number`,`Changing colours on a page`,`Writing comments`], answer:0, why:`async shines when the program is waiting (I/O), letting other work continue meanwhile.` },
    { q:`A common command to create a virtual environment is...`, options:[`python -m venv .venv`,`npm install`,`docker run`,`git push`], answer:0, why:`python -m venv (or tools like uv/poetry) creates an isolated environment.` },
  ],
},
"f-git": {
  eli10: `Git is a time-machine for your code: it saves snapshots so you can go back, try ideas safely, and work with others. GitHub is the website where those snapshots live online — and where recruiters look.`,
  analogy: `Like saving a video-game: a commit is a save point, a branch is a separate save slot to try something risky, and pushing uploads your saves to the cloud so friends can see them.`,
  points: [`commit = save a snapshot with a message; push = upload it to GitHub.`, `A branch lets you build a feature without breaking the main code, then merge it back.`, `A clear README (what it does, how to run, a screenshot) is what makes a repo impressive.`],
  quiz: [
    { q:`What does "commit" do?`, options:[`Saves a snapshot of your changes with a message`,`Deletes your project`,`Publishes an app store listing`,`Installs Python`], answer:0, why:`A commit records the current state of files with a short description.` },
    { q:`Why create a branch?`, options:[`To try changes safely without touching the main code`,`To make code run faster`,`To hide code from yourself`,`Branches are required for every line`], answer:0, why:`Branches isolate work-in-progress so main stays stable.` },
    { q:`What makes a GitHub repo impressive to recruiters?`, options:[`A clear README with what it does, how to run it, and a demo`,`Lots of empty folders`,`No description at all`,`Only the .gitignore file`], answer:0, why:`Recruiters skim the README first — it should sell the project fast.` },
    { q:`"push" means...`, options:[`Upload your local commits to GitHub`,`Force-restart the computer`,`Erase history`,`Run tests`], answer:0, why:`push sends your saved commits up to the remote (GitHub).` },
  ],
},
"f-fastapi": {
  eli10: `FastAPI is a Python tool to build an API — a little web service other programs (and your AI agents) can call to get or send data. It's quick to write and automatically makes test docs for you.`,
  analogy: `An API is like a restaurant waiter: your app gives an order (request), the kitchen (your code) prepares it, and the waiter brings back the dish (response). FastAPI is a very fast, polite waiter.`,
  points: [`You define routes like @app.get("/hello") that return JSON.`, `Type hints double as input validation — wrong data is rejected automatically.`, `Visit /docs and FastAPI gives you an interactive page to test every endpoint.`],
  quiz: [
    { q:`What is an API, in one line?`, options:[`A way for programs to talk and exchange data`,`A type of database`,`A design tool`,`A cloud provider`], answer:0, why:`APIs are the messengers between software systems.` },
    { q:`What does FastAPI give you for free at /docs?`, options:[`An interactive page to test your endpoints`,`A paid certificate`,`A mobile app`,`A logo`], answer:0, why:`FastAPI auto-generates Swagger docs you can click to test.` },
    { q:`In FastAPI, type hints on inputs also...`, options:[`Validate incoming data automatically`,`Slow the server down`,`Send emails`,`Encrypt the database`], answer:0, why:`FastAPI uses the hints to check and reject bad input.` },
    { q:`@app.get("/users") defines...`, options:[`A route that responds to GET requests at /users`,`A new database table`,`A CSS style`,`A Docker image`], answer:0, why:`Decorators map a URL + method to a function.` },
  ],
},
"f-docker": {
  eli10: `Docker packs your app plus everything it needs (Python version, libraries, settings) into one sealed box called a container, so it runs the same on your laptop, a server, or the cloud. No more "it works on my machine".`,
  analogy: `Like a lunchbox: instead of hoping the destination has the right plates and cutlery, you pack the whole meal and tools in one box that opens the same anywhere.`,
  points: [`A Dockerfile is the recipe; an image is the cooked meal; a container is a running serving of it.`, `Containers make deployment reliable — same environment everywhere.`, `You build once, then run the same image locally or in the cloud.`],
  quiz: [
    { q:`What problem does Docker mainly solve?`, options:[`"It works on my machine" — runs the same everywhere`,`Slow internet`,`Bad grammar in code`,`Choosing colours`], answer:0, why:`Containers bundle the environment so behaviour is consistent everywhere.` },
    { q:`A Dockerfile is...`, options:[`The recipe describing how to build the image`,`A running app`,`A database backup`,`A password file`], answer:0, why:`The Dockerfile lists steps to assemble the image.` },
    { q:`The difference between an image and a container?`, options:[`Image is the blueprint; container is a running instance of it`,`They are identical`,`Container is older`,`Image runs, container is stored`], answer:0, why:`You run an image to get a live container.` },
    { q:`Why do teams like containers for deployment?`, options:[`Same environment on laptop and server, fewer surprises`,`They delete bugs automatically`,`They write code for you`,`They are free hardware`], answer:0, why:`Consistency between dev and production is the big win.` },
  ],
},
"f-env": {
  eli10: `Secrets are things like API keys and passwords. You must never paste them into your code or push them to GitHub. Instead you keep them in a hidden .env file that your code reads at runtime.`,
  analogy: `Your API key is like a house key. You don't tape it to the front door (your public code) — you keep it in your pocket (.env) and only your app reaches in to use it.`,
  points: [`Store secrets in a .env file and add .env to .gitignore so it never uploads.`, `Code reads them via environment variables (e.g. os.environ).`, `Leaked keys can cost real money — rotate (replace) any key that gets exposed.`],
  quiz: [
    { q:`Where should an API key live?`, options:[`In a .env file that is NOT committed to git`,`Hard-coded in the main file`,`In the README`,`In a public comment`], answer:0, why:`Keys belong in untracked env files, never in source control.` },
    { q:`What does adding .env to .gitignore do?`, options:[`Stops the secret file from being uploaded to GitHub`,`Encrypts your hard drive`,`Speeds up the app`,`Deletes the file`], answer:0, why:`.gitignore tells git to skip that file.` },
    { q:`If a key leaks publicly, the safest move is...`, options:[`Rotate it — revoke the old one and make a new key`,`Ignore it`,`Email it to everyone`,`Rename your project`], answer:0, why:`A leaked key should be revoked immediately and replaced.` },
    { q:`Code usually reads secrets via...`, options:[`Environment variables (e.g. os.environ)`,`Screenshots`,`The page title`,`A printed page`], answer:0, why:`Apps load secrets from the environment at runtime.` },
  ],
},

/* ===== LLM APIs & PROMPTING ===== */
"l-claude": {
  eli10: `Claude is Anthropic's AI model. You talk to it through the Messages API: you send a list of messages (and an optional system prompt that sets the rules), and Claude sends back a reply. Models come in sizes — Opus is the most capable, Sonnet is the fast all-rounder, Haiku is the cheapest.`,
  analogy: `Like hiring a brilliant assistant by phone: the system prompt is the job brief you give upfront, each message is a sentence in the call, and you pick Opus (senior expert) or Sonnet (quick generalist) depending on the task.`,
  points: [`The system prompt sets persona and rules; the messages array holds the back-and-forth turns.`, `Pick the model by trade-off: Opus = smartest, Sonnet = balanced/fast, Haiku = cheapest.`, `You always send your secret API key in the request header, never in client-side code.`],
  quiz: [
    { q:`What does the system prompt do?`, options:[`Sets the assistant's rules, role and behaviour upfront`,`Stores the API key`,`Counts tokens`,`Hosts the model`], answer:0, why:`The system prompt frames how the model should behave for the whole chat.` },
    { q:`Which Claude tier is the fast, balanced all-rounder?`, options:[`Sonnet`,`Opus`,`Haiku`,`Turbo`], answer:0, why:`Sonnet balances capability and speed; Opus is most capable, Haiku cheapest.` },
    { q:`The conversation back-and-forth is sent as...`, options:[`A list of messages (user/assistant turns)`,`A single screenshot`,`A SQL table`,`A CSS file`], answer:0, why:`The Messages API takes an array of role-tagged turns.` },
    { q:`Where should the API key go?`, options:[`In a request header from your server, kept secret`,`In the webpage's HTML`,`In a tweet`,`In the model's reply`], answer:0, why:`Keys stay server-side and secret, sent via headers.` },
  ],
},
"l-openai": {
  eli10: `OpenAI's API works much like Claude's: you send messages to a model such as GPT-4o and get a reply. The patterns — messages, system instructions, streaming, tool calls — are nearly the same, so learning one makes the others easy.`,
  analogy: `Different phone networks, same kind of phone call. Once you know how to dial Claude, dialling GPT-4o feels familiar — just a slightly different address book.`,
  points: [`GPT-4o is multimodal (text + images) and fast; you call it via chat-style messages.`, `Concepts transfer: system message, conversation history, streaming, function/tool calling.`, `Good engineers stay provider-agnostic so they can swap models for cost or quality.`],
  quiz: [
    { q:`Knowing the Claude API makes the OpenAI API...`, options:[`Easy — the patterns are very similar`,`Useless`,`Illegal`,`Impossible`], answer:0, why:`Both use messages, system prompts, streaming and tool calls.` },
    { q:`GPT-4o is described as...`, options:[`Multimodal (handles text and images) and fast`,`Text only and slow`,`A database`,`A no-code tool`], answer:0, why:`The "o" line is multimodal and optimised for speed.` },
    { q:`Why stay "provider-agnostic"?`, options:[`So you can swap models for better cost or quality`,`To avoid writing code`,`Because only one model exists`,`To slow things down`], answer:0, why:`Flexibility lets you choose the best/cheapest model per task.` },
    { q:`Both APIs commonly support...`, options:[`Streaming responses token by token`,`Sending faxes`,`Printing receipts`,`Editing video`], answer:0, why:`Streaming is a shared feature for responsive UX.` },
  ],
},
"l-gemini": {
  eli10: `Gemini (Google) and Mistral are other model families you can call by API. The point of learning them is multi-provider fluency: each has strengths, prices, and limits, and real systems often mix and match.`,
  analogy: `Like knowing several cuisines. Sometimes you want Google's, sometimes Mistral's, sometimes Claude's — a good chef cooks with whatever's best for the dish and budget.`,
  points: [`Gemini is strong at long context and Google-ecosystem integration.`, `Mistral offers capable open-weight models, often cheaper or self-hostable.`, `Abstract your code behind one interface so switching providers is a one-line change.`],
  quiz: [
    { q:`Why learn more than one model provider?`, options:[`Each has different strengths, price and limits`,`To waste time`,`They are all identical`,`Only Google works`], answer:0, why:`Multi-provider skill lets you pick the right tool per job.` },
    { q:`Mistral is notable for...`, options:[`Capable open-weight models you can often self-host`,`Being a database`,`Only making images`,`Being offline-only`], answer:0, why:`Mistral's open-weight models can be cheaper or self-hosted.` },
    { q:`A smart way to support many providers is to...`, options:[`Hide them behind one common interface in your code`,`Copy-paste code for each`,`Pick one forever and never change`,`Avoid APIs`], answer:0, why:`An abstraction layer makes swapping providers trivial.` },
    { q:`Gemini is often praised for...`, options:[`Large/long context windows`,`No internet needed`,`Being a spreadsheet`,`Printing`], answer:0, why:`Long context is a Gemini strength.` },
  ],
},
"l-prompt": {
  eli10: `Prompt engineering is the craft of asking the model clearly so you get great answers. The big levers: give it a role, show examples (few-shot), ask it to think step by step, and specify the exact format you want back.`,
  analogy: `Like briefing a freelancer. "Make something nice" gets random results; "You're a travel writer, here are two sample paragraphs, write a third in the same style, 80 words" gets exactly what you want.`,
  points: [`Set a role/persona to steer tone and expertise.`, `Few-shot = include examples of the input→output you want.`, `Ask for step-by-step reasoning on hard tasks, and state the output format explicitly.`],
  quiz: [
    { q:`"Few-shot" prompting means...`, options:[`Showing the model a few examples of what you want`,`Sending very short prompts`,`Using few words`,`Firing the model`], answer:0, why:`Few-shot includes example input/output pairs to guide the model.` },
    { q:`Giving the model a role (e.g. "You are a lawyer") helps because...`, options:[`It steers tone, vocabulary and expertise`,`It makes it free`,`It deletes errors`,`It is required syntax`], answer:0, why:`A persona shapes how the model responds.` },
    { q:`For a hard reasoning task you should...`, options:[`Ask it to think step by step`,`Tell it to answer instantly with one word`,`Use no instructions`,`Send an image only`], answer:0, why:`Step-by-step prompting improves reasoning accuracy.` },
    { q:`To get output you can reuse in code, you should...`, options:[`Specify the exact format (e.g. JSON with these fields)`,`Leave format to chance`,`Ask for a poem`,`Never mention format`], answer:0, why:`Stating the format makes outputs predictable and parseable.` },
  ],
},
"l-struct": {
  eli10: `Structured outputs make the model return data in a strict shape — usually JSON matching a schema — so your program can read it reliably instead of parsing messy free text.`,
  analogy: `Like a fill-in-the-blanks form versus a handwritten letter. The form (schema) guarantees every field is where you expect; the letter you'd have to read and guess.`,
  points: [`Define a schema (the fields and types) and ask the model to fill it.`, `JSON mode / structured output features reduce broken, unparseable replies.`, `Validate the result (e.g. with Pydantic) before trusting it in your app.`],
  quiz: [
    { q:`Why use structured (JSON) outputs?`, options:[`So your code can reliably read the model's answer`,`To make replies longer`,`To hide the answer`,`To slow the model`], answer:0, why:`Structured data is machine-readable and predictable.` },
    { q:`A "schema" describes...`, options:[`The fields and types the output must have`,`The model's price`,`The server location`,`The font`], answer:0, why:`A schema defines the expected shape of the data.` },
    { q:`After getting JSON back you should...`, options:[`Validate it (e.g. with Pydantic) before using it`,`Trust it blindly`,`Delete it`,`Print it as an image`], answer:0, why:`Validation catches malformed or missing fields.` },
    { q:`Free-text answers are harder than JSON because...`, options:[`They're inconsistent and need fragile parsing`,`They're always wrong`,`They cost more tokens always`,`They can't be read by humans`], answer:0, why:`Unstructured text is unpredictable to parse in code.` },
  ],
},
"l-tools": {
  eli10: `Tool use (a.k.a. function calling) lets the model use your code. You describe some functions; the model decides when to call one, sends you the arguments, your code runs it, and you give the result back so the model can finish its answer.`,
  analogy: `The model is a smart manager who can't do everything alone. You give it a list of helpers (search, calculator, send-email). It says "calculator, do 19% of 480", you run it, hand back the number, and it writes the final reply.`,
  points: [`You define tools with a name, description, and an input schema.`, `The model returns a request to call a tool with arguments — it does not run code itself.`, `Your app executes the tool and returns the result; the model then continues. This is the heart of agents.`],
  quiz: [
    { q:`In function calling, who actually runs the function?`, options:[`Your application — the model only requests it`,`The model runs your code directly`,`GitHub`,`Nobody`], answer:0, why:`The model proposes the call; your code executes it and returns the result.` },
    { q:`To expose a tool you provide...`, options:[`A name, description and input schema`,`Only a colour`,`Your password`,`A screenshot`], answer:0, why:`Tools are declared with a schema the model can understand.` },
    { q:`Tool use matters because...`, options:[`It lets models take real actions and fetch real data — the basis of agents`,`It makes text bigger`,`It hides the model`,`It removes the API`], answer:0, why:`Connecting models to tools is what makes agents capable.` },
    { q:`After your code runs the tool, you...`, options:[`Send the result back so the model can finish the answer`,`Stop and ignore the model`,`Delete the conversation`,`Restart the server`], answer:0, why:`The result is returned to the model to continue reasoning.` },
  ],
},
"l-cost": {
  eli10: `Models charge per token — tiny chunks of text (roughly 4 characters). You pay for input tokens (what you send) and output tokens (what it writes). Watching tokens, choosing the right model, and streaming keeps bills and speed under control.`,
  analogy: `Like a taxi meter that ticks per word. Long rambling prompts and huge answers cost more; a clear short trip in the right-sized car is cheaper and faster.`,
  points: [`Cost = input tokens + output tokens, each priced per model.`, `Use a smaller/cheaper model when the task is simple; reserve big models for hard work.`, `Streaming shows words as they're generated, so the app feels fast even on long replies.`],
  quiz: [
    { q:`What are you billed for?`, options:[`Input and output tokens`,`Number of clicks`,`Screen size`,`Time of day`], answer:0, why:`Pricing is per token, both sent and received.` },
    { q:`Roughly, one token is...`, options:[`About 4 characters of text`,`One full page`,`One image`,`One hour`], answer:0, why:`A token is a small text chunk (~4 chars on average).` },
    { q:`A good way to cut cost is...`, options:[`Use a cheaper model for simple tasks`,`Always use the biggest model`,`Send maximum length prompts`,`Disable caching`], answer:0, why:`Right-sizing the model to the task saves money.` },
    { q:`Streaming helps mainly with...`, options:[`Perceived speed — words appear as they're written`,`Lowering token price to zero`,`Encrypting data`,`Hosting`], answer:0, why:`Streaming improves responsiveness/UX, not the price.` },
  ],
},

/* ===== AGENTS ===== */
"a-langchain": {
  eli10: `LangChain is a toolkit that wires LLMs to other pieces — prompts, memory, tools, and data — so you don't rebuild the plumbing every time. It gives you reusable building blocks to assemble apps quickly.`,
  analogy: `Like LEGO for AI apps. Instead of moulding every brick yourself, you snap together ready-made pieces: a prompt brick, a memory brick, a tool brick.`,
  points: [`It standardises prompts, model calls, memory and tool integrations.`, `You compose these blocks into "chains" — sequences that pass output to the next step.`, `Great for getting started fast; many teams later move heavier logic to LangGraph.`],
  quiz: [
    { q:`What is LangChain?`, options:[`A toolkit of reusable blocks to build LLM apps`,`A database`,`A phone app`,`A GPU`], answer:0, why:`It provides standard components so you don't rebuild plumbing.` },
    { q:`A "chain" is...`, options:[`A sequence where each step feeds the next`,`A type of password`,`A blockchain coin`,`A CSS rule`], answer:0, why:`Chains link steps so outputs flow forward.` },
    { q:`LangChain helps you avoid...`, options:[`Rebuilding prompt/memory/tool plumbing every time`,`Writing any code`,`Using models`,`The internet`], answer:0, why:`Reusable components save repetitive setup.` },
    { q:`For complex, looping agent logic many teams use...`, options:[`LangGraph`,`Excel`,`Photoshop`,`Notepad`], answer:0, why:`LangGraph handles stateful, cyclic agent flows.` },
  ],
},
"a-langgraph": {
  eli10: `LangGraph lets you build agents as a graph: nodes are steps, edges are the paths between them, and it remembers state as it goes. Crucially it allows loops — an agent can think, act, check, and try again — which simple chains can't.`,
  analogy: `A board game with a flowchart: each square is an action, arrows decide where you go next, and you can loop back to "roll again" until you win. Your progress (state) is tracked the whole time.`,
  points: [`Nodes = steps, edges = transitions, with shared state passed along.`, `Supports cycles, so agents can retry and self-correct.`, `Most AI-Engineer job posts specifically ask for LangGraph — it's a high-value skill.`],
  quiz: [
    { q:`What does LangGraph add over a simple chain?`, options:[`Loops/cycles and tracked state so agents can retry`,`Bigger fonts`,`Cheaper tokens`,`Free hosting`], answer:0, why:`Graphs allow cyclic, stateful flows that chains can't express.` },
    { q:`In LangGraph, nodes represent...`, options:[`Steps/actions in the agent`,`Database rows`,`Colours`,`Users`], answer:0, why:`Nodes are units of work; edges connect them.` },
    { q:`Why is "state" important in an agent graph?`, options:[`It remembers progress and data as the agent moves`,`It picks fonts`,`It hosts the site`,`It is unused`], answer:0, why:`Shared state carries information between nodes.` },
    { q:`Why learn LangGraph specifically?`, options:[`Job descriptions explicitly ask for it`,`It's the only language`,`It replaces Python`,`It's a game`], answer:0, why:`It's named directly in the AI Engineer roles you're targeting.` },
  ],
},
"a-crewai": {
  eli10: `CrewAI builds teams of AI agents that each have a role (researcher, writer, reviewer) and work together on a goal. You assign roles and tasks; the "crew" collaborates to produce the result.`,
  analogy: `Like running a small newsroom: one agent reports, one writes, one edits. Each knows its job, and together they ship the article.`,
  points: [`Define agents with a role, goal and backstory, plus tasks to complete.`, `Agents can hand work to each other, mimicking a real team.`, `Good for multi-step jobs that split naturally into specialised roles.`],
  quiz: [
    { q:`CrewAI is built around...`, options:[`Multiple role-based agents collaborating`,`One giant prompt`,`A spreadsheet`,`A single function`], answer:0, why:`CrewAI orchestrates a team of specialised agents.` },
    { q:`Each CrewAI agent typically has...`, options:[`A role, goal and tasks`,`A phone number`,`A bank account`,`A logo`], answer:0, why:`You define agents by role/goal and give them tasks.` },
    { q:`CrewAI fits problems that...`, options:[`Split naturally into specialised steps/roles`,`Need no thinking`,`Are pure CSS`,`Involve no text`], answer:0, why:`Role division works best when tasks are separable.` },
    { q:`Agents in a crew can...`, options:[`Hand work to one another like a team`,`Only work alone`,`Never communicate`,`Delete each other`], answer:0, why:`Collaboration/hand-off is the core idea.` },
  ],
},
"a-autogen": {
  eli10: `AutoGen (Microsoft) and Semantic Kernel are other frameworks for building agents and multi-agent chats. You don't need to master all of them — but knowing they exist and roughly how they differ makes you sound experienced and helps you pick the right one.`,
  analogy: `Like knowing there are several brands of power tools. You mainly use one, but recognising the others means you can grab whatever the job (or employer) already uses.`,
  points: [`AutoGen focuses on conversations between multiple agents.`, `Semantic Kernel (C#/Python) integrates AI into existing apps with "skills" and planners.`, `The concepts transfer — learn one deeply, recognise the rest.`],
  quiz: [
    { q:`AutoGen is known for...`, options:[`Multi-agent conversations`,`Photo editing`,`Spreadsheets`,`Video games`], answer:0, why:`AutoGen orchestrates agents talking to each other.` },
    { q:`Semantic Kernel helps you...`, options:[`Integrate AI into existing applications`,`Mine bitcoin`,`Design logos`,`Host videos`], answer:0, why:`SK embeds AI skills/planners into apps.` },
    { q:`Do you need to master every framework?`, options:[`No — learn one deeply, recognise the others`,`Yes, all at expert level`,`None matter`,`Only the oldest`], answer:0, why:`Concepts transfer; depth in one is enough to adapt.` },
    { q:`Knowing multiple frameworks helps because...`, options:[`You can use whatever an employer already has`,`It doubles token cost`,`It deletes bugs`,`It's required by law`], answer:0, why:`Flexibility matches you to the team's stack.` },
  ],
},
"a-patterns": {
  eli10: `Multi-agent patterns are common shapes for organising agents. Two key ones: planner→executor (one agent makes a plan, another carries it out) and supervisor (a boss agent routes work to specialist workers).`,
  analogy: `A construction site: the architect (planner) draws the plan, the builders (executors) build it, and the site manager (supervisor) decides who does what next.`,
  points: [`Planner/executor splits "decide" from "do" for clearer, more reliable agents.`, `A supervisor agent routes tasks to the right specialist and combines results.`, `Choosing the right pattern keeps complex systems understandable and debuggable.`],
  quiz: [
    { q:`The planner/executor pattern separates...`, options:[`Deciding what to do from actually doing it`,`Front-end from CSS`,`Two databases`,`Cost from speed`], answer:0, why:`One agent plans, another executes — clearer responsibility.` },
    { q:`A supervisor agent's job is to...`, options:[`Route tasks to specialist agents and combine results`,`Write CSS`,`Store passwords`,`Host the site`], answer:0, why:`The supervisor orchestrates and delegates.` },
    { q:`Why use known patterns?`, options:[`They keep complex systems understandable and debuggable`,`They look fancy`,`They are required syntax`,`They lower token price`], answer:0, why:`Patterns bring structure and maintainability.` },
    { q:`"Executor" agents...`, options:[`Carry out the steps of the plan`,`Only make plans`,`Delete data`,`Pick fonts`], answer:0, why:`Executors do the concrete work.` },
  ],
},
"a-memory": {
  eli10: `Agents need memory. Short-term memory is the current conversation; long-term memory is facts saved and recalled later (often stored in a vector database). Without memory an agent forgets everything between turns.`,
  analogy: `Short-term memory is what you're holding in your head right now; long-term memory is your notebook you flip back to. Agents need both.`,
  points: [`Short-term = recent messages kept in the context window.`, `Long-term = important facts saved externally and retrieved when relevant.`, `Memory makes agents feel consistent and personalised across sessions.`],
  quiz: [
    { q:`Short-term memory in an agent is...`, options:[`The current conversation in the context window`,`A hard drive`,`The CPU`,`A printer`], answer:0, why:`Short-term memory is the live conversation context.` },
    { q:`Long-term memory is usually stored in...`, options:[`An external store like a vector database`,`The screen`,`A CSS file`,`The mouse`], answer:0, why:`Facts are persisted externally and retrieved later.` },
    { q:`Without memory, an agent will...`, options:[`Forget everything between turns`,`Run faster forever`,`Cost nothing`,`Never make mistakes`], answer:0, why:`No memory means no continuity.` },
    { q:`Memory makes agents feel...`, options:[`Consistent and personalised across sessions`,`Slower and random`,`Invisible`,`Offline`], answer:0, why:`Recall enables personalisation and consistency.` },
  ],
},

/* ===== RAG & VECTOR DBs ===== */
"r-embed": {
  eli10: `An embedding turns a piece of text into a list of numbers that captures its meaning. Texts with similar meaning get similar numbers, so a computer can measure how related two things are — even if they use different words.`,
  analogy: `Like giving every sentence GPS coordinates of meaning. "Dog" and "puppy" land close together on the map; "dog" and "spaceship" land far apart.`,
  points: [`Embeddings = numeric vectors representing meaning.`, `Similar meaning → vectors that are close together.`, `They power semantic search, recommendations, and RAG.`],
  quiz: [
    { q:`An embedding is...`, options:[`A list of numbers capturing a text's meaning`,`A picture file`,`A password`,`A web page`], answer:0, why:`Embeddings are vectors that encode meaning.` },
    { q:`Two texts with similar meaning have embeddings that are...`, options:[`Close together`,`Far apart`,`Always identical`,`Always zero`], answer:0, why:`Closeness in vector space reflects semantic similarity.` },
    { q:`Embeddings let search match by...`, options:[`Meaning, even with different words`,`Exact spelling only`,`File size`,`Colour`], answer:0, why:`Semantic search finds related meaning, not just keywords.` },
    { q:`Embeddings are a building block of...`, options:[`RAG and semantic search`,`Image compression`,`Video editing`,`Printing`], answer:0, why:`RAG relies on embeddings to find relevant text.` },
  ],
},
"r-chunk": {
  eli10: `Before you can search your documents, you break them into bite-size chunks and store each chunk's embedding. Good chunking — sensible sizes with a little overlap — makes retrieval accurate; bad chunking returns half-thoughts.`,
  analogy: `Like cutting a book into index cards. Too big and a card holds three unrelated ideas; too small and a sentence loses its context. The right size makes finding the right card easy.`,
  points: [`Split documents into chunks (e.g. a few hundred tokens) with slight overlap.`, `Each chunk is embedded and stored for later search.`, `Chunk size and overlap strongly affect answer quality — tune them.`],
  quiz: [
    { q:`Why chunk documents?`, options:[`So you can embed and retrieve focused, relevant pieces`,`To delete them`,`To make them bigger`,`To change fonts`], answer:0, why:`Chunks are the searchable units in RAG.` },
    { q:`A little overlap between chunks helps...`, options:[`Keep context from being cut mid-thought`,`Double the cost only`,`Hide data`,`Slow search`], answer:0, why:`Overlap preserves context across chunk boundaries.` },
    { q:`Chunks that are too big tend to...`, options:[`Mix unrelated ideas and hurt retrieval`,`Always be best`,`Cost nothing`,`Be more accurate`], answer:0, why:`Oversized chunks dilute relevance.` },
    { q:`Chunk size and overlap are...`, options:[`Tunable settings that affect answer quality`,`Fixed forever`,`Irrelevant`,`Set by the model`], answer:0, why:`You tune them to improve retrieval.` },
  ],
},
"r-pgvector": {
  eli10: `pgvector is an add-on for the PostgreSQL database that lets it store embeddings and find the nearest (most similar) ones. It means you can do AI semantic search inside a normal database you may already use.`,
  analogy: `Like adding a "find similar" superpower to a filing cabinet you already own — no need to buy a whole new cabinet.`,
  points: [`pgvector adds a vector column type and similarity search to Postgres.`, `Great when you already run Postgres and want to avoid extra services.`, `You store embeddings, then query "nearest neighbours" to a search vector.`],
  quiz: [
    { q:`pgvector adds vector search to...`, options:[`PostgreSQL`,`Photoshop`,`Gmail`,`Windows`], answer:0, why:`It's a Postgres extension for embeddings.` },
    { q:`Its main appeal is...`, options:[`Doing semantic search in a database you may already run`,`Faster typing`,`Free GPUs`,`Better fonts`], answer:0, why:`No new service needed if you already use Postgres.` },
    { q:`A vector query finds...`, options:[`The nearest (most similar) embeddings`,`The largest file`,`The oldest row`,`Random data`], answer:0, why:`Nearest-neighbour search returns closest meanings.` },
    { q:`pgvector stores embeddings as...`, options:[`A special vector column in a table`,`Images`,`Emails`,`PDFs only`], answer:0, why:`It introduces a vector data type/column.` },
  ],
},
"r-vdb": {
  eli10: `Pinecone, Qdrant and Weaviate are dedicated vector databases — built only for storing embeddings and searching them fast at large scale. You use one when you have lots of data and need speed and reliability.`,
  analogy: `pgvector is a Swiss-army knife (handy, multi-purpose). A dedicated vector DB is a specialised power tool — faster and built for one job at big scale.`,
  points: [`Purpose-built for fast similarity search over millions of vectors.`, `Pinecone is managed/hosted; Qdrant and Weaviate can be self-hosted or cloud.`, `Choose dedicated DBs for scale, speed and features like filtering.`],
  quiz: [
    { q:`Pinecone, Qdrant and Weaviate are...`, options:[`Dedicated vector databases`,`Web browsers`,`Programming languages`,`Email apps`], answer:0, why:`They specialise in storing and searching embeddings.` },
    { q:`You'd pick a dedicated vector DB when...`, options:[`You need speed and scale over lots of vectors`,`You have three rows of data`,`You hate databases`,`You only need CSS`], answer:0, why:`They shine at large-scale, fast similarity search.` },
    { q:`Pinecone is typically...`, options:[`A managed/hosted service`,`A desktop game`,`A spreadsheet`,`A printer driver`], answer:0, why:`Pinecone is a managed vector database.` },
    { q:`Compared to pgvector, dedicated DBs are...`, options:[`More specialised and scalable for vector search`,`Always worse`,`Identical`,`Unusable`], answer:0, why:`They trade generality for vector-search performance.` },
  ],
},
"r-pipeline": {
  eli10: `RAG (Retrieval-Augmented Generation) is the recipe: when a user asks something, you retrieve the most relevant chunks from your data, then give them to the model so it answers using your facts instead of guessing.`,
  analogy: `Open-book exam. Instead of forcing the model to memorise everything, you let it look up the right pages first, then write the answer from them.`,
  points: [`Steps: embed the question → retrieve top matching chunks → feed them + question to the model → generate the answer.`, `RAG reduces hallucinations by grounding answers in real sources.`, `It's how agents safely use private/company knowledge.`],
  quiz: [
    { q:`RAG stands for the idea of...`, options:[`Retrieve relevant data, then generate the answer from it`,`Randomly answer guesses`,`Resize all graphics`,`Run a game`], answer:0, why:`Retrieval-Augmented Generation grounds answers in retrieved text.` },
    { q:`The main benefit of RAG is...`, options:[`Fewer hallucinations — answers grounded in real sources`,`Bigger fonts`,`Free hosting`,`Faster typing`], answer:0, why:`Grounding in retrieved facts improves accuracy.` },
    { q:`The first step when a question arrives is to...`, options:[`Find the most relevant chunks`,`Delete the database`,`Reboot the server`,`Email the user`], answer:0, why:`Retrieval comes before generation.` },
    { q:`RAG lets agents safely use...`, options:[`Private/company knowledge`,`Only public memes`,`No data at all`,`Just images`], answer:0, why:`RAG injects your own documents into the answer.` },
  ],
},
"r-rerank": {
  eli10: `Sometimes the first search results aren't perfectly ordered. A reranker re-scores the retrieved chunks so the truly best ones go to the top before the model reads them — boosting answer quality.`,
  analogy: `Search hands you a shortlist; the reranker is a picky judge who re-sorts the shortlist so the gold-medal answer is first.`,
  points: [`Retrieve broadly, then rerank to put the most relevant chunks first.`, `Better ordering → the model sees the best context → better answers.`, `A common quality upgrade when plain retrieval feels "almost right".`],
  quiz: [
    { q:`A reranker's job is to...`, options:[`Re-order retrieved chunks so the best are first`,`Delete results`,`Translate text`,`Host the app`], answer:0, why:`Reranking improves the ordering of candidates.` },
    { q:`Why rerank at all?`, options:[`First-pass retrieval isn't always perfectly ordered`,`To slow things down`,`Because it's free`,`To change colours`], answer:0, why:`It refines relevance beyond the initial search.` },
    { q:`Better-ordered context leads to...`, options:[`Higher-quality model answers`,`Larger files`,`More bugs`,`Nothing`], answer:0, why:`The model benefits from seeing the best chunks first.` },
    { q:`A typical RAG quality upgrade is...`, options:[`Add reranking after retrieval`,`Remove retrieval`,`Use no model`,`Disable embeddings`], answer:0, why:`Reranking is a common, effective improvement.` },
  ],
},

/* ===== AUTOMATION ===== */
"n-n8n": {
  eli10: `n8n is a visual automation tool: you drag nodes onto a canvas and connect them to build workflows — "when X happens, do Y, then Z" — often without much code. It's great for wiring apps and AI together.`,
  analogy: `Like domino runs you design by hand: one event tips the next. A new email tips "summarise with AI" which tips "save to sheet" which tips "send WhatsApp".`,
  points: [`Workflows are built from connected nodes (triggers + actions).`, `A webhook node lets other apps kick off a workflow instantly.`, `n8n can be self-hosted and includes AI nodes for LLM steps.`],
  quiz: [
    { q:`n8n lets you build automations by...`, options:[`Connecting visual nodes into workflows`,`Writing assembly code only`,`Drawing in Photoshop`,`Editing video`], answer:0, why:`It's a node-based visual workflow builder.` },
    { q:`A workflow usually starts with a...`, options:[`Trigger (e.g. a webhook or schedule)`,`Footer`,`Logo`,`Password`], answer:0, why:`Triggers start the chain of actions.` },
    { q:`A webhook node is used to...`, options:[`Let another app start the workflow instantly`,`Print pages`,`Pick fonts`,`Store images`], answer:0, why:`Webhooks receive external events to trigger flows.` },
    { q:`n8n is appealing because it...`, options:[`Can be self-hosted and includes AI nodes`,`Only runs offline forever`,`Needs no logic`,`Is a database`], answer:0, why:`Self-hosting + AI nodes make it flexible for AI automation.` },
  ],
},
"n-whatsapp": {
  eli10: `WhatsApp automation means your software can send and receive WhatsApp messages automatically — for support bots, alerts, or lead capture. You use the WhatsApp Cloud API (Meta) or a provider like Twilio.`,
  analogy: `Like giving your business a tireless receptionist on WhatsApp who answers instantly, day and night, and passes tricky cases to a human.`,
  points: [`The WhatsApp Cloud API (or Twilio) sends/receives messages programmatically.`, `Incoming messages arrive via a webhook your server handles.`, `Pair it with an LLM to auto-reply, qualify leads, or trigger workflows.`],
  quiz: [
    { q:`To send WhatsApp messages from code you use...`, options:[`The WhatsApp Cloud API or a provider like Twilio`,`A fax machine`,`Photoshop`,`A spreadsheet`], answer:0, why:`Meta's Cloud API or Twilio enable programmatic messaging.` },
    { q:`Incoming WhatsApp messages reach your app via...`, options:[`A webhook`,`A printout`,`A phone call`,`A CSS file`], answer:0, why:`Webhooks deliver inbound events to your server.` },
    { q:`A common WhatsApp + AI use case is...`, options:[`Auto-replying and capturing leads`,`Editing photos`,`Mining crypto`,`Rendering 3D`], answer:0, why:`Support/lead bots are the classic pairing.` },
    { q:`The benefit of automating WhatsApp is...`, options:[`Instant 24/7 responses with human hand-off when needed`,`Slower replies`,`No replies`,`Random replies`], answer:0, why:`Always-on responsiveness with escalation is the value.` },
  ],
},
"n-makezap": {
  eli10: `Make (formerly Integromat) and Zapier are no-code automation services in the cloud. They connect popular apps with simple "if this, then that" recipes — fast to set up, no server to run.`,
  analogy: `Like hiring a courier service between your apps: tell them "when a form is filled, add a row to the sheet and DM me", and they handle the running around.`,
  points: [`Hosted, no-code: great for quick glue between SaaS apps.`, `Zapier is the most app-connected; Make offers more visual, complex flows.`, `For heavier logic or self-hosting, teams often prefer n8n.`],
  quiz: [
    { q:`Make and Zapier are...`, options:[`No-code cloud automation tools`,`Programming languages`,`Databases`,`Browsers`], answer:0, why:`They connect apps with no-code recipes.` },
    { q:`Their big advantage is...`, options:[`Quick setup with no server to manage`,`Requiring deep coding`,`Needing GPUs`,`Being offline only`], answer:0, why:`Hosted no-code means fast, maintenance-light automations.` },
    { q:`Compared to n8n, Make/Zapier are...`, options:[`More no-code and hosted, less self-hostable`,`Identical`,`Always cheaper`,`Unusable`], answer:0, why:`n8n is the self-hostable, code-friendly alternative.` },
    { q:`A typical recipe looks like...`, options:[`"When this happens, do that"`,`A SQL migration`,`A Dockerfile`,`A CSS reset`], answer:0, why:`Trigger→action is the core pattern.` },
  ],
},
"n-api": {
  eli10: `API integration is connecting two systems so they share data. You call an API over the web (usually REST), prove who you are (authentication), and often receive events back via webhooks.`,
  analogy: `Like plugging appliances into the same power strip and wiring. REST is the standard plug shape, auth is the key that turns it on, and webhooks are the doorbell that rings when something happens.`,
  points: [`REST APIs use simple web requests (GET/POST) returning JSON.`, `Authentication (API keys, OAuth tokens) proves you're allowed in.`, `Webhooks push events to you, so you react instantly instead of polling.`],
  quiz: [
    { q:`REST APIs usually return data as...`, options:[`JSON`,`MP3`,`PDF only`,`Images only`], answer:0, why:`JSON is the common REST response format.` },
    { q:`Authentication exists to...`, options:[`Prove you're allowed to use the API`,`Make it slower`,`Pick colours`,`Store files`], answer:0, why:`Auth controls and verifies access.` },
    { q:`A webhook is...`, options:[`The API pushing an event to you when something happens`,`A type of font`,`A database index`,`A GPU`], answer:0, why:`Webhooks notify you of events in real time.` },
    { q:`Polling vs webhooks: webhooks are better because...`, options:[`You get events instantly instead of repeatedly asking`,`They never work`,`They cost more always`,`They need no internet`], answer:0, why:`Push beats constant polling for timeliness and efficiency.` },
  ],
},
"n-aiflow": {
  eli10: `This is the payoff: putting an LLM step inside an automation. A workflow catches an event, sends data to a model to summarise/classify/draft, then acts on the result — turning dumb automations into smart ones.`,
  analogy: `Adding a brain to the assembly line. The conveyor belt (workflow) now has a clever inspector (LLM) who reads each item and decides what happens next.`,
  points: [`Use an AI node to summarise, classify, extract, or draft inside a flow.`, `Feed the model's output to the next step (email, database, message).`, `This is exactly what "AI automation" jobs are asking you to build.`],
  quiz: [
    { q:`Adding an LLM step to a workflow lets it...`, options:[`Summarise, classify or draft, then act on the result`,`Run without electricity`,`Avoid the internet`,`Delete itself`], answer:0, why:`The model adds intelligence mid-flow.` },
    { q:`In an AI automation, the model's output usually...`, options:[`Feeds the next step (email, DB, message)`,`Is thrown away`,`Stops everything`,`Prints on paper`], answer:0, why:`Downstream nodes act on the model's result.` },
    { q:`"AI automation engineer" jobs mainly want you to...`, options:[`Build smart workflows mixing AI with app integrations`,`Only design logos`,`Write novels`,`Fix printers`], answer:0, why:`That's exactly the role in the job posts.` },
    { q:`An AI node inside n8n could...`, options:[`Classify an incoming email's intent`,`Replace the database`,`Host the server`,`Style the page`], answer:0, why:`Classification/summarisation are typical AI-node tasks.` },
  ],
},

/* ===== MCP ===== */
"m-what": {
  eli10: `MCP (Model Context Protocol) is an open standard for connecting AI models to tools and data in a consistent way. Instead of custom-wiring every tool to every app, MCP gives one common "plug" everyone can use.`,
  analogy: `Like USB-C for AI. Before, every device had its own charger; USB-C made one universal port. MCP is that universal port between models and tools.`,
  points: [`MCP standardises how models access external tools, data and prompts.`, `Build a tool once as an MCP server and any MCP-aware app can use it.`, `It's newer and high-value — most candidates haven't learned it yet.`],
  quiz: [
    { q:`MCP is best described as...`, options:[`An open standard connecting models to tools/data`,`A new programming language`,`A database engine`,`A GPU`], answer:0, why:`MCP is a shared protocol for tool/data access.` },
    { q:`A good analogy for MCP is...`, options:[`USB-C — one universal port`,`A locked safe`,`A paper map`,`A light bulb`], answer:0, why:`It's a universal connector between models and tools.` },
    { q:`Build a tool as an MCP server once and...`, options:[`Any MCP-aware app can reuse it`,`Only you can ever use it`,`It stops working`,`It needs rewriting per app`], answer:0, why:`Standardisation enables reuse across apps.` },
    { q:`Learning MCP is valuable because...`, options:[`It's new and most candidates don't know it yet`,`It's obsolete`,`It's banned`,`It replaces Python`], answer:0, why:`Early skill in MCP is a differentiator.` },
  ],
},
"m-arch": {
  eli10: `MCP has two sides: a client (inside the AI app, like Claude) and a server (which exposes tools, resources, and prompts). The client asks the server what it offers and calls those capabilities when needed.`,
  analogy: `A restaurant: the client is the customer, the server (yes, literally) brings the menu of tools and prompts, and the customer orders what they need.`,
  points: [`Client lives in the AI app; server exposes capabilities.`, `Servers offer tools (actions), resources (data), and prompts (templates).`, `The client discovers and calls these over the MCP protocol.`],
  quiz: [
    { q:`In MCP, the server exposes...`, options:[`Tools, resources and prompts`,`Only images`,`The CPU`,`The keyboard`], answer:0, why:`Servers advertise tools, data resources and prompt templates.` },
    { q:`The MCP client lives...`, options:[`Inside the AI application`,`On the moon`,`In the printer`,`Nowhere`], answer:0, why:`The client is part of the AI app/host.` },
    { q:`"Resources" in MCP usually mean...`, options:[`Data the model can read`,`Money`,`Staff`,`Electricity`], answer:0, why:`Resources are readable data sources.` },
    { q:`The client first needs to...`, options:[`Discover what the server offers`,`Delete the server`,`Reboot`,`Pay a fee`], answer:0, why:`Discovery lists available capabilities before use.` },
  ],
},
"m-build": {
  eli10: `Building an MCP server means writing a small program that exposes your own tools (functions) so an AI like Claude can call them. You declare each tool's name, description and inputs, and implement what it does.`,
  analogy: `You're building a vending machine for the AI: you stock it with buttons (tools), label each clearly, and wire each button to do something real when pressed.`,
  points: [`Define tools with clear names, descriptions and input schemas.`, `Implement the logic and return results in the MCP format.`, `Then connect it to an MCP-aware client and watch the model use your tools.`],
  quiz: [
    { q:`An MCP server you build exposes...`, options:[`Your own tools/functions for an AI to call`,`A new model`,`A web browser`,`A font pack`], answer:0, why:`You implement tools the client can invoke.` },
    { q:`Each tool needs...`, options:[`A name, description and input schema`,`A photo`,`A password`,`A logo`], answer:0, why:`Clear schemas let the model use tools correctly.` },
    { q:`After building the server you...`, options:[`Connect it to an MCP-aware client to use it`,`Delete it`,`Print it`,`Frame it`], answer:0, why:`A client must connect to call the tools.` },
    { q:`Good tool descriptions matter because...`, options:[`They help the model choose the right tool`,`They change colours`,`They reduce file size`,`They are decorative`], answer:0, why:`The model relies on descriptions to pick tools.` },
  ],
},
"m-connect": {
  eli10: `The finale: connect your MCP server to an agent so it actually uses your tools end-to-end. The agent discovers your tools, calls them during a task, and weaves the results into its work — extending what it can do.`,
  analogy: `Plugging your custom gadget into the AI's toolbelt and watching it reach for your gadget exactly when the job needs it.`,
  points: [`Register the server with an MCP-aware client/agent.`, `The agent discovers and calls your tools as part of solving tasks.`, `End-to-end MCP integration is a standout portfolio piece.`],
  quiz: [
    { q:`Connecting MCP to an agent means the agent can...`, options:[`Discover and call your tools during tasks`,`Only chat with no tools`,`Delete your code`,`Run offline games`], answer:0, why:`The agent uses your MCP tools to extend its abilities.` },
    { q:`First you must...`, options:[`Register the server with the client/agent`,`Print the server`,`Email Anthropic`,`Buy a domain`], answer:0, why:`The client needs to know about the server to use it.` },
    { q:`End-to-end MCP integration is valuable as...`, options:[`A standout portfolio project`,`A waste of time`,`A CSS trick`,`A spreadsheet`], answer:0, why:`Few candidates can demo a working MCP integration.` },
    { q:`During a task the agent will...`, options:[`Call your tools when relevant and use the results`,`Ignore all tools`,`Crash`,`Change fonts`], answer:0, why:`Tools are invoked as needed and results fed back.` },
  ],
},

/* ===== PRODUCTION ===== */
"p-deploy": {
  eli10: `Deploying means putting your LLM-powered app online so others can use it. You take your FastAPI service, run it on a cloud host, and give it a public URL — moving from "runs on my laptop" to "live on the internet".`,
  analogy: `Like moving your home-cooked dish from your kitchen to a real restaurant where anyone can order it.`,
  points: [`Wrap your model logic in an API (e.g. FastAPI), then host it.`, `Containers (Docker) make deploys consistent across hosts.`, `You get a public URL others (and front-ends) can call.`],
  quiz: [
    { q:`Deploying your app means...`, options:[`Putting it online with a public URL for others to use`,`Deleting it`,`Keeping it only on your laptop`,`Printing it`], answer:0, why:`Deployment makes the app publicly accessible.` },
    { q:`A common way to serve an LLM app is...`, options:[`Wrap it in a FastAPI service and host it`,`Email the code`,`Put it in a Word doc`,`Screenshot it`], answer:0, why:`An API service is the standard delivery method.` },
    { q:`Docker helps deployment by...`, options:[`Making the environment consistent across hosts`,`Writing your code`,`Buying servers`,`Designing logos`], answer:0, why:`Containers remove "works on my machine" issues.` },
    { q:`After deploying you receive...`, options:[`A public URL to call the app`,`A paper certificate`,`A new laptop`,`Nothing usable`], answer:0, why:`Hosting exposes the service at a URL.` },
  ],
},
"p-cloud": {
  eli10: `Cloud platforms (AWS, Azure, GCP) rent you computers, storage, and services over the internet so you don't buy your own servers. You'll use them to host apps, store data, and sometimes run models.`,
  analogy: `Renting an apartment instead of building a house. You get space and utilities instantly, pay for what you use, and scale up or down anytime.`,
  points: [`The big three: AWS, Azure, Google Cloud (GCP).`, `Core services: compute (run code), storage (keep files), databases.`, `Pay-as-you-go and scalable — start small, grow as needed.`],
  quiz: [
    { q:`Cloud platforms let you...`, options:[`Rent compute, storage and services on demand`,`Only print documents`,`Avoid the internet`,`Write novels`], answer:0, why:`You rent infrastructure instead of owning it.` },
    { q:`The "big three" clouds are...`, options:[`AWS, Azure, GCP`,`Word, Excel, PowerPoint`,`HTML, CSS, JS`,`Cat, Dog, Fish`], answer:0, why:`AWS, Microsoft Azure and Google Cloud lead the market.` },
    { q:`Cloud pricing is usually...`, options:[`Pay-as-you-go, scalable`,`One huge upfront fee only`,`Always free`,`Per printed page`], answer:0, why:`You pay for what you use and scale flexibly.` },
    { q:`"Compute" in the cloud means...`, options:[`Running your code/programs`,`Storing photos`,`A font`,`A password`], answer:0, why:`Compute services execute your applications.` },
  ],
},
"p-cicd": {
  eli10: `CI/CD automates testing and shipping. CI (continuous integration) runs your tests automatically when you push code; CD (continuous delivery/deployment) automatically deploys it when tests pass. Tools like GitHub Actions handle this.`,
  analogy: `A robot quality-checker on a conveyor belt: every time you add a part (push code), it inspects it, and if it passes, sends it straight to the shop shelf (production).`,
  points: [`CI = auto-run tests on every push to catch breakage early.`, `CD = auto-deploy when checks pass, so releases are fast and safe.`, `GitHub Actions is a popular, free-to-start CI/CD tool.`],
  quiz: [
    { q:`CI (continuous integration) mainly...`, options:[`Runs tests automatically when you push code`,`Designs logos`,`Stores passwords`,`Buys servers`], answer:0, why:`CI catches problems early by auto-testing pushes.` },
    { q:`CD (continuous delivery/deployment) does...`, options:[`Automatically deploys when checks pass`,`Deletes the repo`,`Writes the README`,`Picks fonts`], answer:0, why:`CD ships changes automatically after passing tests.` },
    { q:`A popular CI/CD tool is...`, options:[`GitHub Actions`,`Photoshop`,`Excel`,`Notepad`], answer:0, why:`GitHub Actions automates build/test/deploy.` },
    { q:`The benefit of CI/CD is...`, options:[`Faster, safer releases with fewer manual mistakes`,`Slower releases`,`More typos`,`No testing`], answer:0, why:`Automation reduces human error and speeds delivery.` },
  ],
},
"p-observe": {
  eli10: `Observability means watching your AI system in production: tracking quality, latency (speed), cost, and errors, and tracing what an agent did step by step. You can't improve what you can't see.`,
  analogy: `A car dashboard for your AI: speedometer (latency), fuel gauge (cost), warning lights (errors) — so you notice trouble before passengers do.`,
  points: [`Track latency, cost, quality and failures for every request.`, `Tracing shows each step an agent took — vital for debugging.`, `Tools like LangSmith help log and inspect LLM/agent runs.`],
  quiz: [
    { q:`Observability is about...`, options:[`Watching quality, speed, cost and errors in production`,`Choosing colours`,`Writing prompts`,`Buying GPUs`], answer:0, why:`You monitor the system to keep it healthy.` },
    { q:`"Latency" means...`, options:[`How long a response takes`,`How much it costs`,`How pretty it is`,`How big the file is`], answer:0, why:`Latency is response time/speed.` },
    { q:`Tracing an agent run helps you...`, options:[`See each step it took, to debug problems`,`Delete logs`,`Change fonts`,`Host the site`], answer:0, why:`Step-by-step traces reveal where things go wrong.` },
    { q:`A tool for inspecting LLM/agent runs is...`, options:[`LangSmith`,`Photoshop`,`Excel`,`WordPad`], answer:0, why:`LangSmith provides tracing and evaluation for LLM apps.` },
  ],
},
"p-guard": {
  eli10: `Guardrails are safety rules around your AI: checking inputs and outputs, blocking harmful or off-topic content, and limiting what tools can do. They keep your system safe, on-brand, and out of trouble.`,
  analogy: `Bumpers on a bowling lane: the ball (the AI) can still play freely, but the bumpers stop it from going into the gutter.`,
  points: [`Validate and filter both user input and model output.`, `Set limits on tools and actions (e.g. spend caps, allowed domains).`, `Moderation blocks unsafe content before it reaches users.`],
  quiz: [
    { q:`Guardrails exist to...`, options:[`Keep the AI safe, on-topic and within limits`,`Make it slower for fun`,`Choose fonts`,`Increase cost`], answer:0, why:`They constrain behaviour to safe, intended bounds.` },
    { q:`A guardrail might check...`, options:[`Inputs and outputs for unsafe or off-topic content`,`The weather`,`Your battery`,`The time zone`], answer:0, why:`Validation/moderation screen content both ways.` },
    { q:`Limiting what a tool can do (e.g. spend caps) is...`, options:[`A sensible safety guardrail`,`Pointless`,`Illegal`,`A font setting`], answer:0, why:`Action limits prevent costly or dangerous mistakes.` },
    { q:`A bowling analogy fits because guardrails...`, options:[`Allow free play but prevent the worst outcomes`,`Stop all play`,`Delete the ball`,`Cost money per throw`], answer:0, why:`They bound behaviour without blocking normal use.` },
  ],
},
"p-hitl": {
  eli10: `Human-in-the-loop (HITL) means a person reviews or approves the AI's important actions before they happen. For risky or high-value steps, the agent pauses and asks a human to confirm.`,
  analogy: `A learner driver with an instructor who can grab the wheel. The student drives, but for tricky junctions the instructor approves the move.`,
  points: [`Insert approval steps before risky/expensive actions.`, `Humans catch mistakes the model would miss and build trust.`, `Balance autonomy with oversight based on how risky the action is.`],
  quiz: [
    { q:`Human-in-the-loop means...`, options:[`A person approves/reviews important AI actions`,`No humans ever involved`,`The AI hires people`,`Only humans, no AI`], answer:0, why:`HITL adds human checkpoints for key actions.` },
    { q:`HITL is most important for...`, options:[`Risky or high-value actions`,`Changing a font`,`Saying hello`,`Loading a page`], answer:0, why:`Oversight matters most where mistakes are costly.` },
    { q:`A benefit of HITL is...`, options:[`Catching mistakes and building trust`,`Slowing everything pointlessly`,`Removing accountability`,`Hiding errors`], answer:0, why:`Human review improves safety and confidence.` },
    { q:`The right amount of oversight depends on...`, options:[`How risky the action is`,`The day of the week`,`The font`,`The colour scheme`], answer:0, why:`Higher risk warrants more human checkpoints.` },
  ],
},
"p-eval": {
  eli10: `Evaluation means testing how good your AI is, with real examples and scores — not just vibes. You build a test set of inputs and expected results, then measure accuracy so you know if changes help or hurt.`,
  analogy: `Giving your AI regular exams. Without a marked test, you can't tell if your "improvement" actually made it smarter or dumber.`,
  points: [`Create a test set of representative inputs with known good answers.`, `Score outputs (exact match, rubric, or even an LLM judge).`, `Re-run evals after changes to prevent silent regressions.`],
  quiz: [
    { q:`Evaluation is about...`, options:[`Measuring AI quality with tests and scores`,`Picking colours`,`Buying GPUs`,`Writing logos`], answer:0, why:`Evals quantify performance objectively.` },
    { q:`A test set contains...`, options:[`Representative inputs with known good outputs`,`Random images`,`Your passwords`,`Fonts`], answer:0, why:`Known-answer examples let you score the system.` },
    { q:`Why re-run evals after changes?`, options:[`To catch regressions where quality silently drops`,`To waste time`,`To change fonts`,`To delete data`], answer:0, why:`Re-evaluation guards against unnoticed quality loss.` },
    { q:`One way to score open-ended answers is...`, options:[`Use a rubric or an LLM judge`,`Guess`,`Flip a coin`,`Ignore them`], answer:0, why:`Rubrics or model-as-judge handle subjective outputs.` },
  ],
},

/* ===== PRESENT & GET HIRED ===== */
"g-readme": {
  eli10: `A great README is the front door to each project. It quickly tells a recruiter what the project does, shows a demo or screenshot, lists the tech, and explains how to run it. A clear README can matter more than the code itself.`,
  analogy: `Like a movie poster. Before anyone watches the film (reads your code), the poster has to make them want to.`,
  points: [`Open with a one-line "what + why", then a demo GIF/screenshot.`, `List the tech stack and key features you built.`, `Add simple run instructions and a live link.`],
  quiz: [
    { q:`The top of a README should...`, options:[`Say what the project does and why, fast`,`List your salary`,`Be blank`,`Contain only code`], answer:0, why:`Lead with a crisp value statement.` },
    { q:`What makes a README pop visually?`, options:[`A demo GIF or screenshot`,`Walls of unformatted text`,`No headings`,`Only a license`], answer:0, why:`A visual demo grabs attention immediately.` },
    { q:`A README can matter more than code because...`, options:[`It's what recruiters actually read first`,`Code doesn't exist`,`It's longer`,`It's encrypted`], answer:0, why:`Most reviewers skim the README before the code.` },
    { q:`Run instructions help by...`, options:[`Letting others try your project easily`,`Hiding the project`,`Slowing it down`,`Adding cost`], answer:0, why:`Easy setup invites people to actually use it.` },
  ],
},
"g-portfolio": {
  eli10: `Publishing means putting this tracker (and your projects) live on the web with a shareable link. Free hosts like GitHub Pages or Netlify turn your files into a public URL you can put on your resume and LinkedIn.`,
  analogy: `Moving from a notebook in your drawer to a billboard on the highway — now everyone you want can see your progress and proof.`,
  points: [`GitHub Pages and Netlify host static sites for free.`, `You get a public link to share with recruiters and CEOs.`, `Keep it updated — a living portfolio shows momentum.`],
  quiz: [
    { q:`Publishing your portfolio gives you...`, options:[`A public, shareable link`,`A private file only you see`,`A printed book`,`A new laptop`], answer:0, why:`Hosting produces a URL anyone can open.` },
    { q:`Two free hosts mentioned are...`, options:[`GitHub Pages and Netlify`,`Word and Excel`,`AWS and Azure only`,`Photoshop and Figma`], answer:0, why:`Both host static sites at no cost to start.` },
    { q:`A living, updated portfolio signals...`, options:[`Momentum and consistency`,`Laziness`,`Nothing`,`A bug`], answer:0, why:`Regular updates show ongoing growth.` },
    { q:`The point of a public link is to...`, options:[`Let recruiters and CEOs see your proof easily`,`Hide your work`,`Avoid feedback`,`Slow loading`], answer:0, why:`Shareability is the whole goal.` },
  ],
},
"g-loom": {
  eli10: `A short demo video (e.g. via Loom) shows you using your project for two minutes. It proves the thing actually works and lets you explain your thinking — far more convincing than a static repo.`,
  analogy: `A test drive instead of just a photo of the car. People believe what they see moving.`,
  points: [`Keep it ~2 minutes: problem, quick demo, what you built.`, `Talk through your decisions to show understanding.`, `Link the video from the README and your application answers.`],
  quiz: [
    { q:`A demo video proves...`, options:[`The project actually works and you understand it`,`Nothing`,`Only that you own a camera`,`Your typing speed`], answer:0, why:`A live walkthrough is strong, credible proof.` },
    { q:`Ideal demo length is about...`, options:[`Two minutes`,`Two hours`,`Two seconds`,`Two days`], answer:0, why:`Short and focused respects the viewer's time.` },
    { q:`While demoing you should...`, options:[`Explain your decisions and approach`,`Stay silent`,`Read the dictionary`,`Show your desktop only`], answer:0, why:`Narration demonstrates understanding.` },
    { q:`Where should the video link go?`, options:[`In the README and application answers`,`Nowhere`,`Only on paper`,`In a locked drawer`], answer:0, why:`Surface it where reviewers will see it.` },
  ],
},
"g-resume": {
  eli10: `Tailoring your resume means mirroring the exact skills a job asks for — now that you genuinely have them. Use the same words the job description uses (LangGraph, RAG, MCP...) so both humans and screening software match you.`,
  analogy: `Fitting a key to a specific lock. A generic key won't turn; cut it to match the job's exact shape and the door opens.`,
  points: [`Mirror the job's keywords for the skills you've truly mastered.`, `Lead with proof: shipped projects, links, measurable results.`, `Keep one master resume, then tweak per role.`],
  quiz: [
    { q:`Tailoring a resume means...`, options:[`Mirroring the job's exact required skills/keywords`,`Lying about skills`,`Making it longer`,`Using tiny fonts`], answer:0, why:`Match real skills to the job's language.` },
    { q:`Using the job's exact terms helps because...`, options:[`Both humans and screening software match you`,`It looks fancy`,`It's required by law`,`It hides your skills`], answer:0, why:`Keyword matching aids ATS and reviewers.` },
    { q:`Your resume should lead with...`, options:[`Proof: shipped projects, links, results`,`Your hobbies`,`A long quote`,`Blank space`], answer:0, why:`Evidence of impact is most persuasive.` },
    { q:`A smart workflow is to...`, options:[`Keep a master resume and tweak per role`,`Write a brand new one blindly each time`,`Never update it`,`Use only images`], answer:0, why:`A master + targeted edits is efficient and effective.` },
  ],
},
"g-apply": {
  eli10: `The final step: apply, with proof. Send your portfolio link, demo videos, and tailored resume to the companies you want. You're no longer just claiming skills — you're showing them, which is what gets interviews.`,
  analogy: `You've trained and recorded your highlight reel; now you send it to the scouts. Talent unseen gets no offers — proof in their inbox does.`,
  points: [`Attach the portfolio link and project demos to every application.`, `Personalise a short note showing you understand their needs.`, `Apply consistently — it's a numbers game powered by real proof.`],
  quiz: [
    { q:`"Apply with proof" means...`, options:[`Sending your portfolio, demos and tailored resume`,`Just hoping`,`Only applying once`,`Sending a blank email`], answer:0, why:`Evidence-backed applications stand out.` },
    { q:`Showing skills beats claiming them because...`, options:[`Proof gets interviews; claims get ignored`,`It's longer`,`It's cheaper`,`It's required`], answer:0, why:`Demonstrated ability is far more convincing.` },
    { q:`A good application note is...`, options:[`Short and personalised to their needs`,`A generic mass message`,`Ten pages`,`Empty`], answer:0, why:`Relevance and brevity win attention.` },
    { q:`Landing a role is partly...`, options:[`A numbers game — apply consistently`,`Pure luck only`,`Impossible`,`About fonts`], answer:0, why:`Consistent, proof-backed applications compound.` },
  ],
},

};