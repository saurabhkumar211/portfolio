// The résumé links to GitHub Pages, while local previews use the site root.
const path = globalThis.location?.pathname ?? '/';
export const siteBase = path === '/portfolio' || path.startsWith('/portfolio/') ? '/portfolio' : '';

export const profile = {
  name: 'Saurabh Kumar',
  role: 'Application Security & VAPT',
  email: 'saurabhk.cyber@gmail.com',
  phone: '+91 90152 63281',
  github: 'https://github.com/saurabhkumar211',
  linkedin: 'https://linkedin.com/in/saurabhkumar211',
  resume: `${siteBase}/Saurabh_Kumar_Resume.pdf`,
};

export const experience = [
  {
    title: 'Independent Security Researcher',
    start: '2026-06',
    highlight: '80+ PortSwigger labs across nine vulnerability classes',
    tools: ['Secure code review', 'Burp Suite', 'Authentication', 'Access control'],
    location: 'Remote',
    date: 'Jun 2026 – Present',
    summary: 'Completed 80+ PortSwigger Web Security Academy labs across nine vulnerability classes. For each finding, I identified a check that could catch it during code review.',
    details: [
      'Manually reproduced lab scenarios involving SQL injection, cross-site scripting (XSS), XML external entities (XXE), insecure direct object references (IDOR), and file uploads using Burp Suite, SQLMap, and FFUF.',
      'Explained failures in session handling, cookies, JWT, OAuth 2.0, CORS, and access control and identified where reviewers could catch each issue in code.',
    ],
  },
  {
    title: 'Trainee Intern',
    start: '2025-12',
    highlight: 'Risk prioritization, patch verification, and incident response',
    tools: ['Qualys VMDR', 'CVSS', 'Securonix SIEM', 'CrowdStrike EDR'],
    organization: 'Shieldient India Pvt',
    location: 'Thane West, Mumbai, Maharashtra',
    date: 'Dec 2025 – Mar 2026',
    summary: 'Assessed enterprise networks and web applications with Qualys VMDR. Ranked findings by CVSS score, exposure, and business impact so teams could prioritize fixes.',
    details: [
      'Retested each finding after patching and closed the ticket only after verifying the fix.',
      'Investigated events, alerts, and access logs in Securonix SIEM and CrowdStrike EDR. Correlated indicators of compromise and escalated suspected intrusions.',
      'Supported IT risk assessments and incident response. Worked with infrastructure teams to patch and harden systems, then verified the changes.',
    ],
  },
  {
    title: 'VAPT / Penetration Testing Consultant',
    start: '2025-03',
    highlight: 'Web, API, mobile, and network assessments from scope to sign-off',
    tools: ['OWASP Top 10', 'NIST', 'SANS', 'Technical reporting'],
    organization: 'ThreatGuard Security Solutions Pvt. Ltd.',
    location: 'Mumbai, Maharashtra',
    date: 'Mar 2025 – Dec 2025',
    summary: 'Managed vulnerability assessments and penetration tests for web applications, APIs, mobile applications, and network infrastructure from initial scoping through final reporting.',
    details: [
      'Identified and validated critical vulnerabilities. Mapped findings to the OWASP Top 10, SANS, and NIST controls to support risk ratings.',
      'Wrote technical reports with reproduction steps and remediation guidance. Retested each finding before sign-off.',
      'Worked with engineering and security teams to resolve findings and meet compliance requirements.',
    ],
  },
  {
    title: 'Cybersecurity Researcher Intern',
    start: '2024-09',
    highlight: 'Threat intelligence collection and analyst reporting',
    tools: ['Python', 'OSINT', 'Threat actor profiling'],
    organization: 'Saptang Labs Private Limited',
    location: 'Chennai, Tamil Nadu',
    date: 'Sep 2024 – Dec 2024',
    summary: 'Monitored dark web marketplaces and forums for organizational data leaks, including exposed credentials, payment card data, and source code.',
    details: [
      'Automated scheduled collection from multiple open-source intelligence (OSINT) sources with Python and structured the results for analysts.',
      'Built threat actor profiles from the findings and briefed internal security teams to support monitoring and incident readiness.',
    ],
  },
];

