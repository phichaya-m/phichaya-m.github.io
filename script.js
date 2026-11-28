// Bilingual Content Translations (English & Thai)
const translations = {
  en: {
    navBrandName: "Phichaya Muhamad",
    navBrandSub: "Personal Portfolio",
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navSkills: "Skills",
    navEducation: "Education",
    navContact: "Contact",
    navCta: "Get in Touch",
    langLabel: "Language / ภาษา",

    heroGreeting: "Hello",
    heroName: 'Phichaya <span class="text-[#388087]">Muhamad</span>',
    heroSubtitle: "Digital Technology in Medicine Student",
    heroDesc: 'Hello! I\'m <strong class="text-[#388087] font-semibold">Phichaya Muhamad</strong>, a third-year undergraduate student in Digital Technology in Medicine at <strong class="text-[#388087] font-semibold">Walailak University</strong>. Looking for an internship opportunity to gain hands-on experience, learn from experienced teams, and apply my skills in data workflows and technology systems.',
    heroContactBtn: "Contact Me",
    heroProjectsBtn: "View Projects",
    photoBadge: "It's me",

    ribbonUnivTitle: "University",
    ribbonUnivName: "Walailak University",
    ribbonUnivDesc: "School of Informatics",
    ribbonDegreeTitle: "Degree / Major",
    ribbonDegreeName: "B.Sc. DT in Medicine",
    ribbonDegreeDesc: "Third-Year Student",
    ribbonGpaTitle: "Academic Record",
    ribbonGpaVal: "GPAX 3.87",
    ribbonGpaDesc: "High Distinction",
    ribbonStatusTitle: "Opportunity",
    ribbonStatusBadge: "Seeking Internship",
    ribbonStatusDesc: "Data & Tech Roles",

    aboutBadge: "About Me",
    aboutTitle: "Curious Learner at the Intersection of Medicine & Technology",
    aboutDesc: "I am Phichaya Muhamad, a third-year undergraduate student in Digital Technology in Medicine at Walailak University. My studies combine foundational computer science, data handling, and healthcare applications. I am eager to learn, adapt quickly, and contribute as an intern in real-world technology and data teams.",
    pillar1Title: "Academic Foundation",
    pillar1Desc: "Studying core database systems (SQL, PostgreSQL), programming in Python & TypeScript, and modern digital healthcare principles with strong academic performance (GPAX 3.87).",
    pillar2Title: "Hands-on Coursework",
    pillar2Desc: "Experience with university research projects involving sensor data processing, automated data pipelines, and developing full-stack web applications for clinical research workflows.",
    pillar3Title: "Eager to Learn & Contribute",
    pillar3Desc: "Actively seeking an internship where I can learn industry best practices, collaborate with mentors, and contribute positively to real engineering tasks.",

    projectsBadge: "Academic & Development Projects",
    projectsTitle: "Projects & Practical Experience",
    projectsDesc: "Detailed view of my major research work and system development projects at Walailak University.",

    project1Badge: "Major Research Project",
    project1Univ: "Walailak University",
    project1Title: "Development of an Early Detection System for PM2.5 Induced Allergic Rhinitis Exacerbation Using Ensemble Machine Learning and Physiological Signals",
    project1Desc: "Conducted research on integrating multi-source physiological signals with clinical and environmental data from 36 participants to support allergic rhinitis study.",
    project1Bullet1: "Engineered an end-to-end data pipeline and structured dataset integrating physiological signals (HRV, EDA, and related physiological metrics) with clinical and environmental data from 36 participants.",
    project1Bullet2: "Automated data cleaning, signal preprocessing, and feature extraction using Python (Pandas, NumPy, and NeuroKit2) to generate standardized datasets.",
    project1Bullet3: "Developed, trained, and evaluated Ensemble Machine Learning models using extracted physiological features.",
    project1StackLabel: "Tech Stack Used",
    project1Overview: "Project Overview",
    project1Participants: "36 Participants",
    project1DomainLabel: "Domain:",
    project1DomainVal: "Digital Health & Environmental Data",
    project1SignalLabel: "Signal Modalities:",
    project1SignalVal: "HRV, EDA & PM2.5 readings",
    project1AlgoLabel: "Algorithms:",

    project2Badge: "System Development",
    project2SubBadge: "Web Application & Database",
    project2Title: "Full-Stack Data Pipeline Web Application",
    project2Desc: "A full-stack web application designed to collect data, manage participant records, and automate multi-stage research workflows.",
    project2Bullet1: "Developed a full-stack web application to collect data, manage participant records, and track progress across multiple research stages.",
    project2Bullet2: "Built automated data sync workflows connecting Supabase (PostgreSQL), Google Sheets, and cloud storage to support vital sign logging and centralized backup.",
    project2Bullet3: "Implemented standardized data schemas and validation rules to reduce data entry errors and prepare structured datasets for future machine learning development.",
    project2StackLabel: "Tech Stack Used",
    project2Overview: "System Overview",
    project2Status: "Production Setup",
    project2FrontendLabel: "Frontend:",
    project2BackendLabel: "Backend / DB:",
    project2AutomationLabel: "Automation:",
    project2AutomationVal: "Google Apps Script & Cloud sync",
    project2DeployLabel: "Deployment:",
    project2DeployVal: "Vercel Platform",

    skillsBadge: "Technical Skills",
    skillsTitle: "Tools & Technical Competencies",
    skillsDesc: "Technologies and tools I have learned and applied in university coursework and research projects.",
    skillsLangTitle: "Languages",
    skillsLangPrimary: "Primary",
    skillsLangQueries: "Database Queries",
    skillsLangFrontend: "Frontend Dev",
    skillsLangWeb: "Web Scripting",
    skillsDataTitle: "Data & Databases",
    skillsMlTitle: "Machine Learning",
    skillsWebTitle: "Web & Tools",

    eduBadge: "Education",
    eduTitle: "Education & Academic Record",
    eduUniv: "Walailak University",
    eduDegree: "Bachelor of Science (B.Sc.) in Digital Technology in Medicine",
    eduDesc: "Integrating Computer Science, Data Systems, and Biomedical Technology.",
    eduYear: "Third Year",
    eduGpaTitle: "Cumulative GPAX",
    eduGpaDesc: "High Academic Standing",

    contactBadge: "Contact",
    contactTitle: "Let's get in touch!",
    contactDesc: "I am interested in internship opportunities where I can learn and contribute. Feel free to contact me directly via email or phone.",
    contactEmailLabel: "Email",
    contactPhoneLabel: "Phone",
    contactLocLabel: "Location",
    contactLocVal: "Bangkok, Thailand (10510)",
    formTitle: "Send a Message",
    formNameLabel: "Your Name / Organization",
    formNamePlaceholder: "e.g. Recruiter / Company Name",
    formEmailLabel: "Email Address",
    formEmailPlaceholder: "name@company.com",
    formMsgLabel: "Message",
    formMsgPlaceholder: "Hi Phichaya, we would like to invite you for an internship interview...",
    formSubmitBtn: "Send via Email",

    footerName: "Phichaya Muhamad",
    footerRights: "Walailak University • Digital Technology in Medicine",
    toastCopied: "Email copied to clipboard!",
    toastOpeningEmail: "Opening your email client..."
  },

  th: {
    navBrandName: "พิชญา มูหะหมัด",
    navBrandSub: "Personal Portfolio",
    navHome: "หน้าแรก",
    navAbout: "เกี่ยวกับฉัน",
    navProjects: "ผลงาน",
    navSkills: "ทักษะ",
    navEducation: "การศึกษา",
    navContact: "ติดต่อ",
    navCta: "ติดต่อฉัน",
    langLabel: "ภาษา / Language",

    heroGreeting: "สวัสดีค่ะ",
    heroName: 'พิชญา <span class="text-[#388087]">มูหะหมัด</span>',
    heroSubtitle: "นักศึกษาเทคโนโลยีดิจิทัลทางการแพทย์",
    heroDesc: 'สวัสดีค่ะ ดิฉัน <strong>พิชญา มูหะหมัด</strong> นักศึกษาชั้นปีที่ 3 สาขาเทคโนโลยีดิจิทัลทางการแพทย์ <strong class="text-[#388087] font-semibold">มหาวิทยาลัยวลัยลักษณ์</strong> กำลังมองหาโอกาสฝึกงานเพื่อเรียนรู้การทำงานจริงจากทีมงานมืออาชีพ และนำทักษะด้านระบบข้อมูลและการพัฒนาเทคโนโลยีมาช่วยสนับสนุนงาน',
    heroContactBtn: "ติดต่อฉัน",
    heroProjectsBtn: "ดูผลงาน",
    photoBadge: "It's me",

    ribbonUnivTitle: "สถาบันการศึกษา",
    ribbonUnivName: "มหาวิทยาลัยวลัยลักษณ์",
    ribbonUnivDesc: "สำนักวิชาสารสนเทศศาสตร์",
    ribbonDegreeTitle: "หลักสูตร / สาขาวิชา",
    ribbonDegreeName: "วท.บ. เทคโนโลยีดิจิทัลทางการแพทย์",
    ribbonDegreeDesc: "นักศึกษาชั้นปีที่ 3",
    ribbonGpaTitle: "ผลการเรียนสะสม",
    ribbonGpaVal: "GPAX 3.87",
    ribbonGpaDesc: "ผลการเรียนระดับดีเด่น",
    ribbonStatusTitle: "สถานะการเปิดรับ",
    ribbonStatusBadge: "เปิดรับโอกาสฝึกงาน",
    ribbonStatusDesc: "ด้านข้อมูลและเทคโนโลยี",

    aboutBadge: "เกี่ยวกับฉัน",
    aboutTitle: "ผู้เรียนรู้ที่มุ่งมั่นในจุดบรรจบของการแพทย์และเทคโนโลยี",
    aboutDesc: "ดิฉันชื่อ พิชญา มูหะหมัด เป็นนักศึกษาชั้นปีที่ 3 สาขาเทคโนโลยีดิจิทัลทางการแพทย์ มหาวิทยาลัยวลัยลักษณ์ การเรียนการสอนครอบคลุมทั้งวิทยาการคอมพิวเตอร์ ระบบฐานข้อมูล และเทคโนโลยีสุขภาพ มีความพร้อมในการเรียนรู้สิ่งใหม่ ปรับตัวเร็ว และตั้งใจทำงานในฐานะนักศึกษาฝึกงานเพื่อนำความรู้มาสร้างประโยชน์จริง",
    pillar1Title: "พื้นฐานด้านวิชาการ",
    pillar1Desc: "ศึกษาด้านระบบฐานข้อมูล (SQL, PostgreSQL) การเขียนโปรแกรมภาษา Python และ TypeScript รวมถึงหลักการเทคโนโลยีสุขภาพดิจิทัล พร้อมผลการเรียนสะสม 3.87",
    pillar2Title: "ประสบการณ์จากโครงงาน",
    pillar2Desc: "มีประสบการณ์พัฒนาโครงงานวิจัยมหาวิทยาลัยเกี่ยวกับการประมวลผลข้อมูลเซนเซอร์ ท่อส่งข้อมูลอัตโนมัติ และการพัฒนาเว็บแอปพลิเคชันสำหรับจัดการงานวิจัยคลินิก",
    pillar3Title: "กระตือรือร้นและพร้อมเรียนรู้",
    pillar3Desc: "มุ่งมั่นที่จะเข้ารับการฝึกงานเพื่อเรียนรู้แนวปฏิบัติมาตรฐานระดับองค์กร ร่วมงานกับพี่ๆ ในทีม และช่วยเหลืองานอย่างเต็มกำลังความสามารถ",

    projectsBadge: "ผลงานและโครงงานวิชาการ",
    projectsTitle: "โครงงานและประสบการณ์ปฏิบัติการ",
    projectsDesc: "รายละเอียดผลงานวิจัยหลักและการพัฒนาระบบซอฟต์แวร์ระหว่างศึกษาที่มหาวิทยาลัยวลัยลักษณ์",

    project1Badge: "โครงงานวิจัยหลัก",
    project1Univ: "มหาวิทยาลัยวลัยลักษณ์",
    project1Title: "Development of an Early Detection System for PM2.5 Induced Allergic Rhinitis Exacerbation Using Ensemble Machine Learning and Physiological Signals",
    project1Desc: "ทำการศึกษาวิจัยเพื่อบูรณาการข้อมูลสัญญาณสรีรวิทยาร่วมกับข้อมูลคลินิกและสภาพแวดล้อมจากกลุ่มตัวอย่าง 36 ราย เพื่อรองรับการศึกษาโรคจมูกอักเสบจากภูมิแพ้",
    project1Bullet1: "พัฒนาระบบท่อส่งข้อมูลแบบครบวงจรและจัดระเบียบชุดข้อมูลสัญญาณสรีรวิทยา (HRV, EDA) ร่วมกับข้อมูลคลินิกและสภาพแวดล้อมจากผู้เข้าร่วม 36 ราย",
    project1Bullet2: "ประมวลผลและทำความสะอาดสัญญาณสรีรวิทยาอัตโนมัติด้วย Python (Pandas, NumPy, NeuroKit2) เพื่อสร้างชุดข้อมูลมาตรฐาน",
    project1Bullet3: "พัฒนา ฝึกฝน และประเมินโมเดล Machine Learning แบบ Ensemble (LightGBM, XGBoost, CatBoost) จากฟีเจอร์สรีรวิทยาที่สกัดได้",
    project1StackLabel: "เครื่องมือและเทคโนโลยีที่ใช้",
    project1Overview: "ข้อมูลสรุปโครงงาน",
    project1Participants: "กลุ่มตัวอย่าง 36 ราย",
    project1DomainLabel: "ขอบเขต:",
    project1DomainVal: "ข้อมูลสุขภาพดิจิทัลและสภาพแวดล้อม",
    project1SignalLabel: "สัญญาณที่ใช้:",
    project1SignalVal: "สัญญาณ HRV, EDA และค่า PM2.5",
    project1AlgoLabel: "โมเดลที่ใช้:",

    project2Badge: "การพัฒนาระบบ",
    project2SubBadge: "เว็บแอปพลิเคชันและฐานข้อมูล",
    project2Title: "เว็บแอปพลิเคชัน Full-Stack จัดการท่อส่งข้อมูลและติดตามผู้เข้าร่วมงานวิจัยคลินิก",
    project2Desc: "พัฒนาเว็บแพลตฟอร์มรวบรวมข้อมูลและติดตามกลุ่มตัวอย่าง เพื่อสนับสนุนขั้นตอนงานวิจัยทางคลินิกแบบหลายขั้นตอนและการจัดการเวชระเบียน",
    project2Bullet1: "พัฒนาเว็บแอปพลิเคชันแบบ Full-Stack เพื่อรวบรวมข้อมูล จัดการเวชระเบียนผู้เข้าร่วม และติดตามความคืบหน้าในแต่ละขั้นตอนของการวิจัย",
    project2Bullet2: "สร้างเวิร์กโฟลว์ซิงค์ข้อมูลอัตโนมัติเชื่อมต่อระหว่าง Supabase (PostgreSQL), Google Sheets และ Cloud Storage เพื่อรองรับการบันทึกสัญญาณชีพและการสำรองข้อมูลส่วนกลาง",
    project2Bullet3: "กำหนด Schema ข้อมูลและกฎการตรวจสอบความถูกต้อง (Validation Rules) ที่เป็นมาตรฐาน เพื่อลดข้อผิดพลาดจากการกรอกข้อมูล และเตรียมชุดข้อมูลที่มีโครงสร้างสำหรับการพัฒนา Machine Learning ในอนาคต",
    project2StackLabel: "เครื่องมือและเทคโนโลยีที่ใช้",
    project2Overview: "ภาพรวมระบบ",
    project2Status: "พร้อมใช้งานจริง",
    project2FrontendLabel: "ส่วนหน้า (Frontend):",
    project2BackendLabel: "ส่วนหลังและฐานข้อมูล:",
    project2AutomationLabel: "ระบบอัตโนมัติ:",
    project2AutomationVal: "Google Apps Script & ซิงค์คลาวด์",
    project2DeployLabel: "การติดตั้งระบบ:",
    project2DeployVal: "แพลตฟอร์ม Vercel",

    skillsBadge: "ทักษะทางเทคนิค",
    skillsTitle: "เครื่องมือและความสามารถทางเทคนิค",
    skillsDesc: "เครื่องมือและเทคโนโลยีที่ได้ศึกษาและประยุกต์ใช้ในการเรียนและโครงงานวิจัย",
    skillsLangTitle: "ภาษาโปรแกรมมิ่ง",
    skillsLangPrimary: "ภาษาหลัก",
    skillsLangQueries: "คำสั่งฐานข้อมูล",
    skillsLangFrontend: "พัฒนาเว็บ",
    skillsLangWeb: "สคริปต์เว็บ",
    skillsDataTitle: "ระบบข้อมูลและฐานข้อมูล",
    skillsMlTitle: "การเรียนรู้ของเครื่อง (ML)",
    skillsWebTitle: "การพัฒนาเว็บและเครื่องมือ",

    eduBadge: "ข้อมูลการศึกษา",
    eduTitle: "ประวัติการศึกษาและผลการเรียน",
    eduUniv: "มหาวิทยาลัยวลัยลักษณ์",
    eduDegree: "วิทยาศาสตรบัณฑิต (วท.บ.) สาขาเทคโนโลยีดิจิทัลทางการแพทย์",
    eduDesc: "บูรณาการวิทยาการคอมพิวเตอร์ ระบบข้อมูล และเทคโนโลยีชีวการแพทย์",
    eduYear: "นักศึกษาชั้นปีที่ 3",
    eduGpaTitle: "ผลการเรียนเฉลี่ยสะสม",
    eduGpaDesc: "ผลการเรียนระดับดีเด่น",

    contactBadge: "ติดต่อ",
    contactTitle: "ติดต่อสอบถามหรือพูดคุย",
    contactDesc: "ดิฉันมีความสนใจในโอกาสฝึกงานเพื่อเรียนรู้และร่วมงานกับทีม สามารถติดต่อดิฉันได้โดยตรงผ่านอีเมลหรือโทรศัพท์",
    contactEmailLabel: "อีเมล",
    contactPhoneLabel: "โทรศัพท์",
    contactLocLabel: "ที่อยู่",
    contactLocVal: "กรุงเทพมหานคร, ประเทศไทย (10510)",
    formTitle: "ส่งข้อความถึงฉัน",
    formNameLabel: "ชื่อผู้ติดต่อ / องค์กร",
    formNamePlaceholder: "เช่น ฝ่ายบุคคล / ชื่อบริษัท",
    formEmailLabel: "ที่อยู่อีเมล",
    formEmailPlaceholder: "name@company.com",
    formMsgLabel: "ข้อความ",
    formMsgPlaceholder: "สวัสดีคุณพิชญา ทางบริษัทมีความสนใจอยากพูดคุยเรื่องการฝึกงาน...",
    formSubmitBtn: "ส่งข้อความผ่านอีเมล",

    footerName: "พิชญา มูหะหมัด",
    footerRights: "มหาวิทยาลัยวลัยลักษณ์ • สาขาเทคโนโลยีดิจิทัลทางการแพทย์",
    toastCopied: "คัดลอกอีเมลเรียบร้อยแล้ว!",
    toastOpeningEmail: "กำลังเปิดโปรแกรมอีเมล..."
  }
};

