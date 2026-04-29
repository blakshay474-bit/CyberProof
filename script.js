/* ============================================
   CyberProof — Digital Forensic Intelligence
   Interactive Script
   ============================================ */

// ========== DATA ==========

const CRIME_TYPES = [
  {
    icon: '🎣',
    title: 'Phishing & Social Engineering',
    desc: 'Deceptive communications designed to trick victims into revealing sensitive data, credentials, or installing malware. Includes spear phishing, whaling, and vishing.',
    methods: ['Spear Phishing', 'Whaling', 'Smishing', 'Vishing', 'BEC Fraud'],
    severity: 'critical',
    severityPercent: 92,
    accentGrad: 'linear-gradient(135deg, #ef233c, #ff006e)',
  },
  {
    icon: '🔐',
    title: 'Ransomware Attacks',
    desc: 'Malicious software that encrypts victim files and demands payment for decryption keys. Often targets critical infrastructure, hospitals, and government agencies.',
    methods: ['Crypto Ransomware', 'Locker Malware', 'DDoS Ransom', 'RaaS', 'Double Extortion'],
    severity: 'critical',
    severityPercent: 97,
    accentGrad: 'linear-gradient(135deg, #ff006e, #fb5607)',
  },
  {
    icon: '💳',
    title: 'Financial & Card Fraud',
    desc: 'Unauthorized transactions, credit card skimming, identity theft, and payment system exploitation. Includes ATM jackpotting and online transaction fraud.',
    methods: ['Card Skimming', 'Identity Theft', 'Wire Fraud', 'Crypto Scams', 'ACH Fraud'],
    severity: 'high',
    severityPercent: 84,
    accentGrad: 'linear-gradient(135deg, #fb5607, #ffbe0b)',
  },
  {
    icon: '🕸️',
    title: 'Network Intrusion & Hacking',
    desc: 'Unauthorized access to computer systems and networks to steal data, disrupt operations, or establish persistent access for espionage purposes.',
    methods: ['SQL Injection', 'Zero-Day', 'Privilege Escalation', 'APT', 'Lateral Movement'],
    severity: 'critical',
    severityPercent: 90,
    accentGrad: 'linear-gradient(135deg, #8338ec, #3a86ff)',
  },
  {
    icon: '👤',
    title: 'Cyber Stalking & Harassment',
    desc: 'Persistent online harassment, doxxing, sextortion, and technology-facilitated abuse. Includes deepfake creation and unauthorized surveillance.',
    methods: ['Doxxing', 'Sextortion', 'Deepfakes', 'Swatting', 'Revenge Porn'],
    severity: 'high',
    severityPercent: 78,
    accentGrad: 'linear-gradient(135deg, #ff006e, #8338ec)',
  },
  {
    icon: '🌐',
    title: 'Dark Web Operations',
    desc: 'Illegal marketplace activities, drug trafficking, weapons sales, data dumps, and money laundering operations conducted on hidden networks.',
    methods: ['Marketplace Ops', 'Data Trading', 'Drug Trafficking', 'Money Laundering', 'Counter OSINT'],
    severity: 'high',
    severityPercent: 82,
    accentGrad: 'linear-gradient(135deg, #3a86ff, #00f0ff)',
  },
  {
    icon: '🏢',
    title: 'Corporate Espionage',
    desc: 'Insider threats, trade secret theft, intellectual property piracy, and competitive intelligence operations targeting private organizations.',
    methods: ['Insider Threat', 'IP Theft', 'Trade Secret', 'Supply Chain', 'Social Engineering'],
    severity: 'high',
    severityPercent: 76,
    accentGrad: 'linear-gradient(135deg, #06d6a0, #3a86ff)',
  },
  {
    icon: '🖥️',
    title: 'DDoS & Infrastructure Attacks',
    desc: 'Distributed denial-of-service attacks and critical infrastructure sabotage targeting power grids, water systems, and communication networks.',
    methods: ['Volumetric DDoS', 'Application Layer', 'DNS Amplification', 'SCADA Attacks', 'BGP Hijacking'],
    severity: 'critical',
    severityPercent: 95,
    accentGrad: 'linear-gradient(135deg, #00f0ff, #06d6a0)',
  },
  {
    icon: '👶',
    title: 'Child Exploitation & CSAM',
    desc: 'Online child sexual abuse material distribution, grooming, and exploitation networks. Requires specialized forensic investigation and victim identification.',
    methods: ['CSAM Distribution', 'Online Grooming', 'Darknet Networks', 'P2P Sharing', 'Live Streaming'],
    severity: 'critical',
    severityPercent: 99,
    accentGrad: 'linear-gradient(135deg, #ef233c, #8338ec)',
  },
];

