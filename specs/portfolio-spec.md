---
title: "MD Rasel Hossen - Professional Personal Portfolio & CV Website Specification"
version: "1.0.0"
date: "2026-11-28"
status: "APPROVED"
author: "Architect Agent"
target_user: "MD RASEL HOSSEN"
technology_stack:
  markup: "HTML5 Semantic"
  styling: "Tailwind CSS (Modern CDN with customized theme tokens)"
  interactivity: "Vanilla JavaScript (ES6+ modular)"
  icons: "FontAwesome 6.5.1 / Lucide Icons via CDN"
  typography: "Google Fonts ('Inter' for UI & body, 'Plus Jakarta Sans' for headings)"
client_profile:
  full_name: "MD RASEL HOSSEN"
  professional_title: "Aspiring Entrepreneur & Business Operations Specialist"
  tagline: "Bridging Academic Rigor, Certified IT Proficiency, and Ethical Enterprise Management"
  photo_path: "assets/images/profile.jpg"
  contacts:
    primary_phone: "01765338338"
    secondary_phone: "01606245147"
    email: "mdraselhossen200568@gmail.com"
    address:
      village: "Korpati"
      post_office: "Chodiya Bazar"
      upazila: "Nangalkot"
      district: "Cumilla"
      country: "Bangladesh"
    socials:
      facebook: "https://facebook.com"
      linkedin: "https://linkedin.com"
  academic_background:
    - level: "Honours (Undergraduate)"
      program: "Al-Hadith & Islamic Studies"
      institution: "Dhaka Govt Alia Madrasah"
      status: "Currently Studying"
      passing_year: "Ongoing"
      result: "In Progress"
    - level: "Alim (HSC Equivalent)"
      institution: "Abeda Noor Fazil Madrasah"
      passing_year: "2025"
      result: "GPA 4.71 / 5.00"
    - level: "Dakhil (SSC Equivalent)"
      institution: "Abeda Noor Fazil Madrasah"
      passing_year: "2023"
      result: "GPA 5.00 / 5.00 (Golden)"
    - level: "JDC (Junior Dakhil Certificate)"
      institution: "Abeda Noor Fazil Madrasah"
      passing_year: "2020"
      result: "Passed"
    - level: "PSC (Primary Samaponi Certificate)"
      institution: "Baytush Sharaf Adarsha Kamil Madrasah"
      passing_year: "2018"
      result: "GPA 4.56 / 5.00"
  certifications:
    - title: "National Skills Standard Certificate - Computer Operation Level-3"
      issuer: "National Skills Development Authority (NSDA), Government of Bangladesh"
      skills: ["Advanced Word Processing", "Spreadsheet Modeling & Data Entry", "Database Management", "OS & Office Automation"]
      credential_type: "National Professional Qualification"
    - title: "Small Business Management Certification"
      issuer: "As-Sunnah Skill Development Institute"
      skills: ["Business Planning & Strategy", "Cash Flow & Expense Tracking", "Inventory & Vendor Management", "Ethical Entrepreneurship"]
      credential_type: "Professional Certification"
    - title: "Darul Qirat Intensive Quranic Recitation & Tajweed (6-Month Course)"
      issuer: "Darul Qirat Majidiya Fultoli Trust"
      passing_year: "2025"
      credential_type: "Religious & Pedagogical Certification"
    - title: "Certified Instructor / Teacher"
      issuer: "Darul Qirat Majidiya Fultoli Trust"
      tenure: "Ramadan 2026"
      credential_type: "Teaching & Community Leadership"
  career_vision:
    immediate_goal: "Gain hands-on corporate experience in business management, accounts, office administration, and operational coordination."
    long_term_vision: "Build and scale modern, ethical commercial enterprises in Bangladesh, leveraging modern computing tools and robust management frameworks."
---

# Specification Document: MD Rasel Hossen Portfolio Website

## 1. Executive Summary & Vision

This document provides the canonical Specification-Driven Development (SDD) source of truth for the professional portfolio website of **MD RASEL HOSSEN**. The website is designed to be an ultra-modern, high-converting, responsive single-page digital identity and interactive curriculum vitae (CV).

