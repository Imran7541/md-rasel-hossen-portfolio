# Architecture & Technical Design Specification

## System: MD Rasel Hossen Professional Portfolio & Digital CV
- **Version**: 1.0.0
- **Status**: Active / Production Blueprint
- **Architecture Paradigm**: Client-Side Single-Page Application (SPA) with Zero-Build Static Deployment
- **Target Platform**: Modern Web Browsers (Chrome, Firefox, Safari, Edge, Mobile Safari, Android Chrome)

---

## 1. High-Level Architectural Overview

The portfolio is architected as an ultra-fast, zero-build, responsive web application. It requires zero server-side compilation, making it trivially hostable on GitHub Pages, Cloudflare Pages, Vercel, Netlify, or any static HTTP server.

```mermaid
graph TD
    subgraph Browser Client
        HTML[index.html - Semantic HTML5]
        CSS[Tailwind CSS v3 Play CDN + Custom Print / Animation Styles]
        JS[app.js or Embedded ES6 Module - Theme, Clipboard, Print, Navigation]
        IMG[assets/images/profile.jpg]
    end

    subgraph User Experience Modules
        NAV[Sticky Navbar with Dark/Light Toggle]
        HERO[Hero Showcase with Visual Badges]
        ABOUT[Narrative Storyline]
        SKILLS[Interactive Skill Matrix]
        TIMELINE[Chronological Academic & Cert Journey]
        CV[A4 Printable & Copyable CV Engine]
        CONTACT[Interactive Contact Hub + Fast Clipboard API]
    end

    HTML --> NAV
    HTML --> HERO
    HTML --> ABOUT
    HTML --> SKILLS
    HTML --> TIMELINE
    HTML --> CV
    HTML --> CONTACT
    CSS --> HTML
    JS --> HTML
    IMG --> HERO
    IMG --> CV
```

---

## 2. Component Architecture & DOM Tree

```mermaid
classDiagram
    class IndexHTML {
        +NavbarComponent
        +HeroComponent
        +AboutComponent
        +SkillsComponent
        +EducationComponent
        +CertificationComponent
        +CareerVisionComponent
        +CVPreviewComponent
        +ContactComponent
        +FooterComponent
    }
    class AppController {
        +initTheme()
        +toggleTheme()
        +copyToClipboard(text, element)
        +printCV()
        +setupMobileMenu()
        +smoothScroll()
    }
    IndexHTML --> AppController : Interactivity & State
```

---

## 3. Technology Stack & Pinned External Assets

| Asset / Library | Source / CDN URL | Purpose | Version / Hash |
| :--- | :--- | :--- | :--- |
| **Markup** | HTML5 Semantic standard | Accessible DOM structure | Native |
| **Tailwind CSS** | `https://cdn.tailwindcss.com` | Utility-first responsive styling | Latest v3.4+ CDN |
| **Typography** | `https://fonts.googleapis.com` (Inter, Plus Jakarta Sans) | Modern high-legibility fonts | Google Fonts |
| **Icons** | FontAwesome 6.5.1 via `cdnjs.cloudflare.com` or Lucide Web | Vector icons for UI & contacts | 6.5.1 |
| **Local Assets** | `assets/images/profile.jpg` | High-res client portrait | Local |

---

## 4. Theme & State Management

The application maintains minimal, robust client-side state without external state containers:

```mermaid
stateDiagram-v2
    [*] --> CheckStorage: Page Load
    CheckStorage --> LoadSavedTheme: localStorage.getItem('theme') exists
    CheckStorage --> DetectSystemPreference: No saved preference
    DetectSystemPreference --> DarkMode: prefers-color-scheme is dark
    DetectSystemPreference --> LightMode: prefers-color-scheme is light
    LoadSavedTheme --> DarkMode: value == 'dark'
    LoadSavedTheme --> LightMode: value == 'light'
    DarkMode --> LightMode: User toggles theme
    LightMode --> DarkMode: User toggles theme
    DarkMode --> UpdateStorage: Save 'dark'
    LightMode --> UpdateStorage: Save 'light'
```

---

## 5. Print & PDF Export Architecture (`@media print`)

To support instant CV generation for job applications and meetings, the system implements a specialized print stylesheet within `index.html`:
- Hides navbar, theme switch, hero callouts, contact forms, interactive buttons, and web footer.
- Expands the `#cv-preview` container to 100% width with clean A4 margins (`margin: 1.5cm`).
- Forces high-contrast black/dark gray text on a crisp white background.
- Eliminates page breaks inside certification and education items (`page-break-inside: avoid`).

---

## 6. Directory Layout

```text
rasel-vai/
├── index.html                # Single-page web app with complete semantic markup & Tailwind styling
├── assets/
│   └── images/
│       └── profile.jpg       # Profile photo of MD Rasel Hossen
├── specs/
│   └── portfolio-spec.md     # SDD functional spec, client profile & BDD scenarios
├── docs/
│   └── ARCHITECTURE.md       # Technical architecture, Mermaid diagrams, component contracts
└── notes/
    ├── PROJECT_STATE.md      # Real-time task progress tracker
    └── AGENT_HANDOVER.md     # Fast context resume directive
```

---

## 7. Performance & Quality Benchmarks

- **Zero Build Time**: Instant development and preview via standard HTTP server or file protocol.
- **Accessibility**: Semantic headings (`h1` through `h4`), proper ARIA labels on theme toggle and copy buttons, full keyboard navigation support.
- **Mobile First**: Fluid responsiveness across screen widths 320px to 4K ultra-wide monitors.
- **Zero Hallucination / Fact Integrity**: All educational GPA metrics, institutions, NSDA certifications, and contact phone numbers match exact client specifications.
