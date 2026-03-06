const chatbotElement = document.getElementById("chatbot");
const launcherButton = document.getElementById("chatbot-launcher");
const closeButton = document.getElementById("chatbot-close");
const openChatButton = document.getElementById("open-chatbot");
const messagesContainer = document.getElementById("chatbot-messages");
const form = document.getElementById("chatbot-form");
const input = document.getElementById("chatbot-text");
const quickActionsContainer = document.getElementById("chatbot-quick-actions");
const statusElement = document.getElementById("chatbot-status");

const browserLanguage = navigator.language && navigator.language.toLowerCase().startsWith("ar")
  ? "ar"
  : "en";

const platformSections = [
  "AI Assistants",
  "AI Agents",
  "AI Coding Tools",
  "AI Image Generation",
  "AI Video Generation",
  "AI Voice Tools",
  "AI Cloud Platforms",
  "AI Research Labs",
];

const toolCatalog = {
  coding: {
    section: {
      en: "AI Coding Tools",
      ar: "أدوات البرمجة بالذكاء الاصطناعي",
    },
    tools: [
      {
        name: "GitHub Copilot",
        en: "AI coding assistant",
        ar: "مساعد ذكي لكتابة الكود",
      },
      {
        name: "Cursor AI",
        en: "Intelligent coding environment",
        ar: "بيئة برمجة مدعومة بالذكاء الاصطناعي",
      },
      {
        name: "Codeium",
        en: "Free AI developer assistant",
        ar: "أداة مجانية لمساعدة المطورين",
      },
    ],
  },
  video: {
    section: {
      en: "AI Video Generation",
      ar: "أدوات إنشاء الفيديو بالذكاء الاصطناعي",
    },
    tools: [
      {
        name: "Runway ML",
        en: "Generate and edit creative video scenes",
        ar: "إنشاء وتحرير مشاهد فيديو إبداعية",
      },
      {
        name: "Pika Labs",
        en: "Fast text-to-video creation",
        ar: "إنشاء فيديو سريع من النص",
      },
      {
        name: "Synthesia",
        en: "AI avatar videos for presentations",
        ar: "فيديوهات أفاتار للعروض التقديمية",
      },
      {
        name: "HeyGen",
        en: "Talking avatar and marketing videos",
        ar: "فيديوهات أفاتار متحدثة وتسويقية",
      },
    ],
  },
  image: {
    section: {
      en: "AI Image Generation",
      ar: "أدوات إنشاء الصور بالذكاء الاصطناعي",
    },
    tools: [
      {
        name: "Midjourney",
        en: "Stylized concept art and visuals",
        ar: "تصميمات فنية وصور إبداعية",
      },
      {
        name: "DALL-E",
        en: "Prompt-based image generation",
        ar: "إنشاء الصور عبر الأوامر النصية",
      },
      {
        name: "Adobe Firefly",
        en: "Creative assets and design support",
        ar: "أصول إبداعية ودعم للتصميم",
      },
      {
        name: "Leonardo AI",
        en: "Game, product, and concept imagery",
        ar: "صور للألعاب والمنتجات والمفاهيم",
      },
    ],
  },
  voice: {
    section: {
      en: "AI Voice Tools",
      ar: "أدوات الصوت بالذكاء الاصطناعي",
    },
    tools: [
      {
        name: "ElevenLabs",
        en: "High-quality text-to-speech and voice cloning",
        ar: "تحويل نص إلى صوت واستنساخ صوتي بجودة عالية",
      },
      {
        name: "Murf",
        en: "Voiceovers for business content",
        ar: "تعليق صوتي احترافي للمحتوى",
      },
      {
        name: "Play.ht",
        en: "Multilingual voice synthesis",
        ar: "توليد أصوات متعددة اللغات",
      },
      {
        name: "Descript",
        en: "Voice editing and audio production",
        ar: "تحرير صوتي وإنتاج محتوى صوتي",
      },
    ],
  },
  assistants: {
    section: {
      en: "AI Assistants",
      ar: "المساعدات الذكية",
    },
    tools: [
      {
        name: "ChatGPT",
        en: "General-purpose AI assistant",
        ar: "مساعد ذكاء اصطناعي متعدد الاستخدامات",
      },
      {
        name: "Claude",
        en: "Long-form reasoning and writing support",
        ar: "ممتاز للتفكير والكتابة الطويلة",
      },
      {
        name: "Gemini",
        en: "Search and productivity workflows",
        ar: "مناسب للبحث والإنتاجية",
      },
      {
        name: "Perplexity",
        en: "AI-assisted answers with research focus",
        ar: "إجابات ذكية مع تركيز على البحث",
      },
    ],
  },
  agents: {
    section: {
      en: "AI Agents",
      ar: "وكلاء الذكاء الاصطناعي",
    },
    tools: [
      {
        name: "CrewAI",
        en: "Collaborative multi-agent workflows",
        ar: "سير عمل تعاوني بين عدة وكلاء",
      },
      {
        name: "AutoGen",
        en: "Agent orchestration for complex tasks",
        ar: "تنسيق الوكلاء للمهام المعقدة",
      },
      {
        name: "LangGraph",
        en: "Structured agent state machines",
        ar: "بناء وكلاء بحالات عمل منظمة",
      },
    ],
  },
  cloud: {
    section: {
      en: "AI Cloud Platforms",
      ar: "منصات السحابة للذكاء الاصطناعي",
    },
    tools: [
      {
        name: "Azure AI",
        en: "Enterprise AI services and deployment",
        ar: "خدمات ونشر حلول الذكاء الاصطناعي للمؤسسات",
      },
      {
        name: "Vertex AI",
        en: "Model training, serving, and pipelines",
        ar: "تدريب النماذج وتقديمها وتشغيلها",
      },
      {
        name: "AWS Bedrock",
        en: "Foundation models through managed APIs",
        ar: "نماذج أساسية عبر واجهات برمجية مُدارة",
      },
      {
        name: "Hugging Face",
        en: "Model hub and open AI ecosystem",
        ar: "مكتبة نماذج ومنظومة ذكاء اصطناعي مفتوحة",
      },
    ],
  },
  research: {
    section: {
      en: "AI Research Labs",
      ar: "مختبرات أبحاث الذكاء الاصطناعي",
    },
    tools: [
      {
        name: "OpenAI",
        en: "Frontier multimodal AI research",
        ar: "أبحاث متقدمة في الذكاء الاصطناعي متعدد الوسائط",
      },
      {
        name: "Google DeepMind",
        en: "Research across science, reasoning, and agents",
        ar: "أبحاث في العلوم والاستدلال والوكلاء",
      },
      {
        name: "Anthropic",
        en: "AI safety and assistant research",
        ar: "أبحاث السلامة والمساعدات الذكية",
      },
      {
        name: "Meta AI",
        en: "Open research and generative models",
        ar: "أبحاث مفتوحة ونماذج توليدية",
      },
    ],
  },
};