const GEO_INSIGHTS = [
  {
    icon: '🌍',
    title: 'Regional Hotspot Analysis',
    body: 'Eastern Europe and Southeast Asia show 340% higher ransomware attack density compared to global average. Urban financial districts are primary targets.',
    stats: [
      { val: '47%', lbl: 'E. Europe' },
      { val: '28%', lbl: 'SE Asia' },
      { val: '15%', lbl: 'N. America' },
    ],
    correlationPercent: 87,
  },
  {
    icon: '📡',
    title: 'Urban-Rural Crime Disparity',
    body: 'Metropolitan areas with >1M population show 5.2× higher cyber crime rates. However, rural areas report 68% lower detection rates due to limited forensic resources.',
    stats: [
      { val: '5.2×', lbl: 'Urban Rate' },
      { val: '68%', lbl: 'Rural Gap' },
    ],
    correlationPercent: 72,
  },
  {
    icon: '🔗',
    title: 'Cross-Border Correlation',
    body: 'Financial fraud networks show strong correlation (r=0.89) between source and destination countries. Top corridors: Nigeria→US, Russia→EU, China→SEA.',
    stats: [
      { val: '0.89', lbl: 'Correlation' },
      { val: '23', lbl: 'Corridors' },
    ],
    correlationPercent: 89,
  },
  {
    icon: '🕐',
    title: 'Temporal-Spatial Patterns',
    body: 'Attack frequency peaks during 2AM-5AM local time of victim timezone. Weekend attacks are 34% more likely to succeed due to reduced monitoring capacity.',
    stats: [
      { val: '2-5AM', lbl: 'Peak Window' },
      { val: '+34%', lbl: 'Weekend' },
    ],
    correlationPercent: 64,
  },
  {
    icon: '🏙️',
    title: 'Infrastructure Proximity',
    body: 'Areas within 10km of data centers show 2.8× higher reconnaissance activity. Financial district proximity increases targeted phishing by 4.1×.',
    stats: [
      { val: '2.8×', lbl: 'Near Data Centers' },
      { val: '4.1×', lbl: 'Financial Zones' },
    ],
    correlationPercent: 78,
  },
];

const GEO_HOTSPOTS = [
  { x: 28, y: 30, color: '#ef233c', label: 'New York – Financial Fraud Hub', intensity: 94 },
  { x: 48, y: 28, color: '#ff006e', label: 'London – Crypto Crime Center', intensity: 87 },
  { x: 55, y: 26, color: '#fb5607', label: 'Moscow – Ransomware Source', intensity: 91 },
  { x: 75, y: 38, color: '#ffbe0b', label: 'Mumbai – BPO Fraud Cluster', intensity: 73 },
  { x: 82, y: 42, color: '#8338ec', label: 'Singapore – Dark Web Hub', intensity: 68 },
  { x: 85, y: 30, color: '#3a86ff', label: 'Tokyo – Corporate Espionage', intensity: 62 },
  { x: 15, y: 35, color: '#06d6a0', label: 'Silicon Valley – IP Theft', intensity: 78 },
  { x: 50, y: 52, color: '#00f0ff', label: 'Lagos – BEC Scam Origin', intensity: 85 },
  { x: 70, y: 48, color: '#ef233c', label: 'SE Asia – CSAM Networks', intensity: 89 },
  { x: 42, y: 33, color: '#ff006e', label: 'Frankfurt – Banking Trojans', intensity: 71 },
  { x: 88, y: 60, color: '#3a86ff', label: 'Sydney – Mining Malware', intensity: 55 },
  { x: 35, y: 55, color: '#fb5607', label: 'São Paulo – Card Fraud', intensity: 76 },
];

