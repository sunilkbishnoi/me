/* ------------------------------------------------------------------ *
 *  Single source of truth for the portfolio + the printable resume.
 *  Every section on the page and inside the receipt reads from here.
 * ------------------------------------------------------------------ */

export type ContactItem = { label: string; value: string; href?: string };

export const CONTACT: ContactItem[] = [
  { label: "PHONE", value: "+91 96870 55205", href: "tel:+919687055205" },
  { label: "EMAIL", value: "sunilkbishnoi83@gmail.com", href: "mailto:sunilkbishnoi83@gmail.com" },
  { label: "WORK", value: "contact@sunilbishnoi.in", href: "mailto:contact@sunilbishnoi.in" },
  { label: "SITE", value: "sunilbishnoi.in", href: "https://sunilbishnoi.in" },
  {
    label: "LINKEDIN",
    value: "in/sunilkbishnoi",
    href: "https://www.linkedin.com/in/sunilkbishnoi",
  },
  {
    label: "TRYHACKME",
    value: "p/sunilbishnoi",
    href: "https://tryhackme.com/p/sunilbishnoi",
  },
  { label: "GITHUB", value: "sunilkbishnoi", href: "https://github.com/sunilkbishnoi" },
  { label: "BASED", value: "Vadodara, Gujarat · India" },
];

export const PROFILE =
  "Cybersecurity and infrastructure professional based in Vadodara, India. Currently at IndianOil Corporation Limited — Gujarat Refinery, working across network operations, data center operations and identity & access management while completing a B.Tech in Computer Science & Engineering. Previously a Cybersecurity Intern at iSecurify (under Allianz Cloud Pvt. Ltd.), with hands-on exposure to security monitoring, vulnerability assessment, SIEM platforms and security documentation. Comfortable on both sides of the SOC — blue-team detection and response as well as red-team assessment — with Python and Bash automation and a personal SOC lab for continuous practice.";

export const STATS: Array<[string, string, string]> = [
  ["NOW", "ROLE", "INDIANOIL · GUJARAT REFINERY"],
  ["03", "DOMAINS", "NETWORK · DATA CENTER · IAM"],
  ["08.23", "CGPA", "B.TECH · CSE"],
  ["25+", "TOOLS", "OFFENSIVE + DEFENSIVE"],
];

export const TYPED_PHRASES = [
  "CYBERSECURITY & INFRASTRUCTURE.",
  "NETWORKING // DATA CENTER // IAM.",
  "DEFEND · ATTACK · AUTOMATE · RESEARCH.",
  "LEARNING CLOUD SECURITY.",
];

/* ----------------------------- SECTORS ----------------------------- */

export type Sector = {
  code: string;
  title: string;
  subtitle: string;
  thesis: string;
  body: string;
  capabilities: string[];
  tools: string[];
  deliverables: string[];
  practice: string;
  usedAt: string;
};