const localizedContent = {
  en: {
    status: "Bilingual AI guide",
    inputPlaceholder: "Ask about AI tools...",
    sendLabel: "Send",
    welcome:
      "Hello 👋\nWelcome to Yosef AI Tools.\n\nI am your AI assistant. I can help you explore powerful artificial intelligence tools, developer platforms, and modern technologies.\n\nYou can ask me things like:\n\n• What are the best AI coding tools?\n• Which AI tool creates videos?\n• Show me popular AI platforms\n• What is the best AI assistant?",
    quickActions: [
      "Best AI coding tools",
      "Show AI video tools",
      "Popular AI platforms",
      "Explain this website",
    ],
    messages: {
      website:
        "Yosef AI Tools is a technology platform that helps visitors discover powerful artificial intelligence tools, developer platforms, and modern technologies. You can browse categories like AI Assistants, AI Coding Tools, AI Video Generation, AI Cloud Platforms, and more.",
      creator:
        "Yosef AI Tools is a technology platform created by Yosef YST to help people discover the most powerful artificial intelligence tools and technology platforms.",
      categories:
        "Here are the main sections you can explore:\n\n• AI Assistants\n• AI Agents\n• AI Coding Tools\n• AI Image Generation\n• AI Video Generation\n• AI Voice Tools\n• AI Cloud Platforms\n• AI Research Labs",
      platforms:
        "Here are some popular AI platforms you can explore:\n\nChatGPT - AI assistant for research and productivity\nClaude - reasoning and writing support\nGemini - search and productivity workflows\nAzure AI - enterprise AI services\nVertex AI - model training and deployment\nHugging Face - model hub and open ecosystem\n\nYou can browse them across the AI Assistants and AI Cloud Platforms sections.",
      trending:
        "Some strong technology directions to explore on the platform are multimodal AI assistants, AI coding copilots, autonomous AI agents, AI video generation, voice cloning, and managed AI cloud platforms.",
      fallback:
        "I can help you explore the website, recommend tools, explain platform categories, and suggest AI products for coding, images, video, voice, assistants, agents, cloud services, and research labs. Tell me what you want to build.",
      sectionLead: "You can find them inside the",
      bestAssistantLead: "If you want a strong AI assistant, these are popular options:",
      recommendationLead: "Here are some relevant tools you can explore:",
    },
  },
  ar: {
    status: "مساعد ذكي ثنائي اللغة",
    inputPlaceholder: "اسأل عن أدوات الذكاء الاصطناعي...",
    sendLabel: "إرسال",
    welcome:
      "مرحبًا 👋\nأهلاً بك في منصة Yosef AI Tools.\n\nأنا مساعد الذكاء الاصطناعي الخاص بالموقع. يمكنني مساعدتك في اكتشاف أفضل أدوات الذكاء الاصطناعي والمنصات التقنية.\n\nيمكنك سؤالي مثل:\n\n• ما أفضل أدوات الذكاء الاصطناعي للبرمجة؟\n• ما أفضل أدوات إنشاء الفيديو بالذكاء الاصطناعي؟\n• اعرض لي أدوات الذكاء الاصطناعي الشهيرة\n• ما أفضل مساعد ذكاء اصطناعي؟",
    quickActions: [
      "أفضل أدوات البرمجة",
      "أدوات إنشاء الفيديو",
      "أشهر المنصات الذكية",
      "اشرح لي الموقع",
    ],
    messages: {
      website:
        "منصة Yosef AI Tools هي منصة تقنية تساعد الزوار على اكتشاف أدوات الذكاء الاصطناعي القوية والمنصات التقنية الحديثة. يمكنك استكشاف أقسام مثل المساعدات الذكية وأدوات البرمجة وأدوات إنشاء الفيديو والمنصات السحابية والمزيد.",
      creator:
        "منصة Yosef AI Tools هي منصة تقنية أنشأها Yosef YST لمساعدة المستخدمين على اكتشاف أفضل أدوات الذكاء الاصطناعي والتكنولوجيا الحديثة.",
      categories:
        "هذه هي الأقسام الرئيسية داخل المنصة:\n\n• AI Assistants\n• AI Agents\n• AI Coding Tools\n• AI Image Generation\n• AI Video Generation\n• AI Voice Tools\n• AI Cloud Platforms\n• AI Research Labs",
      platforms:
        "هذه بعض المنصات الذكية الشهيرة التي يمكنك استكشافها:\n\nChatGPT - مساعد ذكي للبحث والإنتاجية\nClaude - ممتاز للتفكير والكتابة\nGemini - مناسب للبحث وسير العمل اليومي\nAzure AI - خدمات ذكاء اصطناعي للمؤسسات\nVertex AI - تدريب النماذج ونشرها\nHugging Face - مكتبة نماذج ومنظومة مفتوحة\n\nيمكنك العثور عليها داخل أقسام AI Assistants و AI Cloud Platforms.",
      trending:
        "من أبرز الاتجاهات التقنية التي يمكنك استكشافها داخل المنصة: المساعدات متعددة الوسائط، أدوات البرمجة الذكية، وكلاء الذكاء الاصطناعي، إنشاء الفيديو، تقنيات الصوت الذكي، والمنصات السحابية للذكاء الاصطناعي.",
      fallback:
        "يمكنني مساعدتك في شرح الموقع، ترشيح الأدوات، توجيهك إلى الأقسام المناسبة، واقتراح أدوات للبرمجة والصور والفيديو والصوت والمساعدات والوكلاء والمنصات السحابية والمختبرات البحثية. أخبرني بما تحتاجه.",
      sectionLead: "يمكنك العثور عليها داخل قسم",
      bestAssistantLead: "إذا كنت تبحث عن أفضل مساعد ذكاء اصطناعي فهذه خيارات قوية:",
      recommendationLead: "هذه بعض الأدوات المناسبة التي يمكنك استكشافها:",
    },
  },
};