The portfolio highlights MD Rasel Hossen's unique blend of:
1. **Academic Excellence & Integrity**: Rigorous Islamic and foundational studies from renowned institutions (Dhaka Govt Alia Madrasah, Abeda Noor Fazil Madrasah, Baytush Sharaf).
2. **Certified Technical Acumen**: NSDA Level-3 certified computer operator with advanced office administration, reporting, and data handling skills.
3. **Entrepreneurial Readiness**: Formal training in Small Business Management from As-Sunnah Skill Development Institute, equipped for corporate accounting, bookkeeping, and operational roles.
4. **Leadership & Moral Character**: Teaching and communication expertise gained through the Darul Qirat Majidiya Fultoli Trust.

---

## 2. User Personas & Target Audiences

| Persona | Role / Description | Primary Goal on Site | Key Conversion Action |
| :--- | :--- | :--- | :--- |
| **Corporate Recruiter / HR Manager** | Talent acquisition specialist in Dhaka looking for junior office administrators, executive assistants, or business associates. | Verify qualifications, GPA scores, NSDA computer certification, and download printable CV. | Click "Download CV" / "Print CV" or Copy Phone/Email. |
| **Business Owner / SME Entrepreneur** | Business founders seeking trustworthy accounts assistants, operations associates, or branch managers. | Assess business management knowledge (As-Sunnah certified), organizational skills, and work ethic. | Send direct message via WhatsApp or Contact Form. |
| **Academic / Community Leader** | Madrasah alumni, institutional peers, and community organizers. | Learn about Rasel's background, educational milestones, and community leadership. | Connect on LinkedIn or Facebook. |

---

## 3. Information Architecture & Section Breakdown

The site is engineered as a seamless single-page application (SPA) with smooth anchor scrolling, dynamic theme toggle, interactive modals, and copy-to-clipboard utilities.

```mermaid
graph TD
    A[Navigation Bar: Brand + Links + Theme Toggle + CV Button] --> B[Hero Section: Profile Photo + Badges + Bio + CTAs]
    B --> C[About Section: The Journey from Cumilla to Dhaka]
    C --> D[Core Competencies: Skills Grid categorized into 3 pillars]
    D --> E[Education Timeline: Academic Progression with GPA Badges]
    E --> F[Certifications & Training: NSDA, As-Sunnah, Darul Qirat]
    F --> G[Career Vision & Business Aspirations]
    G --> H[Interactive CV Preview & Print Mode]
    H --> I[Contact & Connectivity: Interactive phone/email copy + Location + Form]
    I --> J[Footer: Quick Links + Social Media + Copyright]
```

### 3.1. Navigation Header (Fixed / Sticky)
- **Brand Logo / Name**: "MD RASEL HOSSEN" with a subtle modern badge ("Available for Opportunities").
- **Nav Links**: About, Skills, Education, Certifications, Vision, CV Preview, Contact.
- **Actions**:
  - Dark / Light Theme Toggle (persistent via `localStorage` with system-preference fallback).
  - Quick "Get in Touch" or "Download CV" button.
  - Mobile Hamburger Menu with smooth slide-down animation.

### 3.2. Hero Section
- **Visuals**: Client photo (`assets/images/profile.jpg`) rendered in an elegant, modern circular/rounded-card frame with animated gradient border or glow effect.
- **Headline**: "MD RASEL HOSSEN"
- **Subtitle / Role Badge**: "Aspiring Entrepreneur & Business Operations Specialist"
- **Quick Bio**: "Honours student at Dhaka Govt Alia Madrasah, NSDA Level-3 Certified Computer Operator, and As-Sunnah Small Business Management certified professional. Passionate about driving business efficiency, disciplined accounts, and ethical operations."
- **Action Buttons**:
  1. Primary CTA: "View / Print CV" (smooth scrolls to CV section or opens interactive preview).
  2. Secondary CTA: "Contact Me" (smooth scrolls to contact section).
  3. Direct Phone Call: Quick click-to-call link (`tel:01765338338`).
- **Key Metrics Badges**:
  - GPA 5.00 (Golden) Dakhil
  - GPA 4.71 Alim
  - NSDA Level-3 Certified
  - Small Business Management