const CASE_STUDIES = [
  {
    title: 'Operation ShadowNet',
    status: 'solved',
    excerpt: 'International ransomware syndicate dismantled after forensic analysis of blockchain transactions revealed $47M in laundered cryptocurrency across 12 countries.',
    date: '2025-11-15',
    category: 'Ransomware',
    evidence: '2.3 TB',
    gradient: 'linear-gradient(135deg, #1a0820 0%, #0f1a2e 100%)',
  },
  {
    title: 'Dark Market Eclipse',
    status: 'solved',
    excerpt: 'Largest dark web marketplace takedown through digital forensics. Server fingerprinting and traffic correlation identified operators despite Tor anonymization.',
    date: '2025-09-22',
    category: 'Dark Web Ops',
    evidence: '850 GB',
    gradient: 'linear-gradient(135deg, #0f1a2e 0%, #0a1828 100%)',
  },
  {
    title: 'The Phantom Heist',
    status: 'active',
    excerpt: 'Ongoing investigation into sophisticated supply chain attack targeting banking APIs. Estimated $120M stolen through manipulated SWIFT transaction protocols.',
    date: '2026-01-08',
    category: 'Financial Fraud',
    evidence: '5.1 TB',
    gradient: 'linear-gradient(135deg, #1a1a0f 0%, #0f1a2e 100%)',
  },
  {
    title: 'Project Cerberus',
    status: 'cold',
    excerpt: 'Nation-state APT campaign targeting critical infrastructure. Memory forensics revealed custom rootkit with novel anti-forensics capabilities across 34 government networks.',
    date: '2024-06-30',
    category: 'APT / Espionage',
    evidence: '12.7 TB',
    gradient: 'linear-gradient(135deg, #0a1a2e 0%, #0f0a28 100%)',
  },
  {
    title: 'VoiceForge Syndicate',
    status: 'solved',
    excerpt: 'AI-powered voice cloning scam ring exposed through audio spectral analysis. Deep learning forensics identified synthetic speech patterns in 4,200+ fraud calls.',
    date: '2025-07-19',
    category: 'Social Engineering',
    evidence: '340 GB',
    gradient: 'linear-gradient(135deg, #0a1828 0%, #1a0820 100%)',
  },
  {
    title: 'CryptoBridge Exploit',
    status: 'active',
    excerpt: 'DeFi bridge vulnerability exploitation resulting in $89M loss. On-chain forensics tracing fund movements through mixing services and cross-chain transfers.',
    date: '2026-02-14',
    category: 'Crypto Crime',
    evidence: '1.8 TB',
    gradient: 'linear-gradient(135deg, #0f0a28 0%, #0a1a2e 100%)',
  },
];

const FORENSIC_TOOLS = [
  { icon: '🔬', name: 'EnCase Forensic', desc: 'Enterprise digital forensics platform for evidence acquisition and analysis' },
  { icon: '🧬', name: 'Autopsy / Sleuth Kit', desc: 'Open-source suite for disk image analysis and file recovery' },
  { icon: '📡', name: 'Wireshark', desc: 'Network protocol analyzer for packet-level traffic inspection' },
  { icon: '🧠', name: 'Volatility', desc: 'Advanced memory forensics framework for RAM analysis' },
  { icon: '🔗', name: 'Chainalysis', desc: 'Blockchain investigation platform for cryptocurrency tracing' },
  { icon: '🗝️', name: 'Hashcat', desc: 'GPU-accelerated password recovery and hash cracking tool' },
  { icon: '📧', name: 'X-Ways Forensics', desc: 'Advanced hex and disk editor for digital evidence examination' },
  { icon: '🌐', name: 'Maltego', desc: 'OSINT link analysis tool for mapping relationships and networks' },
  { icon: '🛰️', name: 'Cellebrite UFED', desc: 'Mobile forensics platform for smartphone data extraction' },
  { icon: '📊', name: 'Splunk SIEM', desc: 'Security information and event management for log analysis' },
];


// ========== DOM READY ==========
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  createHeroParticles();
  renderCrimeTypes();
  renderGeoInsights();
  renderGeoMap();
  renderCaseStudies();
  renderTools();
  initScrollReveal();
  initCounters();
  initLiveClock();

  // Wait for Chart.js to load, then render charts
  waitForChartJs(() => {
    renderAttackVectorChart();
    renderCategoryChart();
    renderTimelineChart();
    renderSeverityChart();
    renderThreatActorChart();
  });

  // Initialize Voiceflow Chatbot
  initVoiceflow();
});