const YosefAIAssistant = {
  config: {
    api: {
      enabled: false,
      provider: "custom",
      endpoint: "",
    },
  },
  async generateReply(message, language) {
    if (this.config.api.enabled && this.config.api.endpoint) {
      return requestExternalReply(message, language, this.config.api);
    }

    return generateLocalReply(message, language);
  },
};

window.YosefAIAssistant = YosefAIAssistant;

let hasWelcomed = false;

function isArabic(text) {
  return /[\u0600-\u06FF]/.test(text);
}

function setLanguage(language) {
  const content = localizedContent[language];
  chatbotElement.dataset.lang = language;
  chatbotElement.dir = language === "ar" ? "rtl" : "ltr";
  statusElement.textContent = content.status;
  input.placeholder = content.inputPlaceholder;
  input.lang = language;
  form.querySelector("button").textContent = content.sendLabel;
  renderQuickActions(language);
}

function toggleChatbot(forceOpen) {
  const shouldOpen =
    typeof forceOpen === "boolean"
      ? forceOpen
      : chatbotElement.dataset.open !== "true";

  chatbotElement.dataset.open = String(shouldOpen);
  launcherButton.setAttribute("aria-expanded", String(shouldOpen));

  if (shouldOpen) {
    if (!hasWelcomed) {
      setLanguage(browserLanguage);
      addMessage("assistant", localizedContent[browserLanguage].welcome, browserLanguage);
      hasWelcomed = true;
    }

    window.setTimeout(() => input.focus(), 120);
  }
}