export const SECTORS: Sector[] = [
  {
    code: "01",
    title: "DEFEND",
    subtitle: "Blue team · Detection & response",
    thesis: "Visibility first. Then detection, then response.",
    body: "I build the telemetry and the playbooks that turn raw logs into decisions — from endpoint agents and log onboarding to alert triage, incident notes and response actions.",
    capabilities: [
      "Log onboarding, normalization and correlation across endpoint, network and Linux sources",
      "SIEM monitoring, alert triage and escalation with Splunk and Wazuh",
      "Detection rules and alert tuning backed by Sysmon-rich endpoint telemetry",
      "Endpoint hardening and EDR fundamentals across Windows and Linux",
      "Incident response lifecycle — triage, containment, eradication, recovery, lessons learned",
      "Threat-hunting hypotheses and IOC sweeps against collected logs",
    ],
    tools: ["Splunk", "Wazuh", "Sysmon", "Snort", "pfSense", "EDR"],
    deliverables: ["Detection rules", "IR playbooks", "Incident reports", "Log source maps"],
    practice:
      "Home SOC Lab (Wazuh · Sysmon · Ubuntu · Win10) · iSecurify internship — security monitoring & incident handling",
    usedAt: "Monitoring & incident handling support (iSecurify) + Home SOC Lab",
  },
  {
    code: "02",
    title: "ATTACK",
    subtitle: "Offensive security · VAPT",
    thesis: "Understand the adversary to build the defence.",
    body: "Hands-on penetration testing and vulnerability assessment across web, network and wireless surfaces — mapped to OWASP guidance and always ending in a clear, prioritised remediation path.",
    capabilities: [
      "Web application testing mapped to the OWASP Top 10",
      "Network reconnaissance, port scanning and service enumeration",
      "Vulnerability assessment with Nessus and OpenVAS, validated manually",
      "Controlled exploitation and proof-of-concept development in lab environments",
      "Credential auditing, password attacks and wireless lab exercises with Hydra, John and Aircrack-ng",
      "OSINT and reconnaissance mapping with Maltego",
      "Severity-rated findings with reproduction steps and concrete fixes",
    ],
    tools: [
      "Burp Suite",
      "OWASP ZAP",
      "Nmap",
      "Metasploit",
      "Nessus",
      "OpenVAS",
      "Hydra",
      "John the Ripper",
      "Aircrack-ng",
      "Maltego",
    ],
    deliverables: ["VAPT reports", "Proof-of-concept notes", "Remediation checklists"],
    practice:
      "Web VAPT walkthroughs on DVWA · TryHackMe rooms · iSecurify internship — VAPT tooling & endpoint security",
    usedAt: "VAPT tooling exposure (iSecurify) + web VAPT walkthroughs + TryHackMe",
  },
  {
    code: "03",
    title: "AUTOMATE",
    subtitle: "Scripting · Security engineering",
    thesis: "If it runs twice, script it.",
    body: "Python and Bash tooling that removes the repetitive parts of security operations — recon wrappers, output parsers, log triage helpers and report generators that keep results consistent.",
    capabilities: [
      "Python tooling for recon automation and structured output parsing",
      "Bash scripts for Linux triage, routine checks and daily operational tasks",
      "Nmap output parsing into clean, triage-ready summaries",
      "Log parsing and alert-enrichment helpers for SOC workflows",
      "Git-based versioning and documentation for scripts and write-ups",
      "Dockerised lab environments for repeatable testing",
    ],
    tools: ["Python", "Bash", "Scapy", "Nmap", "Linux CLI", "Git", "Docker"],
    deliverables: ["Network Recon Toolkit", "Parsers & helpers", "Operational runbooks"],
    practice: "Network Recon Toolkit project · Linux fundamentals labs · daily CLI workflow",
    usedAt: "Network Recon Toolkit + daily Linux CLI practice",
  },
  {
    code: "04",
    title: "RESEARCH",
    subtitle: "R&D · Documentation · Learning in public",
    thesis: "What is not documented does not compound.",
    body: "Security R&D support, control testing and a steady stream of public notes — TryHackMe write-ups, CTF logs and process documentation that make the next investigation faster.",
    capabilities: [
      "Control testing and evidence gathering in lab and classroom environments",
      "Process documentation for IT and security workflows",
      "Step-by-step TryHackMe room notes and CTF write-ups",
      "A structured public knowledge base at sunilbishnoi.in",
      "Comparative tool notes — what each tool proves and where it fits",
      "Continuous learning plans across blue team, red team and cloud security",
    ],
    tools: ["TryHackMe", "Markdown", "GitHub", "Labs"],
    deliverables: ["Security write-ups", "Lab notes", "Process documentation"],
    practice:
      "sunilbishnoi.in · TryHackMe paths (Pre Security · SOC Level 1) · iSecurify R&D support",
    usedAt: "sunilbishnoi.in + TryHackMe paths + R&D support (iSecurify)",
  },
];

/* ---------------------------- EXPERIENCE --------------------------- */

