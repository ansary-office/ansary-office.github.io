---
version: alpha
name: Ansary Office
description: مكتب الأنصاري للخدمات الرقمية. Dark neon identity for digital, print, design, media and AI services, disciplined enough for a professional website, posters, reels and print.
colors:
  background: "#0D1219"
  background-deep: "#080C12"
  surface: "#141B26"
  surface-raised: "#1B2433"
  border: "#2A3648"
  text: "#FFFFFF"
  text-muted: "#C7D2E0"
  text-faint: "#8FA0B5"
  primary: "#2563EB"
  on-primary: "#FFFFFF"
  accent-cyan: "#22D3EE"
  accent-green: "#4ADE80"
  accent-amber: "#F5B301"
  accent-orange: "#F97316"
  accent-pink: "#EC4899"
  accent-violet: "#A78BFA"
  success: "#4ADE80"
  warning: "#F5B301"
  danger: "#FB7185"
  light-background: "#F6F8FB"
  light-surface: "#FFFFFF"
  light-text: "#10151C"
  light-muted: "#526173"
typography:
  display:
    fontFamily: "Hail Elastic Light-1"
    fontSize: "56px"
    fontWeight: 400
    lineHeight: 1.25
  heading:
    fontFamily: "Parastoo"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.35
  heading-small:
    fontFamily: "Parastoo"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Lateef"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.8
  body-ui:
    fontFamily: "Parastoo"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.6
  small:
    fontFamily: "Parastoo"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.6
  poster-display:
    fontFamily: "Lifta swash fixed"
    fontSize: "72px"
    fontWeight: 400
    lineHeight: 1.3
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "80px"
  section-mobile: "56px"
rounded:
  sm: "10px"
  md: "16px"
  lg: "24px"
  pill: "999px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    padding: "13px 26px"
  button-accent:
    backgroundColor: "{colors.accent-amber}"
    textColor: "{colors.background}"
    rounded: "{rounded.pill}"
    padding: "13px 26px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "13px 16px"
---

# Ansary Office — مكتب الأنصاري

## Overview

Ansary Office is an Egyptian digital services office: digital services, printing, design, media and AI. The Arabic name is **مكتب الأنصاري** and the English name is **ANSARY OFFICE**. The tagline from the logo is **خدمات رقمية • طباعة • تصميم • ذكاء اصطناعي** and **Digital • Print • Design • Media • AI**.

The identity comes from the supplied circular neon logo on a near-black navy background: a cursor mark in the centre, circuit traces, service icons around the ring, and a full-spectrum gradient running cyan, blue, violet, pink, orange and amber. The professional rule is discipline: the dark background and white text do the work, the gradient is the signature, and only one accent colour leads each section. A page must never use every neon colour at full strength at the same time.

Audiences, in order: students and teachers, small businesses and page owners, content creators, and anyone who needs government, electronic or payment services done correctly. The feeling is capable, fast and modern, never chaotic and never a generic agency template.

Logo asset: `assets/ansary-office-logo.jpg`. Font assets: `assets/fonts/`. Website: https://ansary-office.github.io/

## Colors

- `background` #0D1219 is the default page and poster background, taken from the logo background. `background-deep` #080C12 is for the hero base and footer.
- `surface` #141B26 and `surface-raised` #1B2433 are cards and panels. Separate them with `border` #2A3648 and spacing, not heavy shadows.
- `text` white and `text-muted` #C7D2E0 carry all reading. Muted text on the background has contrast above 12:1, so it is safe for body copy.
- `primary` #2563EB is the main action colour. White text on it passes contrast for buttons.
- The signature gradient runs in this order only: #22D3EE, #2563EB, #A78BFA, #EC4899, #F97316, #F5B301. Use it for the logo, one hero headline word or underline, icon strokes, thin borders and progress or highlight lines. Never set a paragraph in gradient text and never fill a whole section with the full gradient.
- Accent roles: cyan for digital and AI, green for success and WhatsApp style confirmation, amber for offers and the single most important highlight, orange for print and urgency, pink for media and reels, violet for design and creativity. One accent leads a section; the others stay out or appear only inside the logo.
- Amber and cyan buttons take dark text #0D1219, never white text, because white on amber or cyan fails contrast.
- Light surfaces are allowed for print documents, invoices, forms and dense reading pages: `light-background` #F6F8FB, `light-text` #10151C, with navy headings and one accent. The dark identity remains the brand default for web, social and posters.
- Print work must be checked in CMYK thinking: neon colours will dull on paper, so increase contrast, enlarge type and never rely on glow effects for legibility.

## Typography

The four supplied fonts have fixed roles. Do not swap them casually.

- **Parastoo Bold** is the workhorse: headings, buttons, navigation, prices, numbers, labels and short UI text. It is the only supplied font that handles Arabic, Latin and digits with real weight.
- **Lateef Regular** is for longer Arabic reading text only, set larger than usual (20px on web, line height 1.8) because its letterforms are fine and small on the body. Never use it for buttons, prices or small labels.
- **Hail Elastic Light** is a display font for one large hero or poster headline. Its stretched letterforms are the point; do not use it for paragraphs, menus or anything under 32px.
- **Lifta Swash Fixed** is a poster display font for a short Arabic headline of a few words. It has no digits, so numbers, prices, phone numbers and dates must be set in Parastoo Bold beside it.
- A single design uses at most two of these fonts: normally Parastoo Bold plus Lateef, or one display font plus Parastoo Bold. Using all four in one poster is a defect.
- Body text sizes stay within three steps per page. No text under 13px in the opening screen. Arabic line height is generous, never below 1.6 for reading text.
- Latin words inside Arabic text (Qureo, SPX, Python, WhatsApp) stay in Parastoo, keep their correct spelling and direction, and never break across lines.
- Phone numbers and prices use Western digits in Parastoo Bold, grouped for reading, and are never invented. The number published on the office website is 01113487199; confirm with Mohamed before printing it on new material.

