import {
  Project,
  SkillGroup,
  EducationItem,
  ExperienceItem,
  CertificationItem,
} from "../types";

export const personalData = {
  name: "Kashan Abid Magasi",
  shortName: "Kashan Abid",
  title: "AI/ML Engineer",
  roles: [
    "AI/ML Engineer",
    "Computer Vision Developer",
    "Backend Developer",
    "AI Automation Specialist",
  ],
  bio: "Artificial Intelligence undergraduate and aspiring Machine Learning Engineer with hands-on experience in computer vision, deep learning, AI automation, backend development, and machine learning model building. Skilled in Python, Django, Scikit-learn, TensorFlow, OpenCV, NumPy, Pandas, Matplotlib, and PyTorch. Experienced in developing AI-powered systems, RESTful APIs, automation workflows, computer vision projects, and machine learning models, with a strong foundation in model training, evaluation, debugging, and testing.",
  degree: "BS Artificial Intelligence",
  university: "The Islamia University of Bahawalpur",
  location: "Muzaffargarh, Pakistan",
  email: "chandkhan199014@gmail.com",
  phone: "+92 314 9610174",
  whatsappNumber: "923149610174",
  status: "Open to Opportunities",
  resumeUrl: "https://drive.google.com/file/d/1EpKWCAXwN47USs0TZxilZb1ZlqmfjgJx/view?usp=sharing",
  nationality: "Pakistani",

  socials: {
    linkedin: "https://www.linkedin.com/in/kashan-abid-magasi-7837bb338/",
    github: "https://github.com/Kashan1272",
    whatsapp: "https://wa.me/923149610174",
    discord: "https://discord.com/invite/NgJetzqw",
    tiktok: "https://www.tiktok.com/@kashanmagsi?_r=1&_t=ZS-98IHW8oKASb",
    instagram:
      "https://www.instagram.com/kashan_magsi?igsh=MW5hN3VoZjU5dWM1ag==",
    facebook: "https://www.facebook.com/share/1DN6qgUASj/",
  },
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend Development",
    icon: "Server",
    skills: [
      { name: "Django", icon: "Layers" },
      { name: "RESTful APIs", icon: "Plug" },
      { name: "API Development", icon: "Code2" },
      { name: "Backend Systems", icon: "Network" },
      { name: "Debugging & Testing", icon: "Bug" },
    ],
  },
  {
    category: "Machine Learning",
    icon: "Brain",
    skills: [
      { name: "ML Algorithms", icon: "GitFork" },
      { name: "Model Training", icon: "Activity" },
      { name: "Model Evaluation", icon: "CheckCircle2" },
      { name: "Scikit-learn", icon: "Cpu" },
      { name: "TensorFlow", icon: "Boxes" },
      { name: "PyTorch", icon: "Flame" },
      { name: "EDA", icon: "LineChart" },
    ],
  },
  {
    category: "Data Analysis",
    icon: "BarChart3",
    skills: [
      { name: "NumPy", icon: "Binary" },
      { name: "Pandas", icon: "Table" },
      { name: "Matplotlib", icon: "AreaChart" },
    ],
  },
  {
    category: "Computer Vision & NLP",
    icon: "Eye",
    skills: [
      { name: "OpenCV", icon: "Camera" },
      { name: "YOLO Basics", icon: "Crosshair" },
      { name: "Computer Vision", icon: "Image" },
      { name: "NLP", icon: "MessageSquareText" },
    ],
  },
  {
    category: "AI & Automation",
    icon: "Bot",
    skills: [
      { name: "AI Automation", icon: "Wand2" },
      { name: "RAG-Based Assistant", icon: "BookOpen" },
      { name: "Multi-Tool AI Agent", icon: "Wrench" },
      { name: "Gmail Automation", icon: "Mail" },
      { name: "WhatsApp Automation", icon: "MessageCircle" },
    ],
  },
  {
    category: "Full Stack Development",
    icon: "Globe",
    skills: [
      { name: "React", icon: "Code2" },
      { name: "Web Apps", icon: "Globe" },
      { name: "Admin Panels", icon: "LayoutDashboard" },
      { name: "API Integration", icon: "Plug" },
      { name: "Vercel Deployment", icon: "Rocket" },
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    degree: "Matriculation",
    institution: "Misali Zakriya Boys Higher Secondary School, Muzaffargarh",
    period: "2019 - 2021",
    details: "Secondary school education with science subjects.",
    icon: "School",
  },

  {
    degree: "Pre-Medical",
    institution: "Punjab Group of Colleges, Muzaffargarh",
    period: "2021 - 2023",
    details:
      "Higher secondary education with core focus on chemistry, physics, and problem solving.",
    icon: "Building2",
  },

  {
    degree: "Bachelor of Artificial Intelligence",
    institution: "The Islamia University of Bahawalpur",
    period: "2024 - Ongoing",
    details:
      "Focusing on Deep Learning, Computer Vision, Pattern Recognition, and Machine Learning Systems.",
    icon: "GraduationCap",
  },
];

