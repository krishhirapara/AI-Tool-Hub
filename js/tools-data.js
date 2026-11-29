/* =========================================================
   AI ToolHub - tools-data.js
   ALL tool information lives in this one file.
   Pages read this data to build cards, filters and counts.

   TODO (important): prices, free limits and features change often.
   Verify every tool on its official site before going live.
   The review text is written in general, safe terms on purpose.

   TO ADD A NEW TOOL: copy one block below, change the values,
   and add the tool's category to TOOL_CATEGORIES if it is new.
   (Part 6 of this guide explains every step.)
   ========================================================= */

/* The categories shown on the site. "icon" is just an emoji. */
window.TOOL_CATEGORIES = [
  { name: "AI Chatbot",    icon: "💬", description: "Ask questions, get explanations, draft text" },
  { name: "Research",      icon: "🔎", description: "Find answers with sources" },
  { name: "Study",         icon: "📚", description: "Turn your notes into study help" },
  { name: "Design",        icon: "🎨", description: "Posters, graphics and visuals" },
  { name: "Presentations", icon: "📊", description: "Make slides faster" },
  { name: "Writing",       icon: "✍️", description: "Better grammar and clearer writing" },
  { name: "Coding",        icon: "💻", description: "Write and understand code" },
  { name: "Audio",         icon: "🎧", description: "Voices and audio tools" },
  { name: "Image Generation", icon: "🖼️", description: "Create or edit images from prompts" },
  { name: "Video", icon: "🎬", description: "Generate short video clips" },
  { name: "Music", icon: "🎵", description: "Create songs and music from ideas" },
  { name: "Video Editing", icon: "✂️", description: "Edit recordings using transcripts and AI tools" }
];