export type Experience = {
  tag: string;
  role: string;
  org: string;
  orgNote?: string;
  orgHref?: string;
  site: string;
  mode: string;
  timeline: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    tag: "CURRENT_ROLE",
    role: "Network · Data Center · IAM",
    org: "IndianOil Corporation Limited",
    site: "Gujarat Refinery · India",
    mode: "Current · Infrastructure + Security",
    timeline: "Present",
    summary:
      "Supporting the infrastructure backbone of Gujarat Refinery across network operations, data center availability and identity & access management — the operational foundation a security career is built on.",
    bullets: [
      "Network operations and infrastructure support — connectivity checks, device health and day-to-day network issues",
      "Data center operations — availability, routine operations and on-site infrastructure support",
      "Identity & access management (IAM) — access requests, user lifecycle and access hygiene",
      "Documentation of network, data center and IAM processes for auditability",
      "Incident awareness and escalation along network, endpoint and access paths",
      "Cloud security practices — studying how cloud controls map to on-prem infrastructure",
    ],
    stack: ["Network Ops", "Data Center", "IAM", "Documentation", "Cloud Security (learning)"],
  },
  {
    tag: "PREVIOUS_ROLE",
    role: "Cybersecurity Intern",
    org: "iSecurify",
    orgNote: "under Allianz Cloud Pvt. Ltd.",
    orgHref: "https://allianzcloud.com/",
    site: "Vadodara · On-Site",
    mode: "Completed · Internship",
    timeline: "During B.Tech",
    summary:
      "Hands-on security internship covering the day-to-day of a security services team: monitoring, assessment, tooling and documentation.",
    bullets: [
      "Security monitoring and incident handling support on active engagements",
      "Vulnerability assessment and clear, evidence-backed reporting",
      "Hands-on with SIEM platforms — alert review and basic correlation",
      "VAPT tools and endpoint security — recon, scanning and hardening checks",
      "Documentation of IT and security processes for internal handover",
      "Cybersecurity research and R&D support for ongoing work",
    ],
    stack: ["Security Monitoring", "VAPT", "SIEM", "Endpoint Security", "Documentation"],
  },
];

export const CURRENT_SCOPE = [
  {
    name: "Network operations",
    detail: "Connectivity checks, device health and operational support across refinery networks.",
  },
  {
    name: "Data center operations",
    detail: "Availability, routine data center operations and on-site infrastructure support.",
  },
  {
    name: "Identity & access",
    detail: "Access requests, user lifecycle and access hygiene across enterprise systems.",
  },
  {
    name: "Cloud security · learning",
    detail: "Mapping cloud controls and shared-responsibility models to on-prem practice.",
  },
];

/* ---------------------------- EDUCATION ---------------------------- */

export type EducationItem = {
  years: string;
  title: string;
  place: string;
  detail: string;
  notes: string[];
};

export const EDUCATION: EducationItem[] = [
  {
    years: "2023 — 2027",
    title: "B.TECH · COMPUTER SCIENCE & ENGINEERING (CSN)",
    place: "ITM (SLS) Baroda University",
    detail: "CGPA 8.23",
    notes: [
      "Core: computer networks, operating systems, databases and programming",
      "Security interest: network defence, VAPT and cloud security fundamentals",
      "Running parallel security labs and TryHackMe alongside coursework",
    ],
  },
  {
    years: "2020 — 2022",
    title: "HIGHER SECONDARY · CLASS 11–12 · SCIENCE · GSEB",
    place: "SSV School 2",
    detail: "12th Result 68%",
    notes: ["Science stream — the foundation for engineering", "GSEB board"],
  },
  {
    years: "—— 2020",
    title: "SECONDARY · CLASS 6–10 · GSEB",
    place: "Shree Narayana International School",
    detail: "10th Result 82%",
    notes: ["GSEB board", "Consistent academic performance"],
  },
];

/* ------------------------- CAPABILITY MATRIX ----------------------- */

export type SkillLevel = "Learning" | "Hands-on" | "Working";

