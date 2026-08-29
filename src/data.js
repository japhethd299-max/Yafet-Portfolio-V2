// ---- Content (edit me) ----------------------------------------------------

export const NAV = [
  { id: "home", label: "~/home" },
  { id: "about", label: "~/about" },
  { id: "skills", label: "~/skills" },
  { id: "projects", label: "~/case-files" },
  { id: "experience", label: "~/log" },
  { id: "contact", label: "~/contact" },
];

export const SKILLS = [
  { name: "Network Security", level: 88, tag: "SIGNAL" },
  { name: "Penetration Testing", level: 80, tag: "SIGNAL" },
  { name: "Python / Bash Scripting", level: 85, tag: "SIGNAL" },
  { name: "Linux Administration", level: 90, tag: "SIGNAL" },
  { name: "Web App Security (OWASP)", level: 75, tag: "SIGNAL" },
  { name: "Digital Forensics", level: 65, tag: "SIGNAL" },
  { name: "Cryptography Fundamentals", level: 70, tag: "SIGNAL" },
  { name: "SIEM & Log Analysis", level: 72, tag: "SIGNAL" },
  { name: "HTML / CSS / JavaScript", level: 82, tag: "SIGNAL" },
];

export const TOOLS = [
  "Wireshark", "Nmap", "Burp Suite", "Metasploit", "Kali Linux",
  "Splunk", "Git", "Docker", "OpenSSL", "John the Ripper",
  "HTML5", "CSS3", "JavaScript",
];

export const PROJECTS = [
  {
    id: "case-01",
    severity: "HIGH",
    title: "Campus Network Vulnerability Assessment",
    summary:
      "Mapped and scanned a simulated university network segment, identifying 14 exploitable misconfigurations and producing a remediation report modeled on real pentest deliverables.",
    stack: ["Nmap", "Nessus", "Python"],
    link: "#",
  },
  {
    id: "case-02",
    severity: "MED",
    title: "Phishing Detection Trainer",
    summary:
      "Built a lightweight tool that scores raw email headers and body content for common phishing indicators (spoofed domains, urgency language, mismatched links).",
    stack: ["Python", "Flask", "Regex"],
    link: "#",
  },
  {
    id: "case-03",
    severity: "HIGH",
    title: "Encrypted File Vault CLI",
    summary:
      "A command-line vault that encrypts local files with AES-256, using a key-derivation function to turn a passphrase into a secure key rather than storing it directly.",
    stack: ["Python", "Cryptography", "CLI"],
    link: "#",
  },
  {
    id: "case-04",
    severity: "LOW",
    title: "Home Lab: Segmented SOC Sandbox",
    summary:
      "A self-hosted lab running a firewall, an IDS, and a log-collection pipeline to practice detecting and triaging simulated intrusions end to end.",
    stack: ["pfSense", "Suricata", "Splunk"],
    link: "#",
  },
];

export const LOG = [
  {
    time: "2025 — Present",
    title: "B.Sc. Computer Science — Cybersecurity Track",
    org: "University",
    note: "Coursework in network security, applied cryptography, and digital forensics.",
  },
  {
    time: "2025",
    title: "Independent Study",
    org: "Home Lab",
    note: "Built a segmented lab environment to practice detection engineering and incident response.",
  },
  {
    time: "2024",
    title: "Started CTF Practice",
    org: "TryHackMe / HackTheBox",
    note: "Working through web exploitation, privilege escalation, and forensics challenges.",
  },
];