window.TOOLS_DATA = [
  /* ---------------- 1. ChatGPT ---------------- */
  {
    slug: "chatgpt",
    name: "ChatGPT",
    category: "AI Chatbot",
    tags: ["assignments", "notes", "exams", "coding", "resume", "careers"],
    pricingType: "Freemium",
    // TODO: verify current pricing/features
    pricingNote: "Has a free plan with usage limits, plus paid plans for heavier use. Check the official site for current INR pricing.",
    shortDescription: "A popular AI chatbot for explaining topics, drafting text and brainstorming ideas.",
    strength: "Best all-round assistant for explanations, brainstorming, image creation/editing, and help across different tasks.",
    longDescription: "ChatGPT is a general-purpose assistant for writing, learning, coding, file and image analysis, image creation/editing, and web search. It is a good all-round choice when you want several tasks in one interface. Search can provide current answers with links, but citations and generated answers still need checking.",
    bestFor: "Students who want one flexible assistant for explanations, drafting and brainstorming.",
    features: [
      "Chat-style answers to questions on almost any subject",
      "Help drafting and rewording text",
      "Explains code and helps find bugs",
      "Can summarise text you paste in",
      "Available on the web and as a mobile app"
    ],
    pros: [
      "Easy to start: just type and ask",
      "Handles many different tasks in one place",
      "Free plan available to try it"
    ],
    cons: [
      "Can sound confident while being wrong",
      "Free plan has limits that may change",
      "Copying its answers directly into assignments can break your college rules"
    ],
    studentTip: "Ask it to explain a topic 'like I'm in first year', then ask for 5 practice questions. Use it to learn, and write your final assignment in your own words.",
    officialUrl: "https://chatgpt.com",
    // replace with my affiliate link when approved
    affiliateUrl: "https://chatgpt.com",
    rating: 4.6,   // TODO: add my own experience after testing this tool
    dateAdded: "2026-10-05",
    featured: true,
    similar: ["claude", "google-gemini", "perplexity"]
  },

  /* ---------------- 2. Claude ---------------- */
  {
    slug: "claude",
    name: "Claude",
    category: "AI Chatbot",
    tags: ["assignments", "notes", "exams", "coding", "resume", "careers"],
    pricingType: "Freemium",
    // TODO: verify current pricing/features
    pricingNote: "Has a free plan with usage limits, plus paid plans for more usage. Check the official site for current pricing.",
    shortDescription: "An AI assistant known for clear writing, careful explanations and help with long documents.",
    strength: "A strong choice for drafting and working through long documents; check factual claims and citations independently.",
    longDescription: "Claude is an AI assistant made by Anthropic. It is often used for writing help, summarising long text, explaining concepts and coding support. You can chat with it on the web or in the mobile app. As with any AI tool, check important facts yourself before relying on them.",
    bestFor: "Students who want help with writing, reading long notes and step-by-step explanations.",
    features: [
      "Chat-style help for writing, studying and coding",
      "Can work with long pieces of text you provide",
      "Explains ideas step by step",
      "Helps polish drafts and structure essays",
      "Available on the web and mobile"
    ],
    pros: [
      "Natural, readable writing style",
      "Good for working through long notes or documents",
      "Free plan available to try it"
    ],
    cons: [
      "Free plan has usage limits",
      "Can still make mistakes, so verify facts",
      "Features can differ between free and paid plans"
    ],
    studentTip: "Paste your rough notes and ask it to turn them into a revision summary with headings. Then test yourself by asking it to quiz you.",
    officialUrl: "https://claude.ai",
    // replace with my affiliate link when approved
    affiliateUrl: "https://claude.ai",
    rating: 4.6,   // TODO: add my own experience after testing this tool
    dateAdded: "2026-10-08",
    featured: true,
    similar: ["chatgpt", "google-gemini", "notebooklm"]
  },

  /* ---------------- 3. Google Gemini ---------------- */
  {
    slug: "google-gemini",
    name: "Google Gemini",
    category: "AI Chatbot",
    tags: ["assignments", "notes", "exams", "coding", "careers"],
    pricingType: "Freemium",
    // TODO: verify current pricing/features
    pricingNote: "Can be used with a Google account on a free plan with limits. Paid options may offer more. Check the official site for current details.",
    shortDescription: "Google's AI assistant that works well with your Google account and everyday Google apps.",
    strength: "Useful for people already in Google's ecosystem; available integrations and features depend on account and region.",
    longDescription: "Google Gemini is Google's AI assistant. You can ask questions, get help writing and brainstorm ideas. Because it comes from Google, it may connect with other Google services you already use. Students who live in Google Docs, Drive and Gmail may find it convenient. Features and availability can vary, so check what is offered for your account.",
    bestFor: "Students already using a Google account and Google apps every day.",
    features: [
      "Chat-style answers and writing help",
      "Brainstorming and summarising",
      "Coding help and explanations",
      "May connect with other Google services",
      "Web and mobile access"
    ],
    pros: [
      "Easy to start if you already have a Google account",
      "Free access available with limits",
      "Fits into a Google-based study routine"
    ],
    cons: [
      "Some features may depend on your account or region",
      "Can make mistakes, so verify facts",
      "Free limits can change"
    ],
    studentTip: "Use it to brainstorm project ideas, then ask for a simple weekly plan to finish them before the deadline.",
    officialUrl: "https://gemini.google.com",
    // replace with my affiliate link when approved
    affiliateUrl: "https://gemini.google.com",
    rating: 4.4,   // TODO: add my own experience after testing this tool
    dateAdded: "2026-10-12",
    featured: false,
    similar: ["chatgpt", "claude", "notebooklm"]
  },

  /* ---------------- 4. Perplexity ---------------- */
  {
    slug: "perplexity",
    name: "Perplexity",
    category: "Research",
    tags: ["assignments", "notes", "exams", "careers"],
    pricingType: "Freemium",
    // TODO: verify current pricing/features
    pricingNote: "Has a free plan with limits and paid plans for more advanced use. Check the official site for current pricing.",
    shortDescription: "An AI search tool that answers questions and shows the sources it used.",
    longDescription: "Perplexity is an AI answer engine for web research. It summarizes information from search results and shows links to sources, making it useful for quickly mapping a topic and finding material to read. A citation does not guarantee that the claim is supported: open the cited page, check its date and quality, and prefer primary sources for assignments.",
    bestFor: "Students doing research who want quick answers with links to check.",
    features: [
      "Question-and-answer search with source links",
      "Follow-up questions to dig deeper",
      "Good for getting a quick overview of a topic",
      "Web and mobile access"
    ],
    pros: [
      "Sources are shown, so you can verify",
      "Faster than reading many pages for a first overview",
      "Free plan available to try it"
    ],
    cons: [
      "Sources can still be low quality, so check them",
      "Free plan has limits",
      "Not a replacement for reading your textbooks and papers"
    ],
    studentTip: "Use it to find starting sources for a project, then open the original pages and cite those, not the AI summary.",
    officialUrl: "https://www.perplexity.ai",
    // replace with my affiliate link when approved
    affiliateUrl: "https://www.perplexity.ai",
    rating: 4.4,   // TODO: add my own experience after testing this tool
    dateAdded: "2026-10-15",
    featured: true,
    similar: ["chatgpt", "claude", "notebooklm"]
  },

  /* ---------------- 5. NotebookLM ---------------- */
  {
    slug: "notebooklm",
    name: "NotebookLM",
    category: "Study",
    tags: ["notes", "exams", "assignments"],
    pricingType: "Free",
    // TODO: verify current pricing/features
    pricingNote: "Has been available to use free with a Google account. Paid upgrade options may exist, so check the official site.",
    shortDescription: "Upload your own notes and documents, then ask questions about them.",
    strength: "Best for studying a set of sources you provide, with source-grounded answers and study outputs; it cannot validate poor source material.",
    longDescription: "NotebookLM is a Google tool built around your own material. You add documents such as notes or readings, and then ask questions or request summaries based on what you added. This makes it useful for revision, because answers are tied to your sources rather than the whole internet.",
    bestFor: "Students who want to study from their own notes, slides and readings.",
    features: [
      "Ask questions about documents you upload",
      "Summaries based on your own sources",
      "Helps you find key points before exams",
      "Works with a Google account"
    ],
    pros: [
      "Focused on your own material",
      "Great for revision and summaries",
      "Free to try with a Google account"
    ],
    cons: [
      "Only as good as the material you give it",
      "Features and limits can change",
      "Still check its summaries against your originals"
    ],
    studentTip: "Upload one unit's notes, ask for the 10 most important points, then ask it to quiz you on those points.",
    officialUrl: "https://notebooklm.google.com",
    // replace with my affiliate link when approved
    affiliateUrl: "https://notebooklm.google.com",
    rating: 4.5,   // TODO: add my own experience after testing this tool
    dateAdded: "2026-10-18",
    featured: true,
    similar: ["claude", "google-gemini", "perplexity"]
  },

  /* ---------------- 6. Canva ---------------- */
  {
    slug: "canva",
    name: "Canva",
    category: "Design",
    tags: ["presentations", "assignments", "resume", "careers"],
    pricingType: "Freemium",
    // TODO: verify current pricing/features
    pricingNote: "Has a free plan and paid plans with more features. Check the official site for current pricing and any education offers.",
    shortDescription: "An easy design tool for posters, presentations, resumes and social media graphics.",
    strength: "Best for assembling polished designs from templates and editing them; it is not primarily a freeform image-generation model.",
    longDescription: "Canva is a drag-and-drop design tool with many ready-made templates. Students use it for project posters, presentations, resumes and simple graphics. It also includes AI-powered features, which may differ between free and paid plans.",
    bestFor: "Students who want good-looking designs without learning design software.",
    features: [
      "Ready-made templates for posters, slides and resumes",
      "Drag-and-drop editor",
      "Some AI-powered design helpers",
      "Download your work in common formats",
      "Web and mobile access"
    ],
    pros: [
      "Very beginner-friendly",
      "Lots of templates to start from",
      "Free plan available"
    ],
    cons: [
      "Some templates and features need a paid plan",
      "Many people use the same templates, so designs can look alike",
      "Needs an internet connection for most work"
    ],
    studentTip: "Start from a resume template, keep it to one clean page, and export it as a PDF before applying for internships.",
    officialUrl: "https://www.canva.com",
    // replace with my affiliate link when approved
    affiliateUrl: "https://www.canva.com",
    rating: 4.5,   // TODO: add my own experience after testing this tool
    dateAdded: "2026-10-20",
    featured: true,
    similar: ["gamma", "grammarly", "chatgpt"]
  },

  /* ---------------- 7. Gamma ---------------- */
  {
    slug: "gamma",
    name: "Gamma",
    category: "Presentations",
    tags: ["presentations", "assignments", "careers"],
    pricingType: "Freemium",
    // TODO: verify current pricing/features
    pricingNote: "Has a free plan with limits and paid plans for more. Check the official site for current details.",
    shortDescription: "Create slide decks and documents from a simple text prompt.",
    strength: "Best for turning an outline into a presentation draft quickly; verify facts and revise the generic first draft.",
    longDescription: "Gamma uses AI to build presentations from a short prompt or an outline. You can then edit the slides, change the look and share them. It can save time on a first draft, but you should still check the facts and make the content your own before presenting.",
    bestFor: "Students who need a quick first draft of a presentation.",
    features: [
      "Generate a slide deck from a prompt or outline",
      "Edit text and layouts after generation",
      "Change themes easily",
      "Share your presentation online"
    ],
    pros: [
      "Fast first draft of slides",
      "Clean, modern look",
      "Free plan available to try"
    ],
    cons: [
      "AI content needs fact-checking",
      "Free plan has limits",
      "Slides can feel generic unless you edit them"
    ],
    studentTip: "Write your own outline first, then let it build the slides. Add your own examples so your presentation does not sound generic.",
    officialUrl: "https://gamma.app",
    // replace with my affiliate link when approved
    affiliateUrl: "https://gamma.app",
    rating: 4.3,   // TODO: add my own experience after testing this tool
    dateAdded: "2026-10-22",
    featured: false,
    similar: ["canva", "chatgpt", "claude"]
  },

  /* ---------------- 8. Grammarly ---------------- */
  {
    slug: "grammarly",
    name: "Grammarly",
    category: "Writing",
    tags: ["assignments", "resume", "careers"],
    pricingType: "Freemium",
    // TODO: verify current pricing/features
    pricingNote: "Has a free plan for basic checks and paid plans for advanced suggestions. Check the official site for current pricing.",
    shortDescription: "A writing assistant that checks grammar, spelling and clarity as you type.",
    strength: "Best for proofreading and clarity suggestions, rather than researching or writing an assignment for you.",
    longDescription: "Grammarly checks your writing for grammar, spelling and clarity, and suggests improvements. It works in the browser and in some apps. It is helpful for emails, assignments, cover letters and resumes, especially if English is not your first language.",
    bestFor: "Students who want cleaner, clearer English in assignments, emails and applications.",
    features: [
      "Grammar and spelling checks",
      "Clarity and tone suggestions",
      "Browser extension and app options",
      "Useful for emails and cover letters"
    ],
    pros: [
      "Catches common mistakes quickly",
      "Easy to install and use",
      "Free plan covers the basics"
    ],
    cons: [
      "Advanced suggestions need a paid plan",
      "Suggestions are not always right for your meaning",
      "Not a replacement for reading your work aloud"
    ],
    studentTip: "Run your internship email or cover letter through it before sending. Accept suggestions only when they still sound like you.",
    officialUrl: "https://www.grammarly.com",
    // replace with my affiliate link when approved
    affiliateUrl: "https://www.grammarly.com",
    rating: 4.3,   // TODO: add my own experience after testing this tool
    dateAdded: "2026-10-25",
    featured: false,
    similar: ["canva", "chatgpt", "claude"]
  },

  /* ---------------- 9. GitHub Copilot ---------------- */
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    category: "Coding",
    tags: ["coding", "assignments", "careers"],
    pricingType: "Freemium",
    // TODO: verify current pricing/features
    pricingNote: "Offers a limited free option and paid plans. Students may be able to apply for access, so check GitHub's official education page.",
    shortDescription: "An AI coding helper that suggests code inside your editor as you type.",
    strength: "Best for in-editor code completion and coding assistance; review every suggestion for correctness, security, and course rules.",
    longDescription: "GitHub Copilot is an AI pair programmer that works inside code editors such as VS Code. It suggests lines or whole blocks of code and can answer coding questions. It is helpful for learning and speeding up routine work, but you should read and understand every suggestion instead of pasting blindly.",
    bestFor: "Students learning to code who use an editor like VS Code.",
    features: [
      "Code suggestions as you type",
      "Chat-style help inside the editor",
      "Explains code you do not understand",
      "Works with many programming languages"
    ],
    pros: [
      "Saves time on repetitive code",
      "Helps you learn by explaining code",
      "Works inside tools you may already use"
    ],
    cons: [
      "Suggestions can be wrong or insecure",
      "You can learn less if you rely on it too much",
      "Plans and access options change, so check before you pay"
    ],
    studentTip: "Try writing the function yourself first, then compare with its suggestion. Ask it to explain any line you do not understand.",
    officialUrl: "https://github.com/features/copilot",
    // replace with my affiliate link when approved
    affiliateUrl: "https://github.com/features/copilot",
    rating: 4.5,   // TODO: add my own experience after testing this tool
    dateAdded: "2026-10-28",
    featured: true,
    similar: ["chatgpt", "claude", "google-gemini"]
  },

  /* ---------------- 10. ElevenLabs ---------------- */
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    category: "Audio",
    tags: ["presentations", "assignments", "careers"],
    pricingType: "Freemium",
    // TODO: verify current pricing/features
    pricingNote: "Has a free plan with limits and paid plans for more usage. Check the official site for current details.",
    shortDescription: "Turn written text into natural-sounding speech for videos, projects and study audio.",
    strength: "Best for generated speech and voiceover workflows; get consent for voice cloning and check plan rights before publishing.",
    longDescription: "ElevenLabs is an AI audio tool best known for text-to-speech, which turns typed text into realistic spoken voices. Students can use it for voiceovers in project videos or to listen to their own notes. Always follow the site's rules and never copy someone's voice without permission.",
    bestFor: "Students making videos, voiceovers or audio versions of their notes.",
    features: [
      "Text-to-speech with natural-sounding voices",
      "Many voices and languages",
      "Useful for voiceovers in videos",
      "Web-based use"
    ],
    pros: [
      "Realistic voices for project videos",
      "Quick to try",
      "Free plan available with limits"
    ],
    cons: [
      "Free plan has limits",
      "Best features may need a paid plan",
      "Voice use must follow the platform's rules and the law"
    ],
    studentTip: "Paste a short summary of your notes and listen to it while travelling. Hearing a topic can help you remember it.",
    officialUrl: "https://elevenlabs.io",
    // replace with my affiliate link when approved
    affiliateUrl: "https://elevenlabs.io",
    rating: 4.2,   // TODO: add my own experience after testing this tool
    dateAdded: "2026-10-30",
    featured: false,
    similar: ["canva", "gamma", "notebooklm"]
  },
  { slug:"adobe-firefly", name:"Adobe Firefly", category:"Image Generation", tags:["image","design","video"], pricingType:"Freemium", pricingNote:"Generative features and credits depend on Adobe plan; check current plan details.", shortDescription:"Adobe's generative tools for creating and editing images, with video features too.", strength:"Best for image generation and editing in Adobe workflows; also offers video generation.", longDescription:"Firefly is a family of generative creative tools. It is especially useful for generating and editing visual assets in an Adobe workflow, and Adobe also offers prompt- or image-based video generation. Feature access and credits depend on plan; inspect outputs and check current usage terms.", bestFor:"Students making or editing visuals, especially those already using Adobe apps.", features:["Text-to-image generation","Generative image editing","Video generation tools","Integration with Adobe creative apps"], pros:["Combines image generation and editing","Fits into Adobe creative workflows","Offers image and video tools"], cons:["Credits and features depend on plan","Outputs need review","Some features may have plan or region limits"], studentTip:"Use it for a first visual or edit, then inspect details and confirm current usage rights before publishing.", officialUrl:"https://firefly.adobe.com", affiliateUrl:"https://firefly.adobe.com", rating:4.4, dateAdded:"2026-11-07", featured:true, similar:["ideogram","canva","runway"] },
  { slug:"runway", name:"Runway", category:"Video", tags:["video","text to video","image to video"], pricingType:"Freemium", pricingNote:"Generation credits and model access depend on plan; check current limits.", shortDescription:"A creative platform for generating short videos from prompts or images.", strength:"Best suited to short generative video shots and visual experimentation; capabilities vary by model.", longDescription:"Runway provides generative video models and creative tools. Depending on the chosen model, creators can generate clips from text or animate a still image. It suits concept shots and short sequences; generation limits, duration, and controls depend on the model and plan.", bestFor:"Prototyping short visual clips or animating still images.", features:["Text-to-video on supported models","Image-to-video on supported models","Multiple tools and generation modes","Iterative creative workflow"], pros:["Purpose-built generative video workflow","Can start from text or a still image","Several tools in one platform"], cons:["Generations use plan credits","Clip controls vary by model","Consistency across shots may take iteration"], studentTip:"Use it for short illustrative shots and edit them together; don't expect a single prompt to make a complete explainer.", officialUrl:"https://runwayml.com", affiliateUrl:"https://runwayml.com", rating:4.4, dateAdded:"2026-11-07", featured:true, similar:["adobe-firefly","descript","gamma"] },
  { slug:"ideogram", name:"Ideogram", category:"Image Generation", tags:["image","typography","poster","design"], pricingType:"Freemium", pricingNote:"Plans and generation limits change; check the official pricing page.", shortDescription:"An image generator especially useful for posters and graphics with readable text.", strength:"A strong pick for posters or graphics needing readable typography; proofread all generated text.", longDescription:"Ideogram generates and edits images, with a particular emphasis on typography in graphics. Canvas tools support editing workflows such as filling, extending, and remixing. It is useful for poster and cover concepts, but generated lettering still needs proofreading and may need correction.", bestFor:"Posters, covers and social graphics where text is part of the image.", features:["Prompt-based image generation","Typography-focused graphics","Canvas editing and remixing","Text layer editing tools"], pros:["Useful for text-heavy visual concepts","Canvas supports iterative edits","Good fit for posters and covers"], cons:["Text is not guaranteed error-free","Plan limits and export options vary","Final precision may require design software"], studentTip:"Include the exact headline in your prompt, then zoom in and proofread every word.", officialUrl:"https://ideogram.ai", affiliateUrl:"https://ideogram.ai", rating:4.4, dateAdded:"2026-11-07", featured:true, similar:["adobe-firefly","canva","chatgpt"] },
  { slug:"descript", name:"Descript", category:"Video Editing", tags:["video","audio","transcription","podcast"], pricingType:"Freemium", pricingNote:"Features and usage limits vary by plan; check current details.", shortDescription:"Edit spoken-word video and audio by editing its transcript.", strength:"Best for editing interviews and podcasts by changing transcript text; not a text-to-video generator.", longDescription:"Descript is an audio and video editor built around transcripts. It transcribes recordings and lets you edit media by changing transcript text, with AI-assisted cleanup and repurposing features. It is practical for interviews, lectures and podcasts; review transcription and edits, especially names and technical terms.", bestFor:"Editing interviews, presentations, tutorials and podcast recordings.", features:["Text-based audio and video editing","Speech transcription","AI-assisted editing tools","Recording and media export"], pros:["Transcript-based editing is intuitive","Combines recording, transcription and editing","Useful for repurposing recordings"], cons:["Transcripts need correction","Usage limits depend on plan","Not a text-to-video generator"], studentTip:"Correct the transcript before editing, then check the export for unnatural cuts.", officialUrl:"https://www.descript.com", affiliateUrl:"https://www.descript.com", rating:4.3, dateAdded:"2026-11-07", featured:true, similar:["runway","elevenlabs","gamma"] },
  { slug:"suno", name:"Suno", category:"Music", tags:["music","song","audio","lyrics"], pricingType:"Freemium", pricingNote:"Credits and usage rights depend on plan; read current terms before publishing or monetizing.", shortDescription:"Turn a written idea or lyrics into a song with vocals and arrangement.", strength:"Best for quickly prototyping a complete song from an idea; verify usage rights before distribution.", longDescription:"Suno generates songs from descriptions or lyrics, including vocals and musical arrangement. It is useful for creative experiments and demos. Results vary, and rights depend on current plan terms, so confirm the terms before distributing or monetizing a track.", bestFor:"Prototyping a song or musical idea without a full production setup.", features:["Generate songs from descriptions or lyrics","Vocal and instrumental output","Extend and remix supported creations","Library for saving tracks"], pros:["Quickly explores song ideas","Can create a full arrangement from a prompt","Iteration tools support extensions and remixes"], cons:["Lyrics and audio may need revision","Credits vary by plan","Commercial rights require checking current terms"], studentTip:"Use it for a demo, then verify plan-specific rights before public or monetized use.", officialUrl:"https://suno.com", affiliateUrl:"https://suno.com", rating:4.2, dateAdded:"2026-11-07", featured:false, similar:["elevenlabs","descript","gamma"] },

  {"slug":"microsoft-copilot","name":"Microsoft Copilot","category":"AI Chatbot","tags":["chat","writing","web search","images"],"pricingType":"Freemium","pricingNote":"A free version is available, with some features and higher usage tied to Microsoft plans. Check the official site for current access and limits.","shortDescription":"A chat assistant for questions, writing help, web answers and image creation.","strength":"Useful for web-based answers and everyday help, especially if you already use Microsoft products.","longDescription":"Microsoft Copilot is an AI assistant for asking questions, drafting text, brainstorming and getting answers based on web search. It can also help with images and works on the web and mobile. Its answers can still be wrong, so check facts and open useful source links yourself.","bestFor":"Students who want a free general assistant for quick questions and writing drafts.","features":["Ask questions and get chat-style answers","Get help drafting, summarising and brainstorming","Search the web for current information","Create images with supported features"],"pros":["Free basic access is available","Can show web sources with answers","Works on web and mobile"],"cons":["Answers can be wrong or out of date","Some features and usage depend on account or region","Needs an internet connection for most tasks"],"studentTip":"Ask it to explain one idea from class in simple steps, then check the explanation against your notes.","officialUrl":"https://copilot.microsoft.com","affiliateUrl":"https://copilot.microsoft.com","rating":4.2,"dateAdded":"2026-11-29","featured":false,"similar":["chatgpt","google-gemini","perplexity"]},
  {"slug":"cursor","name":"Cursor","category":"Coding","tags":["coding","programming","debugging","editor"],"pricingType":"Freemium","pricingNote":"A free plan has limited AI use. Paid plan details and access can change, so check the official pricing page.","shortDescription":"A code editor with AI help for writing, understanding and changing code.","strength":"Helpful for working with a whole code project, but every suggested change needs review.","longDescription":"Cursor is a code editor with AI features that can answer questions about a project, suggest code and help make edits. It can be useful while learning because it can explain files and errors in context. AI suggestions may introduce bugs or unsafe code, so run and understand changes before using them.","bestFor":"Students building projects who want AI help inside a code editor.","features":["Ask questions about code in a project","Suggest code while you work","Help edit more than one file","Chat about errors and possible fixes"],"pros":["Works in the coding workspace","Can explain code in context","Free plan available with limits"],"cons":["Free AI use is limited","Suggestions can contain bugs or security issues","Requires setup and an internet connection for AI features"],"studentTip":"Ask it to explain a suggested change line by line before accepting it, and test the result yourself.","officialUrl":"https://cursor.com","affiliateUrl":"https://cursor.com","rating":4.3,"dateAdded":"2026-11-29","featured":false,"similar":["github-copilot","replit","chatgpt"]},
  {"slug":"quillbot","name":"QuillBot","category":"Writing","tags":["writing","paraphrasing","grammar","summaries"],"pricingType":"Freemium","pricingNote":"A free plan covers basic writing tools with limits; more modes and features need a paid plan. Check the official site for current details.","shortDescription":"A writing helper for paraphrasing, grammar checks and short summaries.","strength":"Useful for improving a draft, but it should not replace your own ideas or final proofreading.","longDescription":"QuillBot offers writing tools such as paraphrasing, grammar checking and summarising. It can help you try a clearer way to phrase a sentence or shorten notes. Rewriting does not make copied ideas your own, and its changes can alter meaning, so check every result and cite your sources.","bestFor":"Students who want help making their own drafts clearer and easier to read.","features":["Suggest different ways to phrase text","Check grammar and spelling","Summarise longer text","Offer writing tools in a web app"],"pros":["Easy to use for short edits","Several writing helpers in one place","Free access is available with limits"],"cons":["Free tools have word or feature limits","Rewrites can change the meaning","Do not use paraphrasing to hide copied work"],"studentTip":"Compare its rewrite with your original sentence and keep only changes that preserve your meaning.","officialUrl":"https://quillbot.com","affiliateUrl":"https://quillbot.com","rating":4.1,"dateAdded":"2026-11-29","featured":false,"similar":["grammarly","chatgpt","claude"]},
  {"slug":"notion-ai","name":"Notion AI","category":"Study","tags":["notes","study","summaries","workspace"],"pricingType":"Freemium","pricingNote":"Notion offers a limited trial of AI features on free access; continued AI use may require an eligible paid plan. Check current terms.","shortDescription":"AI features inside Notion for working with notes, pages and tasks.","strength":"Convenient when your notes already live in Notion, though ongoing AI access is limited on free plans.","longDescription":"Notion AI works inside Notion pages and can help draft, edit and summarise content in your workspace. Students can use it to organise notes or turn a rough outline into a clearer draft. Free users get limited trial access to AI, and generated summaries can leave out important details, so compare them with your original notes.","bestFor":"Students who already keep class notes and project plans in Notion.","features":["Draft and edit text in Notion pages","Summarise notes and documents","Help organise workspace information","Work alongside Notion pages and databases"],"pros":["AI help is built into the notes workspace","Can work with material you already keep in Notion","Free accounts can try limited AI features"],"cons":["AI access on free plans is only a limited trial","Some features need a paid plan","Summaries may miss details or make mistakes"],"studentTip":"Use it to organise a rough set of notes, then verify each point against your lecture slides.","officialUrl":"https://www.notion.com/product/ai","affiliateUrl":"https://www.notion.com/product/ai","rating":4,"dateAdded":"2026-11-29","featured":false,"similar":["notebooklm","chatgpt","grammarly"]},
  {"slug":"otter-ai","name":"Otter.ai","category":"Study","tags":["lectures","transcription","notes","meetings"],"pricingType":"Freemium","pricingNote":"A free Basic plan is available with recording and transcription limits. Check the official site for current plan details.","shortDescription":"Records speech and turns it into searchable text and meeting notes.","strength":"Can save time reviewing spoken material, but transcripts need checking against the audio.","longDescription":"Otter.ai records conversations and creates transcripts with summaries and speaker labels. A student may find it useful for permitted lectures, group projects or meetings. It can mishear names, accents and technical terms, so check the text; always ask permission and follow your college rules before recording.","bestFor":"Students who need to review permitted lectures, discussions or project meetings.","features":["Record and transcribe speech","Label different speakers","Create searchable notes and summaries","Use web and mobile apps"],"pros":["Makes spoken notes easier to search","Can create a quick summary of a recording","Free plan available with limits"],"cons":["Free recording and transcription have limits","Names and technical words may be transcribed incorrectly","Recording people may need their consent"],"studentTip":"Ask your lecturer before recording, then correct the transcript while the lecture is still fresh.","officialUrl":"https://otter.ai","affiliateUrl":"https://otter.ai","rating":4,"dateAdded":"2026-11-29","featured":false,"similar":["notebooklm","descript","google-gemini"]},
  {"slug":"quizlet","name":"Quizlet","category":"Study","tags":["flashcards","revision","quizzes","study"],"pricingType":"Freemium","pricingNote":"Free flashcards and some study or AI features are available; other modes and features may need Quizlet Plus. Check current access.","shortDescription":"Make digital flashcards and use study tools to practise key terms.","strength":"Good for active recall with flashcards, while some study modes and AI tools have access limits.","longDescription":"Quizlet helps students make and study digital flashcards. You can create a set from key terms or use study materials made by others, and some AI tools can help turn notes into practice content. Shared sets can contain errors, and access to certain modes or AI features may be limited, so check the material and current plan details.","bestFor":"Students who want a simple way to practise terms, definitions and short facts.","features":["Create your own flashcard sets","Study with flashcards on web or mobile","Find sets shared by other learners","Use some AI tools to make study materials"],"pros":["Quick to start with your own notes","Free flashcard access is available","Works on web and mobile"],"cons":["Some study modes and AI features may be paid","Public study sets can contain mistakes","Flashcards are less useful for topics needing deep explanation"],"studentTip":"Write cards as questions, not just headings, and check shared sets against your class material.","officialUrl":"https://quizlet.com","affiliateUrl":"https://quizlet.com","rating":4,"dateAdded":"2026-11-29","featured":false,"similar":["notebooklm","photomath","notion-ai"]},
  {"slug":"photomath","name":"Photomath","category":"Study","tags":["math","homework","equations","steps"],"pricingType":"Freemium","pricingNote":"Basic step-by-step explanations are available at no charge; deeper learning features are paid. Check the app store for current details.","shortDescription":"Scan a maths problem to see a worked solution and steps.","strength":"Useful for checking how to approach a maths problem, but students should solve it themselves to learn.","longDescription":"Photomath is a mobile app that reads maths problems from a camera or calculator input and shows a solution with steps. It covers topics from basic maths through calculus. A scan can misread handwriting or symbols, so confirm the problem was read correctly and try the method on a similar question yourself.","bestFor":"Students who want to check maths steps and practise solving similar problems.","features":["Scan a printed maths problem","Show basic step-by-step explanations","Enter problems in a smart calculator","Cover topics from algebra to calculus"],"pros":["Basic explanations are available for free","Shows steps instead of only a final answer","Can read many printed problems with the camera"],"cons":["A scan may read symbols or handwriting incorrectly","Some deeper explanations require payment","It will not replace practice or teach every concept"],"studentTip":"Cover the answer after viewing the steps and try the same type of problem on your own.","officialUrl":"https://photomath.com","affiliateUrl":"https://photomath.com","rating":4.2,"dateAdded":"2026-11-29","featured":false,"similar":["quizlet","notebooklm","chatgpt"]},
  {"slug":"leonardo-ai","name":"Leonardo AI","category":"Image Generation","tags":["images","design","art","visuals"],"pricingType":"Freemium","pricingNote":"A free tier is available with limited generation tokens. Plans, limits and usage rights can change; check the official site.","shortDescription":"Generate and edit images from written prompts and visual references.","strength":"Offers several creative controls for image making, while free generations and privacy options are limited.","longDescription":"Leonardo AI is a creative platform for generating and editing images from prompts. Students can use it to explore concepts for a poster, illustration or project visual. Results may include odd details or text, and free creations may have different privacy or usage terms, so review the output and check the current rules before publishing.","bestFor":"Students who need concept art or visual ideas for a project or presentation.","features":["Create images from text prompts","Edit or guide images with references","Try different creative models and styles","Save creations in a personal collection"],"pros":["Free tier available to try image creation","Offers several image tools in one place","Can help explore visual ideas quickly"],"cons":["Free generation tokens are limited","Images may contain errors or unwanted details","Check privacy and usage rights before sharing"],"studentTip":"Describe the subject, setting and style separately, then inspect the result closely before adding it to a project.","officialUrl":"https://leonardo.ai","affiliateUrl":"https://leonardo.ai","rating":4.1,"dateAdded":"2026-11-29","featured":false,"similar":["ideogram","adobe-firefly","canva"]},
  {"slug":"consensus","name":"Consensus","category":"Research","tags":["research","papers","sources","science"],"pricingType":"Freemium","pricingNote":"A free tier is available for core research searches with limits on some AI features. Check the official site for current plan details.","shortDescription":"Search research papers and get summaries linked to academic sources.","strength":"A useful starting point for finding papers, but its summary is not a substitute for reading the studies.","longDescription":"Consensus is a research search tool focused on scientific papers. It can help you find studies and get a short overview of what the research says, with links to papers. Search results may not cover every view, and summaries can miss study limits, so open the papers and check their methods before using a claim.","bestFor":"Students starting a literature search who want links to relevant research papers.","features":["Search a collection of research papers","See paper links alongside summaries","Ask questions about research findings","Explore evidence for a focused question"],"pros":["Built around research papers","Links make it easier to check original sources","Free search access is available"],"cons":["Some AI features have free-use limits","Search results may not include all relevant papers","Summaries can miss context or study limitations"],"studentTip":"Open the original paper and read its abstract and methods before citing a claim from a summary.","officialUrl":"https://consensus.app","affiliateUrl":"https://consensus.app","rating":4.2,"dateAdded":"2026-11-29","featured":false,"similar":["perplexity","notebooklm","chatgpt"]},
  {"slug":"replit","name":"Replit","category":"Coding","tags":["coding","programming","projects","web apps"],"pricingType":"Freemium","pricingNote":"A free plan includes limited use of some AI and project features. Check the official site for current limits and billing details.","shortDescription":"Write, run and share code projects in a browser-based workspace.","strength":"Makes it easy to start a project in a browser, but AI agent use and resources have limits.","longDescription":"Replit is an online coding workspace where students can write and run projects without setting up a local environment. Its AI features can help build, explain and edit code. Generated code may not work as expected, and some AI or deployment features can involve limits or charges, so review the plan before starting a large project.","bestFor":"Beginners who want to build and run a small coding project in a browser.","features":["Write and run code in a browser","Start projects from templates","Collaborate on a project with others","Use AI chat to get coding help"],"pros":["No local setup needed to begin","Can run projects in the same workspace","Free plan is available with limits"],"cons":["AI and project resources have limits","Generated code can contain bugs","Some deployment or usage may involve charges"],"studentTip":"Start with a tiny project, read each generated file, and check usage settings before asking the AI to build more.","officialUrl":"https://replit.com","affiliateUrl":"https://replit.com","rating":4.1,"dateAdded":"2026-11-29","featured":false,"similar":["cursor","github-copilot","chatgpt"]}
];