// ========== VOICEFLOW CHATBOT ==========
function initVoiceflow() {
  console.log("Initializing CyberProof AI Assistant...");
  // The script tag in index.html handles the heavy lifting, 
  // but we ensure the environment is ready here.
}


// ========== UTILITIES ==========
function waitForChartJs(cb) {
  if (typeof Chart !== 'undefined') {
    cb();
  } else {
    const interval = setInterval(() => {
      if (typeof Chart !== 'undefined') {
        clearInterval(interval);
        cb();
      }
    }, 100);
  }
}


// ========== NAVIGATION ==========
function initNavbar() {
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 50);
    lastScroll = scrollY;
  });

  // Active link highlighting
  const sections = document.querySelectorAll('section[id], .hero[id]');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 200;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
    });
  });
}


// ========== HERO PARTICLES ==========
function createHeroParticles() {
  const container = document.getElementById('heroParticles');
  const colors = ['#00f0ff', '#3a86ff', '#8338ec', '#06d6a0'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'hero-particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 15) + 's';
    p.style.animationDelay = Math.random() * 10 + 's';
    p.style.width = (2 + Math.random() * 3) + 'px';
    p.style.height = p.style.width;
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    container.appendChild(p);
  }
}


// ========== CRIME TYPE CARDS ==========
function renderCrimeTypes() {
  const grid = document.getElementById('crimeTypesGrid');
  CRIME_TYPES.forEach((crime, idx) => {
    const card = document.createElement('div');
    card.className = 'crime-card reveal';
    card.style.setProperty('--card-accent', crime.accentGrad);
    card.style.transitionDelay = (idx * 0.05) + 's';
    card.innerHTML = `
      <div class="crime-card-icon">${crime.icon}</div>
      <h3 class="crime-card-title">${crime.title}</h3>
      <p class="crime-card-desc">${crime.desc}</p>
      <div class="crime-card-methods">
        ${crime.methods.map(m => `<span class="crime-method-tag">${m}</span>`).join('')}
      </div>
      <div class="crime-card-severity severity-${crime.severity}">
        <span>${crime.severity.toUpperCase()}</span>
        <div class="severity-bar">
          <div class="severity-fill" data-width="${crime.severityPercent}%" style="width:0"></div>
        </div>
        <span>${crime.severityPercent}%</span>
      </div>
    `;
    card.addEventListener('click', () => openCrimeModal(crime));
    grid.appendChild(card);
  });
}


// ========== GEO INSIGHTS ==========
function renderGeoInsights() {
  const container = document.getElementById('geoInsights');
  GEO_INSIGHTS.forEach((insight, idx) => {
    const card = document.createElement('div');
    card.className = 'geo-insight-card reveal-right';
    card.style.transitionDelay = (idx * 0.08) + 's';
    card.innerHTML = `
      <div class="geo-insight-header">
        <div class="geo-insight-icon">${insight.icon}</div>
        <span class="geo-insight-title">${insight.title}</span>
      </div>
      <p class="geo-insight-body">${insight.body}</p>
      <div class="geo-insight-stats">
        ${insight.stats.map(s => `<div class="geo-stat"><div class="geo-stat-val">${s.val}</div><div class="geo-stat-lbl">${s.lbl}</div></div>`).join('')}
      </div>
      <div class="correlation-bar">
        <div class="correlation-fill" data-width="${insight.correlationPercent}%" style="width:0"></div>
      </div>
    `;
    container.appendChild(card);
  });
}


