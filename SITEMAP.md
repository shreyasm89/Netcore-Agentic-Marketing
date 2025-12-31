# Netcore Agentic Marketing - Website Sitemap

## Site Structure

```
/
├── index.html                          # Home Page
├── agentic-marketing.html              # Agentic Marketing Pillar Page
├── pages/
│   ├── shopping-agent.html             # Shopping Agent Detail Page
│   ├── content-agent.html              # Content Agent Detail Page
│   ├── segment-agent.html              # Segment Agent Detail Page
│   ├── insights-agent.html             # Insights Agent Detail Page
│   └── request-demo.html               # Request Demo Page
├── css/
│   ├── global.css                      # Global styles and Material UI theme
│   └── components.css                  # Reusable component styles
├── js/
│   ├── navigation.js                   # Navigation and menu handler
│   ├── animations.js                   # Scroll animations and interactions
│   └── form.js                         # Form validation and submission
└── images/                             # Image assets
```

## Navigation Structure

### Primary Navigation
- Home
- Agentic Marketing
- AI Agents
  - Shopping Agent
  - Content Agent
  - Segment Agent
  - Insights Agent
- Request Demo (CTA Button)

## Page Hierarchy

### 1. Home (/)
**Purpose**: Primary landing page introducing Agentic Marketing concept and value proposition

**Key Sections**:
- Hero: "Agentic Marketing by Netcore" - defining statement
- Problem: Why traditional automation and AI copilots fall short
- Solution: How Netcore's agentic system works
- Agent Overview: Cards introducing all four agents
- Enterprise Use Cases: Industry-specific applications
- CTA: Request Demo

**SEO**: Primary keywords - Agentic Marketing, AI Marketing Automation, Autonomous Marketing

---

### 2. Agentic Marketing Pillar Page (/agentic-marketing.html)
**Purpose**: Comprehensive education on Agentic Marketing as a discipline

**Key Sections**:
- What is Agentic Marketing
- Comparison Matrix: Agentic Marketing vs Marketing Automation vs AI Copilots
- The Agentic Loop: Signals → Decisions → Actions → Learning
- Why It Matters: Scale, Speed, Revenue impact
- How Netcore Enables End-to-End Agentic Marketing
- Related Agents (navigation to agent pages)
- CTA: See It In Action

**SEO**: Long-form content, thought leadership, educational resource

---

### 3. AI Agents Hub (Dropdown Navigation)
**Purpose**: Access point to all four agent detail pages

#### 3.1 Shopping Agent (/pages/shopping-agent.html)
**Focus**: Commerce outcomes and revenue optimization

**Key Sections**:
- Problem Statement: Product discovery and conversion challenges at scale
- How Shopping Agent Works Autonomously
- Key Capabilities
- Enterprise Use Cases (Retail, Ecommerce, D2C)
- Business Outcomes
- CTA: Talk to Our Team

#### 3.2 Content Agent (/pages/content-agent.html)
**Focus**: Message creation and continuous optimization

**Key Sections**:
- Problem Statement: Static content and manual testing limits
- How Content Agent Works Autonomously
- Key Capabilities
- Enterprise Use Cases (Multi-brand, Multi-channel campaigns)
- Business Outcomes
- CTA: Talk to Our Team

#### 3.3 Segment Agent (/pages/segment-agent.html)
**Focus**: Dynamic audience discovery and targeting

**Key Sections**:
- Problem Statement: Static segments become stale and ineffective
- How Segment Agent Works Autonomously
- Key Capabilities
- Enterprise Use Cases (BFSI, Digital-first brands)
- Business Outcomes
- CTA: Talk to Our Team

#### 3.4 Insights Agent (/pages/insights-agent.html)
**Focus**: Decision intelligence and actionable analytics

**Key Sections**:
- Problem Statement: Data overload without actionable intelligence
- How Insights Agent Works Autonomously
- Key Capabilities
- Enterprise Use Cases (Growth teams, CMOs)
- Business Outcomes
- CTA: Talk to Our Team

---

### 4. Request Demo (/pages/request-demo.html)
**Purpose**: Qualified demo request specifically for Agentic Marketing

**Key Sections**:
- Value Proposition: What you'll see in the demo
- Demo Positioning: Revenue uplift, autonomy, faster execution
- Form: Qualification fields
- Who This Is For: Ideal customer profile guidance
- What Happens Next: Process transparency

**Form Fields**:
- Full Name
- Work Email
- Company Name
- Job Title
- Industry
- Company Size
- Primary Use Case (dropdown)
- Current Challenges (textarea)

---

## User Journeys

### Journey 1: Awareness → Education → Demo
Home → Agentic Marketing Pillar → Request Demo

### Journey 2: Solution-First → Agent Deep Dive → Demo
Home → Agent Page → Request Demo

### Journey 3: Direct Navigation → Specific Agent → Demo
Agent Page → Related Agents → Request Demo

---

## Technical Requirements

### Performance
- Lazy loading for images
- Deferred JavaScript execution
- Minimal render-blocking resources
- Optimized Material UI component loading

### Responsive Design
- Mobile-first approach
- Breakpoints: 320px, 768px, 1024px, 1440px
- Touch-optimized navigation
- Readable typography at all sizes

### Accessibility
- WCAG 2.1 AA compliance
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support

### SEO
- Unique meta titles and descriptions per page
- Structured data (Organization, Product, FAQ)
- Internal linking strategy
- Fast Core Web Vitals scores