// Current Active Language (Default to Thai as requested, or check stored preference)
let currentLang = localStorage.getItem('portfolio_lang') || 'th';

// Set and Apply Language
function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('portfolio_lang', lang);
  document.documentElement.lang = lang;

  const data = translations[lang];

  // Update text elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (data[key] !== undefined) {
      el.innerHTML = data[key];
    }
  });

  // Update input and textarea placeholders with data-i18n-placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (data[key] !== undefined) {
      el.placeholder = data[key];
    }
  });

  // Update language buttons active state
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    const btnLang = btn.getAttribute('data-lang-btn');
    if (btnLang === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Re-create lucide icons inside updated elements if needed
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  // Apply saved or default language
  setLanguage(currentLang);
});

// Dynamic Navbar Shadow on Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 20) {
    navbar.classList.add('shadow-sm', 'bg-[#F6F6F2]/95');
    navbar.classList.remove('bg-[#F6F6F2]/80');
  } else {
    navbar.classList.remove('shadow-sm', 'bg-[#F6F6F2]/95');
    navbar.classList.add('bg-[#F6F6F2]/80');
  }
});

// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
let isMenuOpen = false;

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
      mobileMenu.classList.remove('hidden');
    } else {
      mobileMenu.classList.add('hidden');
    }
  });

  // Close mobile menu when clicking a link
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      isMenuOpen = false;
      mobileMenu.classList.add('hidden');
    });
  });
}