### 3.3. About Me Section
- **Narrative Storytelling**:
  - **Origins & Foundations**: Raised in Korpati, Nangalkot, Cumilla; instilled with values of honesty, relentless discipline, and academic dedication.
  - **Academic Milestones**: Top scores at Baytush Sharaf Adarsha Kamil Madrasah (PSC 4.56), progressing to Abeda Noor Fazil Madrasah (Dakhil GPA 5.00, Alim GPA 4.71), and currently studying Honours in Al-Hadith & Islamic Studies at the historic Dhaka Govt Alia Madrasah.
  - **Dual Competency Philosophy**: Combining moral grounding and Islamic values with modern vocational computing (NSDA Level-3) and practical enterprise administration (As-Sunnah SDI).

### 3.4. Core Competencies & Skills Grid
Structured into three distinct, visually rich categories:
1. **IT & Digital Productivity (NSDA Level-3 Standard)**:
   - Microsoft Office Specialist: Word (Advanced documentation, formatting, reports), Excel (Formulas, spreadsheets, data analysis), PowerPoint (Presentations).
   - Fast & Accurate Typing (English & Bangla Unicode/Bijoy).
   - Operating Systems, File Management, Internet Research & Cyber Hygiene.
   - Database entries, data backup, and basic hardware troubleshooting.
2. **Business Operations & Administration**:
   - Small Business Management (Certified by As-Sunnah Skill Development Institute).
   - Basic Accounting & Bookkeeping (Invoicing, cash flow tracking, ledger maintenance).
   - Office Administration & Document Archiving.
   - Customer Service, Client Relations & Business Ethics.
3. **Leadership & Interpersonal Strengths**:
   - Quranic Recitation & Pedagogy (Darul Qirat Majidiya Fultoli Trust certified teacher).
   - Effective Communication & Team Coordination.
   - Punctuality, High Integrity & Problem-Solving.

### 3.5. Education Timeline
Interactive vertical timeline featuring:
1. **Honours (Undergraduate) in Al-Hadith & Islamic Studies** (Ongoing) - Dhaka Govt Alia Madrasah.
2. **Alim (HSC Equivalent)** (2025) - Abeda Noor Fazil Madrasah - GPA 4.71 / 5.00.
3. **Dakhil (SSC Equivalent)** (2023) - Abeda Noor Fazil Madrasah - GPA 5.00 / 5.00 (Golden).
4. **JDC (Junior Dakhil Certificate)** (2020) - Abeda Noor Fazil Madrasah.
5. **PSC (Primary Samaponi Certificate)** (2018) - Baytush Sharaf Adarsha Kamil Madrasah - GPA 4.56 / 5.00.

### 3.6. Professional Certifications & Training
Showcasing official credentials with verification badges:
- **NSDA Computer Operation Level-3**: National Skills Development Authority, Prime Minister's Office, Bangladesh.
- **Small Business Management**: As-Sunnah Skill Development Institute.
- **Darul Qirat 6-Month Intensive Course**: Darul Qirat Majidiya Fultoli Trust (2025).
- **Instructor / Teaching Appointment**: Darul Qirat Majidiya Fultoli Trust (Ramadan 2026).

### 3.7. Career Vision & Entrepreneurial Ambition
- Highlight strategic objectives:
  - Phase 1: Immersion in corporate environment, mastering accounts, ERP/spreadsheet data flow, executive assistance, and logistics.
  - Phase 2: Building ethical, community-centric businesses in Bangladesh that deliver sustainable value and employ youth.

### 3.8. Interactive CV Preview & Printable Layout
- Clean, A4-proportioned resume container on the web page.
- Direct "Print / Save as PDF" button with `@media print` CSS that strips navigation, backgrounds, and footers for a 1-2 page corporate CV document.
- One-click copy for all CV blocks.

### 3.9. Contact & Connectivity Section
- **Direct Contact Cards**:
  - **Phone 1**: `01765338338` (with one-click "Copy" button + "Call Now" link)
  - **Phone 2**: `01606245147` (with one-click "Copy" button + "Call Now" link)
  - **Email**: `mdraselhossen200568@gmail.com` (with one-click "Copy" button + "Send Email" link)
  - **Permanent Address**: Village: Korpati, Post Office: Chodiya Bazar, Upazila: Nangalkot, District: Cumilla, Bangladesh.
  - **Current Residence**: Dhaka, Bangladesh.