function renderQuickActions(language) {
  quickActionsContainer.innerHTML = "";

  localizedContent[language].quickActions.forEach((actionText) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = actionText;
    button.addEventListener("click", () => {
      submitMessage(actionText);
    });
    quickActionsContainer.appendChild(button);
  });
}

function addMessage(role, text, language, options = {}) {
  const row = document.createElement("div");
  row.className = `message-row ${role}`;

  const avatar = document.createElement("span");
  avatar.className = `assistant-avatar ${
    role === "assistant" ? "assistant-avatar-ai" : "assistant-avatar-user"
  }`;
  avatar.textContent = role === "assistant" ? "YA" : language === "ar" ? "أنت" : "You";

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  bubble.textContent = text;

  if (options.typing) {
    bubble.innerHTML =
      '<span class="typing" aria-label="Assistant is typing"><span></span><span></span><span></span></span>';
  }

  row.appendChild(avatar);
  row.appendChild(bubble);
  messagesContainer.appendChild(row);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  return row;
}

function buildToolResponse(categoryKey, language, customLead) {
  const content = localizedContent[language];
  const category = toolCatalog[categoryKey];
  const intro = customLead || content.messages.recommendationLead;
  const toolList = category.tools
    .map((tool) => `${tool.name} - ${tool[language]}`)
    .join("\n");

  const sectionText = language === "ar"
    ? `${content.messages.sectionLead} ${category.section[language]}.`
    : `${content.messages.sectionLead} ${category.section[language]} section.`;

  return `${intro}\n\n${toolList}\n\n${sectionText}`;
}