export const experienceData: ExperienceItem[] = [
  {
    role: "Backend Developer Intern",
    company: "Enigmatix Pvt Ltd",
    period: "Feb 2025 - May 2026",
    points: [
      "Developed backend applications using Python, Django, and RESTful APIs with a focus on scalable architecture.",
      "Improved API performance, debugging, and backend optimization to enhance system efficiency.",
    ],
  },
  {
    role: "AI and Automation Intern",
    company: "Nexe-Agent",
    period: "May 2026 - June 2026",
    points: [
      "Gained hands-on experience in AI automation, including WhatsApp/Gmail automation, RAG assistants, and AI agents.",
      "Built practical automation workflows while strengthening skills in AI tools and intelligent task automation.",
    ],
  },
  {
    role: "AI & Machine Learning Intern",
    company: "Adeeb Technology Lab",
    period: "May 2026 - August 2026",
    points: [
      "Developed AI-powered applications using Python, ML, and LLMs, including an AI Interview Agent, AI chatbots, and automation systems.",
      "Built and optimized intelligent AI solutions for prediction, data analysis, and real-world problem solving.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "10 Pearls",
    period: "August 2026 - September 2026",
    points: [
      "Built end-to-end Machine Learning and MLOps projects.",
      "Gained hands-on experience with data science, model training, EDA, feature pipelines, and live model deployment.",
    ],
  },
];

export const projectsData: Project[] = [
  {
    id: "aqi-predictor",
    title: "Pearls AQI Predictor",
    description:
      "A real-time air quality predictor that forecasts AQI for the next 72 hours. Data is collected hourly and the model is retrained daily to stay accurate. Built with Python and Streamlit, with the feature store and model registry on Hopsworks.",
    tags: ["Python", "API Integration", "EDA", "Model Deployment", "Hopsworks"],
    demoUrl: "https://aqiprediction-ai.streamlit.app/",
    githubUrl: "https://github.com/Kashan1272/Aqi_prediction.git",
    category: "ml",
    imagePlaceholderColor: "from-zinc-900 to-emerald-950/70",
  },
  {
    id: "lead-hunter",
    title: "Adeeb AI Lead Hunter",
    description:
      "A real-time lead generation tool built on free APIs that gathers leads for selected cities, produces an audit and a cold-calling script for each, and provides a workspace to track lead progress.",
    tags: ["React", "API Integration", "Web Scraping"],
    demoUrl: "https://adeeb-lead-hunter-web-app-six.vercel.app/",
    githubUrl: "https://github.com/AdeebTechLab/Adeeb-Lead-Hunter-WebApp.git",
    category: "backend",
    imagePlaceholderColor: "from-zinc-900 to-emerald-950/70",
  },
  {
    id: "quran-lms",
    title: "Quran LMS — Learning Management System",
    description:
      "A full-featured Quran Learning Management System with separate Admin, Teacher, and Student panels for managing classes, tracking student progress, and streamlining online Quran education.",
    tags: ["LMS", "Full-Stack", "Admin Panel", "Web App"],
    demoUrl: "https://madrasa-lms-web-app.vercel.app/",
    githubUrl: "https://github.com/Kashan1272/lms",
    category: "backend",
    imagePlaceholderColor: "from-indigo-950/80 to-zinc-900",
  },
  {
    id: "adeeb-chatbot",
    title: "Adeeb AI Chatbot",
    description:
      "Intelligent AI-powered conversational chatbot assistant built with natural language interaction, user session management, and responsive AI conversation capabilities.",
    tags: ["AI Chatbot", "Vercel", "NLP", "Python"],
    demoUrl: "https://adeeb-a-ichatbot.vercel.app/",
    githubUrl: "https://github.com/Kashan1272/Adeeb-AIchatbot",
    category: "automation",
    imagePlaceholderColor: "from-teal-900/80 to-emerald-950",
  },
  {
    id: "interview-agent",
    title: "Adeeb AI Interview Agent",
    description:
      "An AI-powered interview platform that conducts voice-based mock interviews, generates context-aware questions, analyzes candidate responses, and provides real-time feedback with detailed performance insights.",
    tags: ["AI", "OpenAI", "TTS", "Answer Analysis", "Python", "Follow-up Questions"],
    demoUrl: "",
    githubUrl: "https://github.com/AdeebTechLab/Adeeb-AI-Voice-interview-Agent-Desktop",
    category: "automation",
    imagePlaceholderColor: "from-slate-900 to-indigo-950",
  },
  {
    id: "gmail-automation-dashboard",
    title: "Gmail Automation Dashboard",
    description:
      "An end-to-end Gmail automation dashboard built with Python and Streamlit, featuring OAuth 2.0 authentication, scheduled email sending, real-time activity monitoring, and CSV export reporting.",
    tags: ["Python", "Streamlit", "Gmail API", "OAuth 2.0"],
    demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7459487874368053249/",
    githubUrl: "https://github.com/Kashan1272/GmailAutomation",
    category: "automation",
    imagePlaceholderColor: "from-cyan-950/80 to-zinc-900",
  },
  {
    id: "rag-assistant",
    title: "RAG-Based Knowledge Assistant",
    description:
      "Retrieval-based AI assistant that answers questions from knowledge sources using AI automation concepts.",
    tags: ["RAG", "AI Agent", "Python", "Automation"],
    demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7466550149671178240/",
    githubUrl: "https://github.com/Kashan1272/RAG-based-Assistant",
    category: "automation",
    imagePlaceholderColor: "from-indigo-950/80 to-zinc-900",
  },
  {
    id: "multitool-agent",
    title: "Multi-Tool AI Agent",
    description:
      "An AI agent workflow that connects multiple tools within one assistant to handle different automation tasks.",
    tags: ["AI Agent", "Workflow", "Python", "Automation"],
    demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7464943151741415425/",
    githubUrl: "https://github.com/Kashan1272/multi-agent-app",
    category: "automation",
    imagePlaceholderColor: "from-zinc-800 to-zinc-950",
  },
  {
    id: "whatsapp-automation",
    title: "WhatsApp Automation",
    description:
      "Local WhatsApp automation workflows built for task handling and message-based automation.",
    tags: ["Python", "WhatsApp API", "Workflow", "Automation"],
    demoUrl: "https://www.linkedin.com/in/kashan-abid-magasi-7837bb338/",
    githubUrl: "https://github.com/Kashan1272/whatsapp_automation",
    category: "automation",
    imagePlaceholderColor: "from-emerald-900/60 to-zinc-900",
  },
  {
    id: "language-translation-tool",
    title: "AI Language Translation Tool",
    description:
      "A fully functional real-time language translation tool built with Python and Streamlit, supporting 100+ languages with auto-detection and text-to-speech output.",
    tags: ["Python", "Streamlit", "NLP", "Text-to-Speech"],
    demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7456315307595358209/",
    githubUrl: "https://github.com/Kashan1272/CodeAlpha_Language-Translation-Tool",
    category: "ml",
    imagePlaceholderColor: "from-zinc-900 to-emerald-950/70",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: "Backend Intern Certificate",
    issuer: "Enigmatix",
    icon: "Server",
  },
  {
    title: "AI and Automation",
    issuer: "Nexe-Agent",
    icon: "Bot",
  },
  {
    title: "AI and Machine Learning",
    issuer: "Adeeb Tech Lab",
    icon: "Code",
  },
  {
    title: "Machine Learning Certificate",
    issuer: "SimpliLearn",
    icon: "Brain",
  },
  {
    title: "Data Analyst",
    issuer: "Google",
    icon: "BarChart3",
  },
];