export type SkillGroup = {
  key: string;
  level: SkillLevel;
  note: string;
  items: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    key: "NETWORKING",
    level: "Working",
    note: "Traffic analysis and firewalling, plus the day-to-day of network operations.",
    items: ["Traffic analysis", "Firewall rules", "Port & service enumeration"],
  },
  {
    key: "SIEM / MONITORING",
    level: "Hands-on",
    note: "Log correlation, alert triage and threat hunting across collected telemetry.",
    items: ["Log correlation", "Alert triage", "Threat hunting", "Splunk / Wazuh"],
  },
  {
    key: "VAPT",
    level: "Hands-on",
    note: "Vulnerability assessment and pen-test workflows from recon to remediation.",
    items: ["OWASP Top 10", "Recon & enumeration", "Exploit validation", "Reporting"],
  },
  {
    key: "ENDPOINT",
    level: "Hands-on",
    note: "Endpoint hardening and detection with rich Sysmon telemetry on Windows and Linux.",
    items: ["Hardening", "Sysmon telemetry", "Detection & response"],
  },
  {
    key: "IAM",
    level: "Working",
    note: "Identity and access management operations with least-privilege hygiene.",
    items: ["Access requests", "User lifecycle", "Access reviews"],
  },
  {
    key: "DATA CENTER",
    level: "Working",
    note: "Data center operations, availability and on-site infrastructure support.",
    items: ["DC operations", "Availability", "Infrastructure support"],
  },
  {
    key: "SCRIPTING",
    level: "Working",
    note: "Python and Bash automation for recon, parsing, triage and reporting.",
    items: ["Python", "Bash", "Linux CLI"],
  },
  {
    key: "CLOUD SECURITY",
    level: "Learning",
    note: "Studying cloud fundamentals, shared responsibility and control mapping.",
    items: ["Cloud fundamentals", "Shared responsibility", "Control mapping"],
  },
];

/* ------------------------------ TOOLS ------------------------------ */

export type ToolGroup = { name: string; tools: string[] };

export const TOOL_GROUPS: ToolGroup[] = [
  {
    name: "OFFENSIVE",
    tools: [
      "Burp Suite",
      "OWASP ZAP",
      "Metasploit",
      "Hydra",
      "John the Ripper",
      "Aircrack-ng",
      "Maltego",
    ],
  },
  {
    name: "DEFENSIVE",
    tools: ["Splunk", "Wazuh", "Sysmon", "Snort", "pfSense", "EDR"],
  },
  {
    name: "NETWORK & RECON",
    tools: ["Wireshark", "Nmap", "Scapy", "Nessus", "OpenVAS"],
  },
  { name: "FORENSICS", tools: ["Autopsy", "Volatility"] },
  { name: "SYSTEMS & DEV", tools: ["Kali Linux", "Linux CLI", "Git", "Docker"] },
  { name: "PLATFORMS", tools: ["TryHackMe"] },
];

export const ALL_TOOLS = TOOL_GROUPS.flatMap((g) => g.tools);

/* ------------------------------ LABS ------------------------------- */

export type Project = {
  name: string;
  stack: string;
  status: string;
  summary: string;
  build: string[];
  outcome: string;
};

export const PROJECTS: Project[] = [
  {
    name: "HOME SOC LAB",
    stack: "Wazuh · Sysmon · Ubuntu · Win10",
    status: "Active lab",
    summary:
      "A personal security operations lab for practising detection engineering end to end — from telemetry generation to alert tuning and incident write-ups.",
    build: [
      "Ubuntu server running the Wazuh manager with Windows 10 and Linux endpoints enrolled as agents",
      "Sysmon on Windows capturing process creation, network connections and persistence-related events",
      "Log shipping across endpoints into one monitoring view for correlation",
      "Custom alert rules for common attacker behaviours and noisy baseline activity",
      "IR playbooks covering triage, escalation and post-incident notes",
    ],
    outcome:
      "A repeatable detection-engineering playground — simulate activity, read alerts, tune rules, document findings.",
  },
  {
    name: "WEB VAPT WALKTHROUGHS",
    stack: "Burp Suite · OWASP ZAP · DVWA",
    status: "Ongoing series",
    summary:
      "Structured walkthroughs of OWASP Top 10 attack chains on intentionally vulnerable applications, written up as remediation notes.",
    build: [
      "Manual testing with Burp Suite — intercepting, repeating and comparing requests",
      "Automated scans with OWASP ZAP, cross-checked against manual findings",
      "Attack chains mapped to OWASP Top 10 categories on DVWA",
      "End-to-end write-ups from discovery to impact, fix and verification",
    ],
    outcome: "A repeatable path from recon → finding → evidence → severity → remediation.",
  },
  {
    name: "NETWORK RECON TOOLKIT",
    stack: "Python · Nmap · Scapy",
    status: "Personal tooling",
    summary:
      "Scripted recon helpers that wrap Nmap, parse its outputs and produce quick, triage-ready reports.",
    build: [
      "Python wrappers around common Nmap scan profiles",
      "Parsers turning raw scan output into structured host and service data",
      "Report formatting for quick review and handover",
    ],
    outcome: "Faster, consistent recon runs with readable output instead of raw terminal dumps.",
  },
  {
    name: "sunilbishnoi.in",
    stack: "Portfolio · Write-ups · CTF Notes",
    status: "Live",
    summary:
      "Personal site for security write-ups, TryHackMe progress and learning logs — security in public.",
    build: [
      "Long-form write-ups from rooms, labs and CTF challenges",
      "Learning logs that track progress across security paths",
      "A public record of work that anyone can verify",
    ],
    outcome: "A growing knowledge base and an honest trail of what I have learned and shipped.",
  },
];