function generateLocalReply(message, language) {
  const normalized = message.trim().toLowerCase();
  const content = localizedContent[language];

  if (!normalized) {
    return content.messages.fallback;
  }

  if (matchesAny(normalized, ["who created", "who made", "creator", "created the platform"])) {
    return content.messages.creator;
  }

  if (matchesAny(normalized, ["من انش", "من أنش", "من صنع", "من هو مؤسس", "منشئ"])) {
    return content.messages.creator;
  }

  if (
    matchesAny(normalized, [
      "what is this website",
      "about this website",
      "explain this website",
      "what is yosef ai tools",
      "what does this platform do",
    ]) ||
    matchesAny(normalized, ["اشرح", "ما هذا الموقع", "عن الموقع", "ما هي المنصة", "ماذا تقدم المنصة"])
  ) {
    return content.messages.website;
  }

  if (
    matchesAny(normalized, ["categories", "sections", "show categories", "platform sections"]) ||
    matchesAny(normalized, ["الاقسام", "الأقسام", "التصنيفات", "الأدوات الموجودة", "اقسام المنصة"])
  ) {
    return content.messages.categories;
  }

  if (
    matchesAny(normalized, ["popular ai platforms", "ai platforms", "cloud platforms", "show me platforms"]) ||
    matchesAny(normalized, ["منصات الذكاء الاصطناعي", "منصات مشهورة", "أشهر المنصات", "اعرض لي المنصات"])
  ) {
    return content.messages.platforms;
  }

  if (
    matchesAny(normalized, ["trending", "trending technologies", "popular technologies", "modern technologies"]) ||
    matchesAny(normalized, ["ترند", "تقنيات حديثة", "تقنيات رائجة", "الأدوات الشهيرة"])
  ) {
    return content.messages.trending;
  }

  if (
    matchesAny(normalized, ["best ai assistant", "best assistant", "ai assistant", "assistant"])
  ) {
    return buildToolResponse("assistants", language, content.messages.bestAssistantLead);
  }

  if (matchesAny(normalized, ["مساعد ذكاء", "أفضل مساعد", "افضل مساعد", "مساعد ذكي"])) {
    return buildToolResponse("assistants", language, content.messages.bestAssistantLead);
  }

  if (matchesAny(normalized, ["coding", "developer", "programming", "code", "copilot"])) {
    return buildToolResponse("coding", language);
  }

  if (matchesAny(normalized, ["برمجة", "البرمجة", "للبرمجة", "كود", "للكود", "للمبرمج", "مطورين", "للمطورين"])) {
    return buildToolResponse("coding", language);
  }

  if (matchesAny(normalized, ["video", "create videos", "video creation", "avatar video"])) {
    return buildToolResponse("video", language);
  }

  if (matchesAny(normalized, ["فيديو", "انشاء فيديو", "إنشاء فيديو", "صناعة فيديو", "افاتار"])) {
    return buildToolResponse("video", language);
  }

  if (matchesAny(normalized, ["image", "photo", "art", "generate images", "design"])) {
    return buildToolResponse("image", language);
  }

  if (matchesAny(normalized, ["صور", "صورة", "تصميم", "رسم", "انشاء صور", "إنشاء صور"])) {
    return buildToolResponse("image", language);
  }

  if (matchesAny(normalized, ["voice", "audio", "speech", "text to speech", "voice cloning"])) {
    return buildToolResponse("voice", language);
  }

  if (matchesAny(normalized, ["صوت", "الصوت", "تعليق صوتي", "استنساخ الصوت", "نص الى صوت", "نص إلى صوت"])) {
    return buildToolResponse("voice", language);
  }

  if (matchesAny(normalized, ["agent", "automation", "workflow", "multi-agent"])) {
    return buildToolResponse("agents", language);
  }

  if (matchesAny(normalized, ["وكيل", "وكلاء", "أتمتة", "اوتوميشن", "سير عمل"])) {
    return buildToolResponse("agents", language);
  }

  if (matchesAny(normalized, ["cloud", "infrastructure", "deployment", "api platform"])) {
    return buildToolResponse("cloud", language);
  }

  if (matchesAny(normalized, ["سحابة", "منصة سحابية", "نشر", "api", "واجهة برمجة"])) {
    return buildToolResponse("cloud", language);
  }

  if (matchesAny(normalized, ["research", "lab", "labs", "ai research"])) {
    return buildToolResponse("research", language);
  }

  if (matchesAny(normalized, ["مختبر", "ابحاث", "أبحاث", "مختبرات"])) {
    return buildToolResponse("research", language);
  }

  return content.messages.fallback;
}

function matchesAny(text, patterns) {
  return patterns.some((pattern) => text.includes(pattern));
}

async function requestExternalReply(message, language, config) {
  const response = await fetch(config.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: config.model || "custom",
      language,
      message,
      sections: platformSections,
    }),
  });

  if (!response.ok) {
    throw new Error(`External API request failed with status ${response.status}`);
  }

  const payload = await response.json();
  return payload.reply || generateLocalReply(message, language);
}

async function submitMessage(rawMessage) {
  const message = rawMessage.trim();
  if (!message) {
    return;
  }

  const detectedLanguage = isArabic(message) ? "ar" : "en";
  toggleChatbot(true);
  setLanguage(detectedLanguage);
  addMessage("user", message, detectedLanguage);
  input.value = "";

  const typingRow = addMessage("assistant", "", detectedLanguage, { typing: true });

  try {
    const reply = await YosefAIAssistant.generateReply(message, detectedLanguage);
    await delay(700);
    typingRow.remove();
    addMessage("assistant", reply, detectedLanguage);
  } catch (error) {
    typingRow.remove();
    const fallbackReply =
      detectedLanguage === "ar"
        ? "حدث خطأ أثناء تجهيز الرد الذكي. يتم الآن استخدام الإجابات المحلية داخل الموقع."
        : "There was a problem generating the smart reply. The assistant is using the built-in website knowledge instead.";
    addMessage("assistant", fallbackReply, detectedLanguage);
    addMessage("assistant", generateLocalReply(message, detectedLanguage), detectedLanguage);
    console.error(error);
  }
}

function delay(duration) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, duration);
  });
}

launcherButton.addEventListener("click", () => {
  toggleChatbot();
});

closeButton.addEventListener("click", () => {
  toggleChatbot(false);
});

openChatButton.addEventListener("click", () => {
  toggleChatbot(true);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  submitMessage(input.value);
});

setLanguage(browserLanguage);