export const education = [
  {
    title: 'M.Sc. in Digital Forensics and Information Security',
    start: '2022-09',
    highlight: 'Web and API security, digital forensics, and incident response',
    summary: 'My coursework combined secure code review with digital evidence collection and incident response.',
    details: [
      '(Network/Web/Mobile Security) Reviewed authentication, access control, and session management in web applications and REST APIs using the OWASP Top 10.',
      '(Digital Forensics) Examined Windows, Linux, macOS, and Android artifacts, recovered deleted data, and documented the chain of custody.',
      '(Automation and Programming) Reconstructed incident timelines from logs and network traffic. Used Python, Bash, and PowerShell to automate analysis.',
      '(OT security) Studied malware behavior, network and IoT security, and how machine learning can help detect threats.',
      '(Policy & Compliance) Learned to plan security audits, assess risk, and document controls for compliance and business continuity.',
      'Digital Forensics; DFIR (Incident Response, Threat Hunting, SIEM); Malware Analysis & Reverse Engineering'
    ],
    tools: ['Burp Suite', 'OWASP ZAP', 'Wireshark', 'Volatility', 'YARA', 'Python', 'Bash' ],
    organization: 'National Forensic Sciences University',
    location: 'Gandhinagar, Gujarat',
    date: 'Sep 2022 – May 2024',
    result: '7.2 CGPA',
  },
  {
    title: 'Bachelor of Computer Applications (BCA)',
    start: '2019-09',
    highlight: 'Web development, programming, and database management',
    summary: 'I built web pages with HTML, CSS, and JavaScript, wrote SQL queries, and worked with documents in MongoDB. I also studied data structures, operating systems, and networking.',
    tools: ['HTML', 'CSS', 'JavaScript', 'SQL', 'MongoDB', 'C/C++'],
    organization: 'Atal Bihari Vajpayee Vishwavidyalay University',
    location: 'Bilaspur, Chhattisgarh',
    date: 'Sep 2019 – May 2022',
    result: '74.8%',
  },
];

export const projects = [
  {
    title: 'Advanced Bot Detection on Social Media',
    date: 'Jul 2024',
    summary: 'Built a dataset from Twitter profile metadata and account activity to distinguish bots from other fake accounts. Engineered behavioral features and trained Random Forest models to compare bot activity with human account patterns.',
    tools: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Random Forest', 'Selenium'],
    url: 'https://github.com/saurabhkumar211/Advance-Bot-Detection-on-Social-Media-Platforms-twitter-',
  },
  {
    title: 'Email and SMS Spam Detection',
    date: 'May 2023',
    summary: 'Achieved 97% accuracy by combining Naive Bayes, support vector machines, and Random Forest. Preprocessed message text, extracted features, then trained, tuned, and compared the individual models before combining them.',
    tools: ['Python', 'scikit-learn', 'NLTK', 'Pandas', 'NumPy'],
    url: 'https://github.com/saurabhkumar211/Spam-Detection-email-and-SMS-using-AI-',
  },
  {
    title: 'Kitty and Neovim Configuration',
    date: 'Apr 2026',
    summary: 'Configured Kitty and Neovim for code navigation and analysis with language-server support and Telescope.',
    tools: ['Kitty', 'Neovim', 'Telescope'],
    url: 'https://github.com/saurabhkumar211/Kitty-Terminal-config',
  },
];

export const securityWork = [
  {
    title: 'Application and Infrastructure Security Assessments',
    summary: 'Scoped and documented security assessments of web applications, APIs, mobile applications, and network infrastructure, and worked with engineering teams to validate fixes.',
    tools: ['Application Security', 'VAPT', 'Remediation Validation'],
  },
  {
    title: 'Enterprise Vulnerability Management',
    summary: 'Validated enterprise security findings in Qualys VMDR, assessed risk using CVSS, and coordinated remediation with infrastructure teams.',
    tools: ['Qualys VMDR', 'CVSS', 'Risk Assessment'],
  },
  {
    title: 'Security Event Investigation',
    summary: 'Reviewed endpoint telemetry, correlated alerts, and supported threat hunts and incident investigations.',
    tools: ['Securonix SIEM', 'CrowdStrike EDR', 'IOC Analysis'],
  },
  {
    title: 'Dark Web Monitoring',
    summary: 'Helped monitor for organizational data leaks and automated parts of open-source intelligence collection with Python.',
    tools: ['Python', 'OSINT', 'Threat Intelligence'],
  },
  {
    title: 'Threat Actor Profiling',
    summary: 'Reviewed open-source intelligence, documented threat actor activity, and shared findings with internal security teams.',
    tools: ['OSINT', 'Threat Intelligence', 'Reporting'],
  },
];