- **Quick Message Simulation**: Clean form (Name, Email, Subject, Message) with client-side feedback and simulated transmission alert.
- **Social Connect**: Prominent LinkedIn, Facebook, and WhatsApp buttons.

---

## 4. Behavior-Driven Development (BDD) Scenarios

```gherkin
Feature: Dark / Light Theme Toggle
  As a website visitor
  I want to switch between dark and light appearance modes
  So that I can comfortably view MD Rasel Hossen's portfolio in any ambient lighting condition

  Scenario: Toggling theme from default to dark mode
    Given the user is on the portfolio home page
    When the user clicks the theme toggle button in the navigation header
    Then the root html element should toggle the "dark" class
    And the chosen theme preference should be stored in localStorage under "theme"
    And the toggle icon should transition smoothly from moon to sun

Feature: One-Click Contact Information Copy
  As a prospective employer or business partner
  I want to click a button to copy phone numbers or email address
  So that I can reach out immediately without manual typing errors

  Scenario: Copying primary phone number to clipboard
    Given the user is in the Contact section
    When the user clicks the "Copy" button next to "01765338338"
    Then the phone number "01765338338" should be copied to the system clipboard
    And a visual confirmation toast "Copied to clipboard!" should be displayed for 2 seconds
    And the copy icon should temporarily transform into a checkmark

  Scenario: Copying email address to clipboard
    Given the user is in the Contact section
    When the user clicks the "Copy" button next to "mdraselhossen200568@gmail.com"
    Then the email address "mdraselhossen200568@gmail.com" should be copied to the clipboard
    And a temporary success tooltip should appear

Feature: Resume / CV Print and Download
  As an HR manager or recruiter
  I want to print or save MD Rasel Hossen's CV as a clean PDF
  So that I can present it in hiring meetings or archive it offline

  Scenario: Triggering print layout from CV section
    Given the user is reviewing the CV Preview section
    When the user clicks the "Print CV / Save PDF" button
    Then window.print() should be invoked
    And the print stylesheet should conceal web navigation, theme toggles, and unnecessary web wrappers
    And the output document should render clean black-and-white typography optimized for standard A4 paper

Feature: Responsive Mobile Navigation
  As a mobile phone user
  I want an intuitive hamburger navigation menu
  So that I can jump to any section of the website effortlessly

  Scenario: Opening mobile drawer and selecting a section
    Given the viewport width is less than 768 pixels
    When the user taps the mobile menu hamburger icon
    Then the mobile navigation menu should open smoothly
    When the user taps on "Education"
    Then the menu should automatically close
    And the viewport should smoothly scroll to the Education section
```

---

## 5. Visual Design Language & Aesthetics

- **Primary Accent Palette**:
  - Light Mode: Deep Teal / Emerald (`#0f766e`, `#059669`) symbolizing growth, ethical leadership, and vitality, paired with Slate gray (`#0f172a`, `#334155`).
  - Dark Mode: Rich Obsidian Slate (`#0b0f19`, `#111827`) with bright Emerald accents (`#10b981`, `#34d399`) and clean high-contrast text (`#f8fafc`).
- **Typography**:
  - Headings: `Plus Jakarta Sans` or `Inter`, font-weight 700 / 800.
  - Body Text: `Inter`, font-weight 400 / 500, line-height 1.6 for exceptional readability.
- **Micro-Interactions**:
  - Soft hover elevations (`hover:-translate-y-1 hover:shadow-lg`).
  - Subtle glowing border on profile image.
  - Smooth 300ms color transitions across all interactive elements.

---

## 6. Verification & Quality Gates

1. **Information Accuracy**:
   - Full Name: `MD RASEL HOSSEN`
   - Phone Numbers: `01765338338`, `01606245147`
   - Email: `mdraselhossen200568@gmail.com`
   - Address: `Village: Korpati, Post Office: Chodiya Bazar, Upazila: Nangalkot, District: Cumilla`
   - Academic details (PSC 4.56, JDC, Dakhil 5.00, Alim 4.71, Honours Dhaka Govt Alia).
   - Certifications (NSDA Level-3, As-Sunnah Small Business, Darul Qirat 2025/2026).
2. **Performance & Reliability**:
   - Zero console errors.
   - Fully functional without any external build step (pure modern HTML5 + CDN Tailwind + Vanilla JS).
   - Image loading check for `assets/images/profile.jpg`.