// ========== GEO MAP ==========
function renderGeoMap() {
  const mapEl = document.getElementById('geoMap');

  // Create SVG world map background
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 1000 600');
  svg.style.width = '100%';
  svg.style.height = '100%';
  svg.style.position = 'absolute';
  svg.style.top = '0';
  svg.style.left = '0';

  // Simplified continent outlines
  const continents = [
    // North America
    'M 100,100 L 140,80 L 200,70 L 260,80 L 300,100 L 310,140 L 290,180 L 250,220 L 220,260 L 200,280 L 180,260 L 160,220 L 120,180 L 100,140 Z',
    // South America
    'M 220,300 L 260,280 L 300,290 L 320,330 L 330,380 L 320,430 L 300,470 L 270,500 L 240,480 L 220,440 L 210,390 L 210,340 Z',
    // Europe
    'M 430,80 L 460,70 L 500,75 L 540,80 L 550,100 L 540,130 L 520,150 L 480,160 L 450,150 L 430,120 Z',
    // Africa
    'M 430,200 L 470,180 L 520,185 L 560,210 L 570,260 L 560,320 L 540,370 L 510,400 L 480,390 L 450,350 L 430,300 L 420,250 Z',
    // Asia
    'M 560,70 L 620,60 L 700,65 L 780,80 L 820,110 L 840,150 L 830,200 L 800,230 L 750,250 L 700,240 L 650,220 L 600,190 L 570,150 L 560,110 Z',
    // Oceania
    'M 780,350 L 830,340 L 880,350 L 900,380 L 890,420 L 850,440 L 810,430 L 780,400 Z',
    // Small island - Japan
    'M 850,120 L 860,115 L 870,125 L 865,140 L 855,145 L 845,135 Z',
  ];

  continents.forEach(d => {
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', 'rgba(0, 240, 255, 0.04)');
    path.setAttribute('stroke', 'rgba(0, 240, 255, 0.12)');
    path.setAttribute('stroke-width', '1');
    svg.appendChild(path);
  });

  // Grid lines
  for (let i = 0; i <= 10; i++) {
    // Horizontal
    const hLine = document.createElementNS(svgNS, 'line');
    hLine.setAttribute('x1', '0'); hLine.setAttribute('y1', i * 60);
    hLine.setAttribute('x2', '1000'); hLine.setAttribute('y2', i * 60);
    hLine.setAttribute('stroke', 'rgba(0, 240, 255, 0.03)');
    hLine.setAttribute('stroke-width', '0.5');
    svg.appendChild(hLine);

    // Vertical
    const vLine = document.createElementNS(svgNS, 'line');
    vLine.setAttribute('x1', i * 100); vLine.setAttribute('y1', '0');
    vLine.setAttribute('x2', i * 100); vLine.setAttribute('y2', '600');
    vLine.setAttribute('stroke', 'rgba(0, 240, 255, 0.03)');
    vLine.setAttribute('stroke-width', '0.5');
    svg.appendChild(vLine);
  }

  mapEl.appendChild(svg);

  // Connection lines between some hotspots
  const connections = [
    [0, 1], [1, 2], [2, 3], [3, 4], [7, 0], [7, 1], [9, 2], [11, 0],
    [5, 4], [8, 4], [10, 4], [6, 0],
  ];

  const lineSvg = document.createElementNS(svgNS, 'svg');
  lineSvg.setAttribute('viewBox', '0 0 100 100');
  lineSvg.style.width = '100%';
  lineSvg.style.height = '100%';
  lineSvg.style.position = 'absolute';
  lineSvg.style.top = '0';
  lineSvg.style.left = '0';
  lineSvg.style.pointerEvents = 'none';

  connections.forEach(([a, b]) => {
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', GEO_HOTSPOTS[a].x);
    line.setAttribute('y1', GEO_HOTSPOTS[a].y);
    line.setAttribute('x2', GEO_HOTSPOTS[b].x);
    line.setAttribute('y2', GEO_HOTSPOTS[b].y);
    line.setAttribute('stroke', 'rgba(0, 240, 255, 0.08)');
    line.setAttribute('stroke-width', '0.15');
    line.setAttribute('stroke-dasharray', '1 0.5');
    lineSvg.appendChild(line);
  });

  mapEl.appendChild(lineSvg);

  // Hotspots
  GEO_HOTSPOTS.forEach(spot => {
    const hotspot = document.createElement('div');
    hotspot.className = 'map-hotspot';
    hotspot.style.left = spot.x + '%';
    hotspot.style.top = spot.y + '%';
    hotspot.style.setProperty('--hotspot-color', spot.color);
    hotspot.innerHTML = `<div class="hotspot-tooltip"><strong>${spot.label}</strong><br>Threat Level: ${spot.intensity}%</div>`;
    mapEl.appendChild(hotspot);
  });
}