## Layout

- Arabic first, right to left by default. English appears as the secondary brand line, service names and technical terms.
- Mobile first. Content width on desktop is at most 1200px with 24px side padding; on mobile, 16px side padding and one column.
- Section spacing is 80px on desktop and 56px on mobile. Cards use 24px padding and 16px to 24px gaps.
- Every page opens with one clear promise, one primary action and the logo or office name visible without scrolling. One primary action per section.
- Services are grouped by audience, never listed as one long equal-weight list: students and teachers, business and pages, creators, government and payments. Feature at most six services large; the rest sit under one line pointing to the full list or to WhatsApp.
- Posters and banners read at distance: office name first, one offer or promise second, at most six to eight large services third, contact details large in the footer. The full logo ring is a hero element, not a watermark behind text.
- Touch targets are at least 48px. Sticky mobile actions (call, WhatsApp, open bot) are allowed when they do not cover content.

## Elevation & Depth

- Depth comes from surface steps, one-pixel borders and a restrained neon glow on the single focal element of a section.
- Glow is a soft outer light in the section accent colour at low opacity. It never sits behind body text and never replaces contrast.
- Glass effects are allowed only on the dark background, for the header or one hero panel, with a solid fallback so text stays readable.
- No metallic text, no faint logo watermark behind words, no drop shadows on Arabic body text.

## Shapes

- Corners are rounded: 10px small controls, 16px inputs and small cards, 24px large cards and panels, pill shape for buttons and tags.
- Icons are thin line icons with rounded ends, matching the logo ring icons: printer, camera, palette, chip, keyboard, microphone, film, cloud, gears. One icon style per design, stroke weight consistent, coloured in the section accent or white.
- The cursor mark from the logo centre may be used alone as a small brand mark, favicon or bullet when the full ring is too detailed. Do not redraw or distort the logo, stretch it, recolour it or place it on a busy photo.
- The full logo needs clear space around it equal to the height of its centre circle, and a minimum size where the ring text is still readable; below that, use the office name in Parastoo Bold instead.

## Motion & Micro-interaction

- Motion is quick and purposeful: 150 to 300ms ease-out for hover, press and reveal states. The gradient may move slowly on one hero element only.
- Buttons lift or brighten slightly on hover and compress on press. Cards highlight their border in the section accent.
- Respect reduced-motion settings: no looping glow, parallax or auto-playing movement when the user prefers reduced motion.
- Reels and video use the same identity: dark background, one accent, Parastoo Bold captions with a solid dark backing, logo or office name in the first and last second, contact action at the end.

## Voice & Content Strategy

- Tone: direct Egyptian Arabic, confident and helpful, speaking to the customer as a person with a task to finish. Short sentences. No exaggerated promises.
- Every service states what the customer sends, what the office does, and the next step. Prices, deadlines and guarantees appear only when Mohamed has confirmed them.
- Student work is described as assistance, preparation, formatting and guidance. Exam or platform results are a goal the office works toward with the student, never a guaranteed outcome.
- Buttons say the action: «افتح البوت», «كلمنا واتساب», «ابعت ملفك», «اطلب الخدمة». Avoid vague buttons such as «اضغط هنا».
- Headlines name the service and audience plainly, for example «طباعة وتجهيز ملفات للطلبة والمدرسين», before any clever wording.

## Components

- Header: dark, logo or office name on the right in RTL, few navigation links, one primary action. Sticky only if it stays slim on mobile.
- Hero: dark-deep background, one display headline, one supporting sentence, one primary button and one ghost button, logo or one strong visual, gradient used once.
- Service card: line icon in the section accent, Parastoo Bold title, one or two lines of Lateef or Parastoo text, one clear action link. Cards in a group share size and structure.
- Price or package card: name, what is included, price only when confirmed, one action. The recommended package is marked with amber, not with a bigger rainbow.
- Form and order intake: labelled fields, examples inside helper text, clear error messages in Arabic, and a confirmation step before anything is sent.
- FAQ: short questions in Parastoo Bold, answers in readable body text, one open answer at a time on mobile.
- Footer: office name, tagline, service groups, contact actions and working details only when confirmed. No invented address, hours or social links.
- Poster: dark background, logo or office name large, one headline in a display font, at most six to eight services in Parastoo Bold, amber or cyan contact band with dark text, QR code only when Mohamed provides the destination.

## Do's and Don'ts

- Do keep the dark background, white text, one accent per section and the gradient as a signature line or headline touch.
- Do use Parastoo Bold for anything the customer must read quickly or tap, and Lateef only for comfortable long reading.
- Do group services by audience and feature few services large instead of listing everything at equal weight.
- Do check every design at phone size and desktop size, in RTL, with long Arabic words and real service names, before delivery.
- Do confirm prices, phone number, address, deadlines and offers with Mohamed before publishing them.
- Don't use all neon colours at once, rainbow backgrounds, gradient paragraphs or glow behind body text.
- Don't use Hail Elastic or Lifta Swash for body text, menus, prices or numbers.
- Don't place the logo as a faint watermark, stretch it, crop the ring, or set text over its icons.
- Don't invent contact details, discounts, guarantees, exam results or government approvals.
- Don't copy another office's layout, wording or identity; references are for structure and quality level only.