// Copy Email to Clipboard with Toast Notification
function copyEmailToClipboard() {
  const email = 'phichaya5366@gmail.com';
  navigator.clipboard.writeText(email).then(() => {
    const msg = translations[currentLang]?.toastCopied || 'Copied to clipboard: ' + email;
    showToast(msg);

    const copyEmailText = document.getElementById('copyEmailText');
    if (copyEmailText) {
      const originalText = copyEmailText.innerText;
      copyEmailText.innerText = currentLang === 'th' ? 'คัดลอกแล้ว!' : 'Copied!';
      setTimeout(() => {
        copyEmailText.innerText = originalText;
      }, 2500);
    }
  }).catch(err => {
    console.error('Failed to copy email:', err);
    showToast('Email: ' + email);
  });
}

// Toast Notification Manager
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');

  if (!toast || !toastMessage) return;

  toastMessage.innerText = message;
  toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
  toast.classList.add('translate-y-0', 'opacity-100');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
  }, 3500);
}

// Smooth Scroll to Element
function scrollToElement(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// Contact Form Handler
function handleContactSubmit(event) {
  event.preventDefault();

  const senderName = document.getElementById('senderName')?.value || 'Inquirer';
  const senderEmail = document.getElementById('senderEmail')?.value || '';
  const messageText = document.getElementById('messageText')?.value || '';

  const subject = encodeURIComponent(
    currentLang === 'th'
      ? `ติดต่อสอบถามโอกาสฝึกงาน จาก ${senderName}`
      : `Internship Opportunity / Inquiry from ${senderName}`
  );

  const body = encodeURIComponent(
    `Hello Phichaya,\n\nName / Organization: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${messageText}\n\nSent from Portfolio Website`
  );

  const openMsg = translations[currentLang]?.toastOpeningEmail || 'Opening your email client...';
  showToast(openMsg);

  setTimeout(() => {
    window.location.href = `mailto:phichaya5366@gmail.com?subject=${subject}&body=${body}`;
  }, 600);
}
