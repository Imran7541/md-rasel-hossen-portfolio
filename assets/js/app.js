/**
 * MD Rasel Hossen - Portfolio Application Scripts
 * Implements theme toggle, clipboard copy, CV printing, mobile menu, and interactive toasts.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setupMobileMenu();
  setupContactForm();
  setupBackToTop();
});

/**
 * Initialize theme based on localStorage or system preferences
 */
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
    updateThemeIcons(true);
  } else {
    document.documentElement.classList.remove('dark');
    updateThemeIcons(false);
  }

  // Bind toggle buttons
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });
}

/**
 * Toggle light/dark theme and persist preference
 */
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeIcons(isDark);
  showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled', 'info');
}

/**
 * Update theme toggle icons (moon vs sun)
 */
function updateThemeIcons(isDark) {
  const themeIcons = document.querySelectorAll('.theme-toggle-icon');
  themeIcons.forEach(icon => {
    if (isDark) {
      icon.className = 'theme-toggle-icon fa-solid fa-sun text-amber-400 text-lg transition-transform duration-300 hover:rotate-45';
    } else {
      icon.className = 'theme-toggle-icon fa-solid fa-moon text-slate-600 text-lg transition-transform duration-300 hover:-rotate-12';
    }
  });
}

/**
 * Mobile Navigation Drawer
 */
function setupMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
      mobileMenu.classList.remove('hidden');
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.innerHTML = '<i class="fa-solid fa-xmark text-xl"></i>';
    } else {
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
    }
  });

  // Auto-close on link click
  const navLinks = mobileMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
    });
  });
}

/**
 * Copy text to clipboard with animated feedback and toast
 * @param {string} text - Text to copy
 * @param {HTMLElement} btn - The button clicked
 */
function copyToClipboard(text, btn) {
  if (!text) return;

  const performCopy = () => {
    showToast(`Copied to clipboard: ${text}`, 'success');
    if (btn) {
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check text-emerald-500 mr-1.5"></i><span>Copied!</span>';
      btn.classList.add('ring-2', 'ring-emerald-400', 'bg-emerald-50', 'dark:bg-emerald-950/40');
      
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove('ring-2', 'ring-emerald-400', 'bg-emerald-50', 'dark:bg-emerald-950/40');
      }, 2000);
    }
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(performCopy)
      .catch(() => fallbackCopy(text, performCopy));
  } else {
    fallbackCopy(text, performCopy);
  }
}

/**
 * Fallback clipboard copy using textarea element
 */
function fallbackCopy(text, callback) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.top = '-9999px';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    if (callback) callback();
  } catch (err) {
    showToast('Failed to copy text', 'error');
  }
  document.body.removeChild(textArea);
}

/**
 * Trigger CV Print
 */
function printCV() {
  window.print();
}

/**
 * Copy full formatted text resume
 */
function copyFullCV() {
  const cvText = `=====================================================
MD RASEL HOSSEN
Aspiring Entrepreneur & Business Operations Specialist
=====================================================
Contact:
- Phone: 01765338338 / 01606245147
- Email: mdraselhossen200568@gmail.com
- Permanent Address: Village: Korpati, Post Office: Chodiya Bazar, Upazila: Nangalkot, District: Cumilla, Bangladesh
- Current Location: Dhaka, Bangladesh

CAREER OBJECTIVE:
Dedicated and detail-oriented professional with an Honours background in Al-Hadith & Islamic Studies at Dhaka Govt Alia Madrasah, certified in NSDA Computer Operation Level-3 and As-Sunnah Small Business Management. Aspiring to apply strong administrative, accounting, and computing competencies in a corporate operations role while working toward building sustainable enterprises.

ACADEMIC QUALIFICATIONS:
1. Honours (Undergraduate) in Al-Hadith & Islamic Studies
   - Institution: Dhaka Govt Alia Madrasah
   - Status: Currently Studying (Ongoing)
2. Alim (HSC Equivalent)
   - Institution: Abeda Noor Fazil Madrasah
   - Passing Year: 2025 | Result: GPA 4.71 / 5.00
3. Dakhil (SSC Equivalent)
   - Institution: Abeda Noor Fazil Madrasah
   - Passing Year: 2023 | Result: GPA 5.00 / 5.00 (Golden)
4. JDC (Junior Dakhil Certificate)
   - Institution: Abeda Noor Fazil Madrasah
   - Passing Year: 2020 | Result: Passed
5. PSC (Primary Samaponi Certificate)
   - Institution: Baytush Sharaf Adarsha Kamil Madrasah
   - Passing Year: 2018 | Result: GPA 4.56 / 5.00

PROFESSIONAL CERTIFICATIONS:
- National Skills Standard Certificate - Computer Operation Level-3
  Issued by: National Skills Development Authority (NSDA), Prime Minister's Office, Bangladesh
- Small Business Management Certification
  Issued by: As-Sunnah Skill Development Institute
- Darul Qirat Intensive Quranic Recitation & Tajweed (6-Month Course, 2025)
  Issued by: Darul Qirat Majidiya Fultoli Trust
- Certified Instructor / Teacher (Ramadan 2026)
  Issued by: Darul Qirat Majidiya Fultoli Trust

CORE SKILLS:
- Microsoft Office (Word, Advanced Excel Spreadsheets, PowerPoint)
- Fast bilingual typing (English & Bangla Unicode/Bijoy)
- Basic Accounting, Invoicing, Cash Flow, and Bookkeeping
- Office Administration, Archiving, and Data Integrity
- Team Leadership, Public Speaking & Community Coordination
=====================================================`;

  copyToClipboard(cvText, null);
  showToast('Full plain-text CV copied to clipboard!', 'success');
}

/**
 * Interactive Toast notification system
 */
function showToast(message, type = 'success') {
  const toastContainer = document.getElementById('toast-container');
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-sm font-medium transform transition-all duration-300 translate-y-2 opacity-0 ${
    type === 'success' 
      ? 'bg-emerald-600 text-white' 
      : type === 'error'
      ? 'bg-rose-600 text-white'
      : 'bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900'
  }`;

  const iconClass = type === 'success' 
    ? 'fa-solid fa-circle-check text-emerald-200' 
    : type === 'error'
    ? 'fa-solid fa-circle-exclamation text-rose-200'
    : 'fa-solid fa-circle-info text-sky-400';

  toast.innerHTML = `
    <i class="${iconClass} text-lg"></i>
    <span class="flex-1">${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Trigger enter animation
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  });

  // Auto remove
  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-2', 'opacity-0');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 2500);
}

/**
 * Contact Form Simulation
 */
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]')?.value || 'Guest';
    const email = form.querySelector('[name="email"]')?.value || '';
    const subject = form.querySelector('[name="subject"]')?.value || 'Inquiry';
    const message = form.querySelector('[name="message"]')?.value || '';

    if (!name.trim() || !message.trim()) {
      showToast('Please fill in required fields', 'error');
      return;
    }

    // Simulate sending message
    showToast(`Thank you, ${name}! Your message has been received.`, 'success');
    form.reset();
  });
}

/**
 * Back to Top Floating Button
 */
function setupBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.remove('opacity-0', 'invisible');
      backToTopBtn.classList.add('opacity-100', 'visible');
    } else {
      backToTopBtn.classList.add('opacity-0', 'invisible');
      backToTopBtn.classList.remove('opacity-100', 'visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
