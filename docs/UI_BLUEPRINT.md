# ExamMate UI Blueprint v1.0

## Product Design Goal

ExamMate must feel like a premium AI product, not a college project.

Design inspiration:
- Apple: simplicity and spacing
- OpenAI: AI-first experience
- Linear: polish and motion
- Stripe: SaaS professionalism

## Visual Identity

Theme:
- Dark luxury
- AI glow
- Glassmorphism
- Gold/cyan accents
- Large typography
- Smooth motion

Primary colors:
- Background: #050816
- Surface: rgba(255,255,255,0.06)
- Border: rgba(255,255,255,0.10)
- Text: #ffffff
- Muted: rgba(255,255,255,0.60)
- Gold: #d4af37
- Cyan: #00f5ff

## Core Pages

### 1. Landing Page
Sections:
- Premium navbar
- Hero section
- Animated AI orb
- Live AI preview
- Trusted by students
- Features
- How it works
- Pricing
- FAQ
- Footer

Goal:
Make users click “Generate Study Pack”.

### 2. Auth Pages
Screens:
- Login
- Signup
- Forgot password

Goal:
Fast account creation and clean trust-building UI.

### 3. Dashboard
Sections:
- Sidebar
- Top bar
- Welcome card
- Recent study packs
- Progress cards
- Quick actions
- Upgrade card

Goal:
Make the user feel they have entered an AI learning command center.

### 4. AI Workspace
Flow:
- Select exam
- Select subject
- Select chapter/topic
- Generate preview
- Show 2 free questions
- Lock full content
- Unlock with payment

Goal:
Convert free users into paid users.

### 5. Payment Page
Sections:
- Pack summary
- Price
- Unlock benefits
- Razorpay payment
- Success screen

Goal:
Make payment feel safe and worth it.

### 6. Downloads Page
Sections:
- Generated PDFs
- Previous packs
- Download buttons
- Regenerate option

Goal:
Keep users returning.

## Component System

Reusable components:
- Navbar
- Sidebar
- Button
- GlowButton
- GlassCard
- StatCard
- FeatureCard
- PricingCard
- AIOrb
- PageShell
- SectionHeader
- ExamSelector
- LockedContentCard
- PreviewQuestionCard

## Motion System

Use Framer Motion for:
- Fade up sections
- Hero entrance
- Card hover
- Button hover
- AI generation animation
- Paywall reveal

Motion should feel smooth, not flashy.

## AI Workspace Design

The AI workspace should not look like a form.

It should feel like:
“What are we preparing for today?”

Inputs should be beautiful cards, not plain boxes.

Preview result:
- Show exactly 2 free questions
- Blur locked content
- Show ₹49 unlock CTA
- Explain value clearly

## Paywall Strategy

Free:
- 2 questions
- 1 short answer sample

Paid:
- 30–50 important questions
- Notes
- MCQs
- Mock test
- Revision sheet
- PDF download

## MVP User Flow

Homepage
↓
Generate Study Pack
↓
Login / Signup
↓
AI Workspace
↓
Generate 2 free questions
↓
Unlock for ₹49
↓
Generate full pack
↓
Download PDF

## Quality Standard

Every screen must pass this test:

Would we proudly show this to:
- a student?
- a teacher?
- a school owner?
- an investor?

If no, improve before moving forward.