export const skills = [
  {
    title: 'Application Security and Penetration Testing',
    items: [
      'Secure Code Review', 'Manual Penetration Testing', 'OWASP Top 10', 'API Security',
      'Burp Suite', 'OWASP ZAP', 'SQLMap', 'FFUF', 'Gobuster', 'Authentication', 'Access Control',
      'Session Management', 'JWT', 'OAuth 2.0', 'CORS', 'SAST', 'DAST',
    ],
  },
  {
    title: 'IT Risk and Vulnerability Management',
    items: [
      'Qualys VMDR', 'Vulnerability Assessment', 'IT Risk Assessment', 'CVSS Scoring',
      'Control Gap Analysis', 'Remediation Tracking and Validation', 'CVE Analysis',
      'NIST CSF', 'MITRE ATT&CK', 'Cyber Kill Chain', 'Patch Management',
    ],
  },
  {
    title: 'Security Operations and Threat Intelligence',
    items: [
      'Securonix SIEM', 'CrowdStrike EDR', 'IOC and Event Correlation', 'Intrusion Detection',
      'Incident Investigation', 'Incident Response', 'Threat Hunting', 'Dark Web Monitoring', 'OSINT',
    ],
  },
  {
    title: 'Networks, Systems, and Cryptography',
    items: [
      'TCP/IP', 'DNS', 'HTTP/HTTPS', 'TLS', 'Wireshark', 'Nmap', 'OpenVAS',
      'Linux', 'Windows', 'System Hardening', 'Cryptography Fundamentals',
    ],
  },
  {
    title: 'Programming Languages',
    items: ['Bash', 'Python', 'JavaScript', 'TypeScript', 'Go', 'Rust'],
  },
  {
    title: 'Automation',
    items: ['Automation Scripting', 'OSINT Scripting'],
  },
  {
    title: 'Digital Forensics',
    items: ['FTK Imager', 'Magnet AXIOM', 'Volatility', 'Cellebrite UFED', 'Oxygen Forensics'],
  },
];

export const certifications = [
  {
    title: 'Certified Ethical Hacker (CEH) Practical v13',
    shortName: 'CEH Practical',
    start: '2025-07',
    highlight: 'Practical assessment of web and network security',
    organization: 'EC-Council',
    date: 'Jul 2025 – Aug 2026',
    id: 'ECC7514938026',
    summary: 'Completed 20 practical challenges in a six-hour lab assessment covering network and web application security.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7350416222204694528/',
    linkLabel: 'Credential announcement',
  },
  {
    title: 'Red Hat Certified System Administrator (RHCSA)',
    shortName: 'RHCSA',
    start: '2019-05',
    highlight: 'Linux administration and system security',
    organization: 'Red Hat',
    date: 'Issued May 2019',
    id: '190-103-333',
    summary: 'Demonstrated user and group administration, storage management, networking, SELinux configuration, and service management in a practical Red Hat Enterprise Linux 7 exam.',
    url: 'https://rhtapps.redhat.com/verify?certId=190-103-333',
    linkLabel: 'Verify credential',
  },
];

export const achievements = [
  {
    title: 'Top 30 · Mercer Mettl BitGuard 2.0',
    date: 'May 2025',
    summary: 'Solved vulnerability assessment and offensive security challenges in the national competition.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7331722829756829696/',
  },
  {
    title: 'Anveshanam’24 Cybersecurity Competition',
    date: 'Jun 2024',
    summary: 'Completed attack simulation, AWS S3 security, and general security problem-solving tasks at IIT Jammu.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7215425058586972160/',
  },
  {
    title: 'Top 20 · HSBC Tech India and IIT Bombay Trust Lab CTF',
    date: 'Feb – Mar 2024',
    summary: 'Placed in the top 20 in challenges covering web security, OSINT, cryptography, and digital forensics.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7177208804378296320/',
  },
  {
    title: '3rd Place · Toyota Tsusho Systems CTF',
    date: 'Feb 2024',
    summary: 'Solved challenges in vulnerability identification and exploitation, network analysis, OSINT, and digital forensics.',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7170319451807072256/',
  },
];