/* -------------------------- CERTIFICATIONS ------------------------- */

export type Certification = {
  key: string;
  name: string;
  issuer: string;
  status: string;
  detail: string;
};

export const CERTIFICATIONS: Certification[] = [
  {
    key: "GOOGLE CYBERSECURITY",
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Coursera",
    status: "In progress",
    detail:
      "Foundational programme covering security frameworks, network security, Linux and SQL, and incident response basics.",
  },
  {
    key: "TRYHACKME PATHS",
    name: "TryHackMe Learning Paths",
    issuer: "Pre Security · SOC Level 1",
    status: "In progress",
    detail:
      "Hands-on rooms across networking, Linux, web security and SOC fundamentals — monitored, triaged and documented.",
  },
  {
    key: "LINUX FUNDAMENTALS",
    name: "Linux Fundamentals",
    issuer: "Self-paced labs",
    status: "Ongoing",
    detail:
      "Command-line fluency, permissions, process and service management practised in local labs.",
  },
  {
    key: "NETWORK SECURITY",
    name: "Network Security",
    issuer: "University coursework",
    status: "Completed",
    detail: "Networking and security fundamentals from the B.Tech CSE programme.",
  },
];

/* ----------------------------- ROADMAP ----------------------------- */

export type RoadmapItem = { title: string; status: string; detail: string };

export const ROADMAP: RoadmapItem[] = [
  {
    title: "GOOGLE CYBERSECURITY CERT",
    status: "In progress",
    detail: "Complete the certificate and consolidate notes into public study logs.",
  },
  {
    title: "OSCP PREP PATH",
    status: "Exploring",
    detail:
      "Strengthen offensive fundamentals: enumeration, exploitation methodology and reporting.",
  },
  {
    title: "CTF · CAPTURE THE FLAG",
    status: "Ongoing",
    detail: "Keep a steady cadence of rooms and CTFs, with a write-up for each.",
  },
  {
    title: "SOC L1 → L2 ROADMAP",
    status: "Planned",
    detail: "Deepen detection engineering, SIEM querying and incident response.",
  },
];

/* --------------------------- HIGHLIGHTS ---------------------------- */

export const HIGHLIGHTS = [
  "Currently working at IndianOil Corporation Limited, Gujarat Refinery, across networking, data center operations and IAM.",
  "Completed a cybersecurity internship at iSecurify (under Allianz Cloud Pvt. Ltd.) during B.Tech.",
  "Consistent 8.23 CGPA while running parallel security labs and TryHackMe rooms.",
  "Built a home SOC lab with Wazuh, Sysmon, Ubuntu and Windows 10 for detection engineering practice.",
  "Maintains an active TryHackMe profile and a personal portfolio shipping security write-ups.",
  "Comfortable across both blue-team (SIEM, IR) and red-team (VAPT) workflows.",
  "Scripts recon and parsing tooling in Python and Bash to speed up operational work.",
];

/* ---------------------------- LANGUAGES ---------------------------- */

export const LANGUAGES: Array<[string, string, string]> = [
  ["EN", "English", "Professional"],
  ["HI", "Hindi", "Native"],
  ["GU", "Gujarati", "Fluent"],
];

/* -------------------------- MISSION & CREED ------------------------ */

export const MISSION =
  "To grow into a sharp, dependable cybersecurity engineer — one who can defend, attack and document with equal confidence. Less noise, more signal. Build safer systems and help others do the same.";

export const PRINCIPLES = [
  "Learn in public — write down what you test.",
  "Least privilege by default.",
  "Evidence over assumptions.",
];
