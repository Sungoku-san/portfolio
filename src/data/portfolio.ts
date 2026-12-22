export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  shortcut?: string;
}

export interface SkillGroup {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  span: 'large' | 'medium-wide' | 'medium' | 'small';
  accent: 'cyan' | 'emerald' | 'mono';
  iconName: 'shield' | 'cpu' | 'code' | 'layout';
  items: {
    name: string;
    detail?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  type: 'internship' | 'certification';
  role: string;
  organization: string;
  location: string;
  period: string;
  credentialId: string;
  summary: string;
  tags: string[];
}

export interface RepoLink {
  label: string;
  url: string;
  primary?: boolean;
}

export interface ArchitectureNode {
  stage: string;
  component: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  pitch: string;
  category: string;
  tier: 'featured' | 'secondary';
  primaryLanguage: string;
  license?: string;
  statusLabel: string;
  accent: 'cyan' | 'emerald';
  tags: string[];
  overview: string;
  architectureFlow: string[];
  architectureComponents: ArchitectureNode[];
  securityDesign: string[];
  techStack: {
    group: string;
    items: string[];
  }[];
  repos: RepoLink[];
  liveUrl?: string;
}

export interface PortfolioConfig {
  identity: {
    fullName: string;
    displayName: string;
    shortName: string;
    role: string;
    summaryLine1: string;
    summaryLine2: string;
    location: string;
    openTo: string;
    statusText: string;
    email: string;
    phone: string;
    phoneHref: string;
    github: string;
    githubHandle: string;
    linkedin: string;
    linkedinHandle: string;
    education: {
      degree: string;
      year: string;
      institution: string;
    };
  };
  navigation: NavItem[];
  arsenal: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  socials: SocialLink[];
  contact: {
    headline: string;
    subcopy: string;
  };
}

export const portfolio: PortfolioConfig = {
  identity: {
    fullName: 'MD. MUJEEB UR REHAMAN',
    displayName: 'MD. MUJEEB UR REHAMAN',
    shortName: 'Mujeeb',
    role: 'Cybersecurity Enthusiast • VAPT Intern • Full-Stack & AI Systems Builder',
    summaryLine1: 'B.Tech 4th Year at MVGR College of Engineering (Expected 2027).',
    summaryLine2: 'Based in Visakhapatnam — open to Hyderabad & Remote roles.',
    location: 'Visakhapatnam, India',
    openTo: 'Open to Hyderabad & Remote',
    statusText: 'Available for Cybersecurity / VAPT / AppSec Internships',
    email: 'uuui6680@gmail.com',
    phone: '+91 8919727123',
    phoneHref: 'tel:+918919727123',
    github: 'https://github.com/Sungoku-san',
    githubHandle: '@Sungoku-san',
    linkedin: 'https://www.linkedin.com/in/mujeeb-ur-rehaman-md-6854ab394/',
    linkedinHandle: 'mujeeb-ur-rehaman-md',
    education: {
      degree: 'B.Tech',
      year: '4th Year · Expected 2027',
      institution: 'MVGR College of Engineering',
    },
  },

  navigation: [
    { id: 'overview', label: 'Overview', href: '#overview', shortcut: '1' },
    { id: 'arsenal', label: 'Arsenal', href: '#arsenal', shortcut: '2' },
    { id: 'experience', label: 'Credentials', href: '#experience', shortcut: '3' },
    { id: 'projects', label: 'Projects', href: '#projects', shortcut: '4' },
    { id: 'contact', label: 'Contact', href: '#contact', shortcut: '5' },
  ],

  arsenal: [
    {
      id: 'security',
      eyebrow: '01 · Security Operations',
      title: 'Offensive & Defensive Security',
      subtitle: 'Lab-verified reconnaissance, packet inspection & VAPT workflows.',
      span: 'large',
      accent: 'cyan',
      iconName: 'shield',
      items: [
        { name: 'Kali Linux' },
        { name: 'Nmap' },
        { name: 'Wireshark' },
        { name: 'msfconsole' },
        { name: 'msfvenom' },
        { name: 'Oracle VM VirtualBox' },
        { name: 'VAPT' },
        { name: 'Network Reconnaissance' },
        { name: 'Traffic Analysis' },
      ],
    },
    {
      id: 'python-ai',
      eyebrow: '02 · Applied AI',
      title: 'Python & AI Automation',
      subtitle: 'Async APIs, real-time speech/vision & LLM guardrails.',
      span: 'medium',
      accent: 'emerald',
      iconName: 'cpu',
      items: [
        { name: 'Python' },
        { name: 'FastAPI' },
        { name: 'WebSockets' },
        { name: 'OpenCV' },
        { name: 'Whisper' },
        { name: 'FFmpeg' },
        { name: 'Groq API' },
        { name: 'Google GenAI APIs' },
      ],
    },
    {
      id: 'languages',
      eyebrow: '03 · Core Engineering',
      title: 'Core Languages & Systems',
      subtitle: 'Low-level foundations through typed application stacks.',
      span: 'medium-wide',
      accent: 'mono',
      iconName: 'code',
      items: [
        { name: 'C' },
        { name: 'C++', detail: 'Arduino' },
        { name: 'Java' },
        { name: 'JavaScript' },
        { name: 'TypeScript' },
      ],
    },
    {
      id: 'web-tooling',
      eyebrow: '04 · Interface & CLI',
      title: 'Web, UI & Tooling',
      subtitle: 'High-signal dashboards and reproducible Git workflows.',
      span: 'small',
      accent: 'mono',
      iconName: 'layout',
      items: [
        { name: 'HTML' },
        { name: 'CSS' },
        { name: 'React' },
        { name: 'Git / GitHub' },
        { name: 'Linux CLI' },
      ],
    },
  ],

  experience: [
    {
      id: 'vapt-intern-unicybers',
      type: 'internship',
      role: 'VAPT Intern',
      organization: 'UNICYBERS',
      location: 'Visakhapatnam, India',
      period: '3 Months',
      credentialId: 'UVTZ24060036',
      summary:
        'Hands-on Vulnerability Assessment & Penetration Testing across controlled lab targets, reconnaissance, traffic capture, and remediation reporting.',
      tags: ['VAPT', 'Nmap', 'Wireshark', 'Kali Linux'],
    },
    {
      id: 'ceh-training-unicybers',
      type: 'certification',
      role: 'Certified Ethical Hacker Training Course',
      organization: 'UNICYBERS VTZ LLP (Vizag)',
      location: 'Visakhapatnam, India',
      period: 'June 2024',
      credentialId: 'UVTZ24060036',
      summary:
        'Structured ethical hacking & security fundamentals covering enumeration, exploitation basics, OWASP concepts, and isolated VirtualBox labs.',
      tags: ['Ethical Hacking', 'OWASP', 'VirtualBox'],
    },
  ],

  projects: [
    {
      id: 'threatlens-ids',
      title: 'ThreatLens-IDS & threat-lens-web',
      subtitle: 'Explainable AI Intrusion Detection & SOC Incident Response',
      pitch:
        'ML intrusion detection pairing SHAP explainability, risk scoring, and a RAG Security Copilot.',
      category: 'Blue Team · IDS / XAI',
      tier: 'featured',
      primaryLanguage: 'Python',
      statusLabel: 'Live Demo + Source',
      accent: 'cyan',
      tags: ['Python', 'SHAP', 'RAG', 'Web Security'],
      overview:
        'Traditional signature-based IDS tools miss zero-days and obfuscated payloads, while raw ML alerts suffer from the "black-box problem." ThreatLens pairs supervised classifiers and anomaly detection with SHAP explainability, MITRE ATT&CK mapping, a deterministic Security Risk Engine, and a RAG-backed Security Copilot—delivered alongside a dedicated web console (`threat-lens-web`) and automated PDF reporting.',
      architectureFlow: [
        'Network / CSV Telemetry',
        'Preprocessing Pipeline',
        'ML Classifier + Anomaly Engine',
        'SHAP Explainability + Risk Engine',
        'MITRE ATT&CK & RAG Copilot',
        'SOC Dashboard & PDF Report',
      ],
      architectureComponents: [
        {
          stage: '01',
          component: 'ML & Anomaly Pipeline',
          detail:
            'Combines supervised classification and unsupervised anomaly scoring on preprocessed network flow datasets (`test_dataset_1000.csv` harness included).',
        },
        {
          stage: '02',
          component: 'Explainability & Deterministic Risk Engine',
          detail:
            'Pairs SHAP feature attributions with rule-grounded severity scoring so analysts see exact evidence behind every alert rather than blind confidence scores.',
        },
        {
          stage: '03',
          component: 'RAG Security Copilot',
          detail:
            'Integrates Groq and Google GenAI APIs with document parsing (`pypdf`, `docx2txt`) for contextual incident triage, MITRE ATT&CK lookup, and remediation guidance.',
        },
        {
          stage: '04',
          component: 'Web API & Forensics Layer',
          detail:
            'Flask backend (`app.py`, `index.py`) deployed on Vercel with JWT-backed auth flows and automated ReportLab incident summary PDFs.',
        },
      ],
      securityDesign: [
        'Separates statistical confidence from deterministic risk scoring to reduce false-positive alert fatigue.',
        'Grounds LLM copilot responses in retrieved security docs (RAG) rather than unconstrained generation.',
        'Environment-isolated API credentials via `.env.example` patterns and JWT session handling (`PyJWT`).',
        'Dual-repository separation between the IDS engine (`ThreatLens-IDS`) and the operator web interface (`threat-lens-web`).',
      ],
      techStack: [
        { group: 'Core & ML', items: ['Python', 'NumPy', 'Pandas', 'SHAP', 'Matplotlib'] },
        { group: 'AI & RAG', items: ['Groq API', 'Google GenAI', 'pypdf', 'docx2txt'] },
        { group: 'Web & Security', items: ['Flask', 'JavaScript', 'HTML/CSS', 'PyJWT', 'ReportLab'] },
        { group: 'Deployment', items: ['Vercel', 'Test Harness'] },
      ],
      repos: [
        {
          label: 'ThreatLens-IDS',
          url: 'https://github.com/Sungoku-san/ThreatLens-IDS',
          primary: true,
        },
        {
          label: 'threat-lens-web',
          url: 'https://github.com/Sungoku-san/threat-lens-web',
        },
      ],
      liveUrl: 'https://threat-lens-web.vercel.app',
    },
    {
      id: 'ultron',
      title: 'Ultron',
      subtitle: 'Privacy-First, Voice-Capable Personal AI Orchestrator',
      pitch:
        'Windows AI orchestrator with local memory, runtime guardrails, and Kali Linux VM bridge.',
      category: 'Privacy-First AI · Systems',
      tier: 'featured',
      primaryLanguage: 'Python',
      license: 'Apache-2.0',
      statusLabel: 'Apache-2.0',
      accent: 'emerald',
      tags: ['Python', 'Privacy-First', 'Kali VM', 'Rust'],
      overview:
        'Voice-capable, privacy-first personal AI orchestrator for Windows built on top of OpenJarvis. Bridges multi-browser automation, OS/device control, local semantic memory, deterministic Python runtime guardrails, and a scoped Kali Linux VM bridge—keeping audio, screenshots, and secrets strictly local by default.',
      architectureFlow: [
        'Explicit User Trigger',
        'privacy_guard.py Redaction',
        'security_guard.py Policy Gate',
        'Local Ollama / Cloud Router',
        'OS / Browser / Kali VM Bridge',
        'Local Memory & Spoken Reply',
      ],
      architectureComponents: [
        {
          stage: '01',
          component: 'Deterministic Guardrail Layer',
          detail:
            '`privacy_guard.py` and `security_guard.py` enforce secret redaction, authorized-target scoping (`authorized_targets.json`), and confirmation on high-risk actions in Python.',
        },
        {
          stage: '02',
          component: 'Kali Linux VM Bridge',
          detail:
            '`kali_bridge.py` connects Windows orchestration to an isolated Kali Linux VM for structured, authorized lab automation without exposing host OS permissions.',
        },
        {
          stage: '03',
          component: 'Voice, Vision & Multi-Device Control',
          detail:
            '`ultron_voice.py`, `vision_control.py`, and `ultron_tools.py` handle on-demand speech, screen-reading automation, browser control, and optional Telegram relay.',
        },
        {
          stage: '04',
          component: 'Polyglot Runtime & Memory',
          detail:
            'Python orchestration paired with Rust and TypeScript desktop/frontend modules and `ultron_memory.py` local semantic storage.',
        },
      ],
      securityDesign: [
        'Zero background surveillance: no passive microphone listener, screen-capture loop, or telemetry running on import or while idle.',
        'Secret & PII scrubber (`sanitize_for_llm`) strips API keys (`sk-`, `AIza`, `gsk_`, `ghp_`, `AKIA`), JWTs, Bearer tokens, PEM keys, and OTPs before egress or logging.',
        'Human-in-the-loop confirmation holds risky actions until explicitly approved.',
        'Documented self-audit (`SECURITY-ASSESSMENT.md` & `PRIVACY_POLICY.md`) mapped against OWASP Top 10 and OWASP LLM Top 10; analytics disabled by default.',
      ],
      techStack: [
        { group: 'Orchestration', items: ['Python', 'Rust', 'TypeScript', 'PowerShell'] },
        { group: 'Security & Privacy', items: ['privacy_guard.py', 'security_guard.py', 'Kali VM Bridge'] },
        { group: 'AI & Media', items: ['Ollama (Local LLM)', 'Voice / STT', 'Local Vision', 'Semantic Memory'] },
        { group: 'Hygiene', items: ['Docker', 'Apache-2.0', 'SECURITY-ASSESSMENT.md'] },
      ],
      repos: [
        {
          label: 'Ultron Repo',
          url: 'https://github.com/Sungoku-san/ultron',
          primary: true,
        },
      ],
    },
    {
      id: 'sentinel-ai',
      title: 'SentinelAI',
      subtitle: 'AI-Driven Adaptive Honeypot & Attack Analysis',
      pitch:
        'Multi-protocol SSH/HTTP/FTP/Telnet honeypot with ML triage and dynamic tarpitting.',
      category: 'Deception · Threat Intel',
      tier: 'featured',
      primaryLanguage: 'Python',
      statusLabel: 'Live Demo + Source',
      accent: 'cyan',
      tags: ['Python', 'FastAPI', 'Scikit-Learn', 'MongoDB'],
      overview:
        'Custom-built adaptive honeypot designed to attract unauthorized probes, fingerprint attacker behavior in real time, and slow down repeat offenders. Combines socket-based protocol emulators with a RandomForest classifier, MITRE ATT&CK tactic mapping, dynamic tarpitting, decoy directories, and a FastAPI + MongoDB dashboard.',
      architectureFlow: [
        'SSH / HTTP / FTP / Telnet Emulators',
        'Scapy Inspection & Capture',
        'RandomForest + XAI Rationale',
        'MITRE ATT&CK & Tarpit',
        'FastAPI + MongoDB Store',
        'Telegram / SMTP & PDF Reports',
      ],
      architectureComponents: [
        {
          stage: '01',
          component: 'Multi-Protocol Socket Emulators',
          detail:
            'Custom emulators for SSH (`paramiko`), HTTP, FTP, and Telnet capture authentication attempts, shell commands, and scanning signatures.',
        },
        {
          stage: '02',
          component: 'Behavioral ML & XAI Engine',
          detail:
            'Offline/bootstrap-trained `RandomForestClassifier` tags attacker intent and maps command traces to MITRE ATT&CK tactics with readable explanations.',
        },
        {
          stage: '03',
          component: 'Dynamic Tarpitting & Decoys',
          detail:
            'Progressively throttles repeated auth failures and redirects persistent scanners into interactive mock shells populated with dynamic decoy folders.',
        },
        {
          stage: '04',
          component: 'FastAPI Control Plane & Alerting',
          detail:
            'Async FastAPI + Motor (MongoDB) backend with JWT/bcrypt auth, Telegram & SMTP alerting, and ReportLab PDF + CSV forensic exports.',
        },
      ],
      securityDesign: [
        'Strict isolation between attacker-facing mock shells and underlying host OS execution.',
        'Hardened admin API with OAuth2/JWT tokens (`PyJWT`), salted `bcrypt` password hashing, and `cryptography` primitives.',
        'Pydantic schema validation across every ingestion and dashboard route.',
        'Containerized deployment support via `Dockerfile` and `docker-compose.yml`.',
      ],
      techStack: [
        { group: 'Backend & Data', items: ['FastAPI', 'Uvicorn', 'Pydantic', 'MongoDB (Motor)'] },
        { group: 'Deception & Net', items: ['Paramiko', 'Scapy', 'HTTP / FTP / Telnet'] },
        { group: 'ML & Reporting', items: ['Scikit-Learn', 'Pandas', 'NumPy', 'ReportLab'] },
        { group: 'Auth & Ops', items: ['PyJWT', 'bcrypt', 'Cryptography', 'Docker'] },
      ],
      repos: [
        {
          label: 'SentinelAI Repo',
          url: 'https://github.com/Sungoku-san/SentinelAI',
          primary: true,
        },
      ],
      liveUrl: 'https://sentinel-ai-two-azure.vercel.app',
    },
    {
      id: 'linguabridge',
      title: 'LinguaBridge',
      subtitle: 'Real-Time Speech-to-English Voice Translator',
      pitch:
        'Multilingual voice translator with live waveform, Python NLP cleanup, and auto-playing English TTS.',
      category: 'Applied AI · Voice / NLP',
      tier: 'secondary',
      primaryLanguage: 'JavaScript',
      statusLabel: 'Live Demo + Source',
      accent: 'emerald',
      tags: ['JavaScript', 'NLP', 'Flask', 'TTS'],
      overview:
        'Unlike text-only translators, LinguaBridge treats spoken English voice as the primary output. Users speak naturally across 20+ source languages while a custom Python NLP module (`nlp_engine.py`) strips filler tokens and normalizes sentence boundaries before delivering contextual English translation via auto-playing Web Speech synthesis with pitch, accent, and speed controls.',
      architectureFlow: [
        'Web Speech API Input',
        'Canvas Audio Waveform',
        'Python NLP Pre-Processor',
        'Translation Backend',
        'English TTS + Local History',
      ],
      architectureComponents: [
        {
          stage: '01',
          component: 'Live Speech & Waveform Capture',
          detail:
            'Captures multilingual microphone streams with the Web Speech API and renders live amplitude feedback using Web Audio `AnalyserNode` on HTML5 Canvas.',
        },
        {
          stage: '02',
          component: 'Python NLP Pre-Processing',
          detail:
            'Custom `PythonNLPEngine` removes hesitation artifacts ("um", "uh", stutters), tokenizes text, and cleans sentence boundaries prior to translation.',
        },
        {
          stage: '03',
          component: 'Translation Service & Voice Synthesis',
          detail:
            'Python Flask/CORS backend paired with `window.speechSynthesis` playback, accent, pitch, and speed controls.',
        },
      ],
      securityDesign: [
        'Client-side session history stays strictly in browser LocalStorage—no centralized voice-recording storage.',
        'Environment-scoped translation API keys loaded via `python-dotenv` rather than hardcoded client secrets.',
        'Explicit user microphone trigger with immediate stop/pause control and zero background recording.',
      ],
      techStack: [
        { group: 'Backend & NLP', items: ['Python', 'Flask', 'Flask-CORS', 'Custom NLP Engine'] },
        { group: 'Frontend & Audio', items: ['JavaScript (ES6+)', 'HTML5 Canvas', 'Web Speech API', 'Web Audio API', 'TTS'] },
        { group: 'Persistence', items: ['LocalStorage Replay', 'Vercel'] },
      ],
      repos: [
        {
          label: 'LinguaBridge Repo',
          url: 'https://github.com/Sungoku-san/languabridge',
          primary: true,
        },
      ],
      liveUrl: 'https://languabridge.vercel.app',
    },
  ],

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/Sungoku-san',
      url: 'https://github.com/Sungoku-san',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/mujeeb-ur-rehaman-md',
      url: 'https://www.linkedin.com/in/mujeeb-ur-rehaman-md-6854ab394/',
    },
  ],

  contact: {
    headline: "Let's build or secure something real.",
    subcopy:
      'Open to Cybersecurity, VAPT, and AppSec internships in Visakhapatnam, Hyderabad, or remote.',
  },
};