// ========== CASE STUDIES ==========
function renderCaseStudies() {
  const grid = document.getElementById('casesGrid');
  CASE_STUDIES.forEach((c, idx) => {
    const card = document.createElement('div');
    card.className = 'case-card reveal';
    card.style.transitionDelay = (idx * 0.06) + 's';
    card.innerHTML = `
      <div class="case-card-banner" style="background:${c.gradient}">
        <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style="opacity:0.15">
            <circle cx="40" cy="40" r="35" stroke="rgba(0,240,255,0.8)" stroke-width="1"/>
            <circle cx="40" cy="40" r="25" stroke="rgba(0,240,255,0.5)" stroke-width="0.8"/>
            <circle cx="40" cy="40" r="15" stroke="rgba(0,240,255,0.3)" stroke-width="0.6"/>
            <line x1="40" y1="5" x2="40" y2="75" stroke="rgba(0,240,255,0.2)" stroke-width="0.5"/>
            <line x1="5" y1="40" x2="75" y2="40" stroke="rgba(0,240,255,0.2)" stroke-width="0.5"/>
          </svg>
        </div>
        <span class="case-status ${c.status}">${c.status}</span>
      </div>
      <div class="case-card-body">
        <h3 class="case-card-title">${c.title}</h3>
        <p class="case-card-excerpt">${c.excerpt}</p>
        <div class="case-card-meta">
          <span>📅 ${c.date}</span>
          <span>🏷️ ${c.category}</span>
          <span>💾 ${c.evidence}</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}


// ========== FORENSIC TOOLS ==========
function renderTools() {
  const grid = document.getElementById('toolsGrid');
  FORENSIC_TOOLS.forEach((tool, idx) => {
    const card = document.createElement('div');
    card.className = 'tool-card reveal';
    card.style.transitionDelay = (idx * 0.04) + 's';
    card.innerHTML = `
      <span class="tool-icon">${tool.icon}</span>
      <h4 class="tool-name">${tool.name}</h4>
      <p class="tool-desc">${tool.desc}</p>
    `;
    grid.appendChild(card);
  });
}


// ========== CHART RENDERING ==========
function getChartDefaults() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#8892a4',
          font: { family: 'Inter', size: 11 },
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 8,
        }
      },
      tooltip: {
        backgroundColor: 'rgba(10, 14, 23, 0.95)',
        titleColor: '#e8edf5',
        bodyColor: '#8892a4',
        borderColor: 'rgba(0, 240, 255, 0.2)',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        titleFont: { family: 'Inter', weight: '600' },
        bodyFont: { family: 'Inter' },
      }
    },
    scales: {
      x: {
        ticks: { color: '#505a6e', font: { family: 'Inter', size: 10 } },
        grid: { color: 'rgba(255,255,255,0.03)' },
        border: { color: 'rgba(255,255,255,0.06)' }
      },
      y: {
        ticks: { color: '#505a6e', font: { family: 'Inter', size: 10 } },
        grid: { color: 'rgba(255,255,255,0.03)' },
        border: { color: 'rgba(255,255,255,0.06)' }
      }
    }
  };
}

function renderAttackVectorChart() {
  const ctx = document.getElementById('attackVectorChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Phishing', 'Malware', 'Ransomware', 'DDoS', 'SQL Injection', 'Zero-Day', 'Insider', 'MitM'],
      datasets: [{
        label: 'Incidents (2025-26)',
        data: [4820, 3540, 2890, 2340, 1750, 980, 1420, 860],
        backgroundColor: [
          'rgba(0, 240, 255, 0.7)',
          'rgba(58, 134, 255, 0.7)',
          'rgba(131, 56, 236, 0.7)',
          'rgba(255, 0, 110, 0.7)',
          'rgba(251, 86, 7, 0.7)',
          'rgba(239, 35, 60, 0.7)',
          'rgba(6, 214, 160, 0.7)',
          'rgba(255, 190, 11, 0.7)',
        ],
        borderColor: [
          '#00f0ff', '#3a86ff', '#8338ec', '#ff006e', '#fb5607', '#ef233c', '#06d6a0', '#ffbe0b',
        ],
        borderWidth: 1,
        borderRadius: 6,
        barPercentage: 0.65,
      }]
    },
    options: {
      ...getChartDefaults(),
      plugins: {
        ...getChartDefaults().plugins,
        legend: { display: false }
      },
      scales: {
        ...getChartDefaults().scales,
        y: {
          ...getChartDefaults().scales.y,
          beginAtZero: true,
        }
      }
    }
  });
}

function renderCategoryChart() {
  const ctx = document.getElementById('categoryChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Financial Fraud', 'Ransomware', 'Data Breach', 'Phishing', 'Cyber Stalking', 'Infrastructure', 'Espionage', 'Other'],
      datasets: [{
        data: [28, 22, 17, 14, 7, 5, 4, 3],
        backgroundColor: [
          '#00f0ff', '#3a86ff', '#8338ec', '#ff006e', '#fb5607', '#06d6a0', '#ffbe0b', '#505a6e',
        ],
        borderColor: '#0f1520',
        borderWidth: 3,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: '#8892a4',
            font: { family: 'Inter', size: 10 },
            padding: 10,
            usePointStyle: true,
            pointStyleWidth: 6,
          }
        },
        tooltip: getChartDefaults().plugins.tooltip,
      }
    }
  });
}

function renderTimelineChart() {
  const ctx = document.getElementById('timelineChart');
  if (!ctx) return;
  const months = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        {
          label: 'Total Incidents',
          data: [1240, 1380, 1520, 1710, 1890, 1650, 1780, 2010, 2340, 2180, 2560, 2740],
          borderColor: '#00f0ff',
          backgroundColor: 'rgba(0, 240, 255, 0.08)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: '#00f0ff',
          pointBorderColor: '#0f1520',
          pointBorderWidth: 2,
          borderWidth: 2.5,
        },
        {
          label: 'Resolved',
          data: [980, 1120, 1290, 1450, 1580, 1390, 1520, 1710, 1950, 1830, 2120, 2290],
          borderColor: '#06d6a0',
          backgroundColor: 'rgba(6, 214, 160, 0.05)',
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          pointBackgroundColor: '#06d6a0',
          pointBorderColor: '#0f1520',
          pointBorderWidth: 2,
          borderWidth: 2,
        },
        {
          label: 'Critical',
          data: [180, 210, 240, 310, 380, 290, 320, 410, 520, 480, 580, 620],
          borderColor: '#ef233c',
          backgroundColor: 'rgba(239, 35, 60, 0.05)',
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          pointBackgroundColor: '#ef233c',
          pointBorderColor: '#0f1520',
          pointBorderWidth: 2,
          borderWidth: 2,
        }
      ]
    },
    options: {
      ...getChartDefaults(),
      interaction: { mode: 'index', intersect: false },
      scales: {
        ...getChartDefaults().scales,
        y: { ...getChartDefaults().scales.y, beginAtZero: true }
      }
    }
  });
}

function renderSeverityChart() {
  const ctx = document.getElementById('severityChart');
  if (!ctx) return;
  const months = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [
        {
          label: 'Critical',
          data: [180, 210, 240, 310, 380, 290, 320, 410, 520, 480, 580, 620],
          backgroundColor: 'rgba(239, 35, 60, 0.75)',
          borderRadius: 3,
        },
        {
          label: 'High',
          data: [340, 380, 420, 480, 510, 440, 490, 560, 640, 590, 680, 720],
          backgroundColor: 'rgba(251, 86, 7, 0.75)',
          borderRadius: 3,
        },
        {
          label: 'Medium',
          data: [480, 520, 560, 610, 640, 590, 630, 690, 760, 720, 820, 870],
          backgroundColor: 'rgba(255, 190, 11, 0.65)',
          borderRadius: 3,
        },
        {
          label: 'Low',
          data: [240, 270, 300, 310, 360, 330, 340, 350, 420, 390, 480, 530],
          backgroundColor: 'rgba(6, 214, 160, 0.6)',
          borderRadius: 3,
        }
      ]
    },
    options: {
      ...getChartDefaults(),
      scales: {
        ...getChartDefaults().scales,
        x: { ...getChartDefaults().scales.x, stacked: true },
        y: { ...getChartDefaults().scales.y, stacked: true, beginAtZero: true },
      }
    }
  });
}

function renderThreatActorChart() {
  const ctx = document.getElementById('threatActorChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'polarArea',
    data: {
      labels: ['APT Groups', 'Hacktivists', 'Organized Crime', 'Lone Actors', 'Nation-State'],
      datasets: [{
        data: [85, 42, 73, 31, 67],
        backgroundColor: [
          'rgba(0, 240, 255, 0.55)',
          'rgba(58, 134, 255, 0.55)',
          'rgba(131, 56, 236, 0.55)',
          'rgba(255, 0, 110, 0.55)',
          'rgba(251, 86, 7, 0.55)',
        ],
        borderColor: [
          '#00f0ff', '#3a86ff', '#8338ec', '#ff006e', '#fb5607',
        ],
        borderWidth: 1.5,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: '#8892a4',
            font: { family: 'Inter', size: 10 },
            padding: 10,
            usePointStyle: true,
          }
        },
        tooltip: getChartDefaults().plugins.tooltip,
      },
      scales: {
        r: {
          ticks: { display: false },
          grid: { color: 'rgba(255,255,255,0.04)' },
        }
      }
    }
  });
}


// ========== SCROLL REVEAL ==========
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Animate severity bars and correlation bars
        entry.target.querySelectorAll('.severity-fill, .correlation-fill').forEach(fill => {
          const width = fill.getAttribute('data-width');
          if (width) {
            setTimeout(() => { fill.style.width = width; }, 200);
          }
        });
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });
}


// ========== ANIMATED COUNTERS ==========
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll('[data-count]');
        counters.forEach(counter => {
          if (counter.dataset.animated) return;
          counter.dataset.animated = 'true';
          const target = parseInt(counter.dataset.count);
          const prefix = counter.dataset.prefix || '';
          const suffix = counter.dataset.suffix || '';
          const duration = 2000;
          const startTime = performance.now();
          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);
            counter.textContent = prefix + current.toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.hero-stats, .analytics-top-row').forEach(el => {
    observer.observe(el);
  });
}


// ========== LIVE CLOCK ==========
function initLiveClock() {
  const clockEl = document.getElementById('liveClock');
  function updateClock() {
    const now = new Date();
    const utcStr = now.toUTCString().match(/\d{2}:\d{2}:\d{2}/)?.[0] || '';
    clockEl.textContent = utcStr + ' UTC';
  }
  updateClock();
  setInterval(updateClock, 1000);
}


// ========== CRIME MODAL ==========
function openCrimeModal(crime) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <button class="modal-close" id="modalClose">✕</button>
    <div style="font-size:3rem;margin-bottom:16px">${crime.icon}</div>
    <h2 style="font-family:'Orbitron',sans-serif;font-size:1.3rem;font-weight:700;margin-bottom:12px;color:var(--text-primary)">${crime.title}</h2>
    <p style="color:var(--text-secondary);line-height:1.8;margin-bottom:20px">${crime.desc}</p>
    <div style="margin-bottom:20px">
      <h4 style="font-family:'Orbitron',sans-serif;font-size:0.8rem;color:var(--neon-cyan);margin-bottom:10px;text-transform:uppercase;letter-spacing:2px">Attack Methods</h4>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${crime.methods.map(m => `<span style="font-family:'JetBrains Mono',monospace;font-size:0.78rem;padding:6px 14px;background:rgba(0,240,255,0.06);border:1px solid rgba(0,240,255,0.15);border-radius:50px;color:var(--neon-cyan)">${m}</span>`).join('')}
      </div>
    </div>
    <div style="margin-bottom:20px">
      <h4 style="font-family:'Orbitron',sans-serif;font-size:0.8rem;color:var(--neon-cyan);margin-bottom:10px;text-transform:uppercase;letter-spacing:2px">Forensic Evidence Types</h4>
      <ul style="color:var(--text-secondary);font-size:0.88rem;line-height:2;padding-left:20px">
        <li>Network traffic logs & packet captures</li>
        <li>System memory dumps & volatile data</li>
        <li>Email headers & communication metadata</li>
        <li>Filesystem artifacts & timeline analysis</li>
        <li>Blockchain transaction records</li>
      </ul>
    </div>
    <div>
      <h4 style="font-family:'Orbitron',sans-serif;font-size:0.8rem;color:var(--neon-cyan);margin-bottom:10px;text-transform:uppercase;letter-spacing:2px">Severity Assessment</h4>
      <div class="crime-card-severity severity-${crime.severity}" style="font-size:0.85rem">
        <span>${crime.severity.toUpperCase()}</span>
        <div class="severity-bar" style="height:6px">
          <div class="severity-fill" style="width:${crime.severityPercent}%"></div>
        </div>
        <span>${crime.severityPercent}%</span>
      </div>
    </div>
  `;
  overlay.classList.add('active');

  const closeBtn = document.getElementById('modalClose');
  closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('active');
  });
}
