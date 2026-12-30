# L Matbakh — website concept

A private, static one-page sales concept for **L Matbakh** (Armenia Street, Mar Mikhael, Beirut), prepared by **GMO Web Resto** for review. It is not an official L Matbakh website, and nothing has been published, deployed, or sent.

## Open and review

- Entry point: `index.html` — plain HTML, CSS and JavaScript. No build step, no packages, no backend, no API keys, no analytics, no forms.
- All assets are local under `assets/` (fonts, illustration SVGs, favicon).
- At phone width the page is designed for a 390 × 844 viewport; it also scales up to desktop.

## What the concept contains

1. **Hero** — bilingual wordmark (L Matbakh / المطبخ), the tagline “Prepare for the unforeseen.” from the venue’s Instagram bio, a concise factual lede, a primary call CTA (`tel:+96170600609`), an Instagram link and the illustrative chef’s table artwork.
2. **Highlights** — six dishes shown without prices. The section is deliberately called “Highlights”, not a full menu, and says that menu and availability rotate. A dark card covers the six-seat chef’s table with call/WhatsApp actions.
3. **The kitchen** — a short, sourced About section: opened on Armenia Street in April 2025, co-chefs Christine Saad and Elie Harb, live finishing in front of guests, French technique, a rotating menu and a sourced quote from L’Orient Today (July 2025). A typographic “المطبخ / the kitchen” poster carries the visual language.
4. **Visit** — address, hours as currently listed on Instagram, phone, WhatsApp, Instagram and a Google Maps search link. There is no booking form.
5. **Footer** — contact links and the discreet concept note: “Website concept prepared by GMO Web Resto · for review.”
6. **English / Arabic toggle** — flips copy, `lang`, `dir`, document title, meta description, alt text and ARIA labels; remembers the choice in `localStorage`. Arabic copy is a first draft and is marked for review in the footer.

Modest real interactions only: anchor navigation, the language toggle, and a reduced-motion-aware scroll reveal. A rotating CSS stamp and marquee pause under `prefers-reduced-motion`.

## Sources checked during this build

### First-party (the venue’s own public profile and posts)

- **Instagram profile — https://www.instagram.com/lmatbakh.lb/**  
  Profile text fetched during the build: “L Matbakh”, bio “Prepare for the unforeseen”, hours “Tue to Fri | 7 pm - 12 am” and “Sat - Sun | 12pm - 4pm | 7pm -12am”, plus the “New Menu” highlight. Used for the name, tagline, menu-rotation cue and the hours display (labelled “as listed on Instagram”).
- **Instagram post — https://www.instagram.com/p/Dguh50fkb8c/** (dated 9 December 2026)  
  “Warak enab, the L Matbakh way. Tender vine leaves, creamy yogurt and a little pop of pomegranate in every bite.” Used for the Warak enab highlight.
- **Instagram post — https://www.instagram.com/p/Df9trpkEc7J/** (dated 20 November 2026)  
  “Familiar in flavor. Unexpected in form. Our take on a Lebanese classic: Falafel Schnitzel.” Used for the Falafel schnitzel highlight; the Highlights heading riffs on the first two sentences.

### Press

- **L’Orient Today — “L Matbakh brings cuisine back to heart of Mar Mikhael”, 28 July 2025**  
  https://today.lorientlejour.com/cooking-food-lebanon/1471255/l-matbakh-brings-cuisine-back-to-heart-of-mar-mikhael.html  
  Used for: opened April 2025 on Armenia Street in Mar Mikhael; run by Christine Saad and Elie Harb; most dishes prepared live in front of guests; the “deconstruct then reconstruct Lebanese cuisine while respecting the flavour” quote; French technique; hummus served with a siphon, lighter and more textured; fattoush served in bite-sized portions; chicken liver brûlée; “coffee caviar”; seasonal menu changes; the six-seat chef’s table and tasting-menu format.

### Booking/contact corroboration (third-party listings)

- **Plate widget — https://www.plate-app.com/widget/lmatbakh**  
  Lists LMATBAKH, Mar Mikhael, Beirut; phone +961 70 600 609; a WhatsApp link (`wa.me/96170600609`); and a profile description that was not used. Used only to corroborate the phone number and WhatsApp destination.
- **Google Business Profile panel** (surfaced by searching “LMATBAKH Armenia St Mar Mikhael Beirut”)  
  Shows phone 70 600 609, a WhatsApp link, and the area “Armenia, Beirut”. Ratings, review counts, price bands and “open now” hours were deliberately **not** used in public copy. The supplied Google Maps **search** link is kept instead of the panel’s place link because the exact pin was not independently confirmed.

### Conflicts and omissions

- Hours are inconsistent across third-party listings. Plate shows Tue–Fri 7–10:30 pm and Sat–Sun 12–10:30 pm (Monday closed); a Dinesty search snippet shows hours ending at 1 am. The site uses the current **Instagram bio** listing and labels it as such. Monday is not listed on Instagram and is therefore not printed on the site.
- **Arayes kafta** appears in the prospect menu notes but could not be corroborated from the venue’s profile or press coverage, so it is omitted.
- The prospect lead note “Highest-rated kitchen…” and “booking runs through Instagram” are not used as public claims. The page offers the verified phone/WhatsApp links and links to Instagram.
- The 12-course tasting menu and $70 price from July 2025 are not used because menu formats and prices rotate. No prices appear anywhere.
- No awards, review scores, delivery claims, price ranges or “no website” claims are made.
- **Imagery:** no logo or venue photography was supplied, and none was copied from Instagram or another site. All artwork is original vector illustration (`assets/hero-table.svg`, `assets/neighbourhood.svg`, `assets/favicon.svg`), labelled illustrative in the hero, alt text and footer. Replace it with owner-approved photography and a real logo before launch.
- **Fonts:** Fraunces, IBM Plex Sans Arabic and Aref Ruqaa are bundled locally under the SIL Open Font License 1.1; licence texts are in `assets/fonts/`.

## Confirm with the restaurant before launch

1. **Address and map pin** — exact building/street number, full address and verified Google Business Profile or map pin. The current link is a search, not a confirmed pin.
2. **Hours** — current opening days and times, including Monday and holiday/service-period variations; confirm which source is canonical.
3. **Phone, WhatsApp and booking channel** — that 70 600 609 is the right reservations number, that the WhatsApp link is monitored, and whether Instagram DMs, phone, WhatsApp or a booking platform is the preferred reservation route.
4. **Menu** — current dish names/spellings and availability for all six highlights (especially Coffee caviar, Chicken liver brûlée, the siphoned hummus and the bite-sized fattoush); confirm the omitted Arayes kafta or supply the current menu. No prices were verified, so none are shown.
5. **Story and press details** — spelling of Christine Saad and Elie Harb, April 2025 opening date, six-seat chef’s-table format, tasting-menu format and the quote wording/attribution from the July 2025 L’Orient Today article.
6. **Instagram ownership** — confirm that `@lmatbakh.lb` is the official account and that the linked posts are the venue’s own.
7. **Image and brand rights** — supply an approved logo, brand colours/type and photographs with permission; confirm whether any Instagram imagery may be reused. Until then the vector illustrations stay labelled as illustrative.
8. **Arabic copy** — review every Arabic string (especially dish names, hours, CTAs, the quote attribution and both the footer and outreach note) with a native Lebanese Arabic reviewer/the owner. It is a first draft for review, not owner-approved copy.
9. **Approval and footer credit** — owner approval of the concept and any final claims; the “Website concept prepared by GMO Web Resto · for review” footer note should stay until sign-off.

## Screenshot capture status

No screenshots were captured. This is a standalone local demo with no deployed preview link, and the available browser/screenshot tools cannot open local project files; the brief also says not to deploy, so nothing was published.

If capturing manually in a browser at **390 × 844** (English default, device-pixel-ratio 2 or 3):

1. **Hero and main CTA** — scroll to the very top (`scrollY = 0`). Capture the header through the illustration: wordmark `L Matbakh / المطبخ`, tagline, lede, the tomato “Call to reserve · 70 600 609” button, Instagram link, the rotating stamp and the table illustration. The hero is sized to fit one 390 × 844 screen below the sticky header.
2. **Highlights and contact/location** — because the Highlights section is taller than one phone viewport, capture two frames: first at `#highlights` showing the “01 Highlights” heading, intro and first dishes (with the chef’s-table card if using a full-page capture); then at `#visit` showing the “03 Visit” heading, address, Instagram-listed hours, phone/WhatsApp links and the sketch map card. If a single second image is required, take a full-page screenshot at 390 px width and crop from the start of `#highlights` to the end of `#visit`.

## Handoff copy

**Concept description (proposal):** A mobile-first website concept for L Matbakh that turns the kitchen’s “Prepare for the unforeseen” spirit into an editorial, bilingual one-pager: a bold hero, illustrated chef’s table artwork, rotating highlights sourced from the venue’s own posts and press, and a clear visit/contact section. It is a private concept for discussion, not a live site.

**Outreach note (English):**

> Hello L Matbakh team,
>
> I’m sure you’re busy in service, so I’ll keep this short. I’m with GMO Web Resto, and I’ve put together a private concept for a L Matbakh website — not a live site and not an official project, just a design idea for you to look at. It takes the “Prepare for the unforeseen” line from your Instagram, the live chef’s table and your reworked Lebanese plates, and turns them into a mobile-first one-pager in English and Arabic. Nothing is published, and no photos or logo of yours were used. If you’re open to it, I’d love five minutes to show you what it could look like — and if it’s not for you, no follow-up needed.
>
> Best,  
> [Name] — GMO Web Resto

**Outreach note (Lebanese Arabic — first draft for native review):**

> مرحبا فريق L Matbakh،
>
> أكيد مشغولين، فخلّيني اختصر. أنا من GMO Web Resto، وهاد موقع تجريبي خاص لمطبخ L Matbakh — مش موقع منشور ولا مشروع رسمي، بس فكرة تصميم حبّينا نعرضها عليكم. الفكرة مبنية على جملة «حضّر حالك للمفاجآت» من الإنستغرام، وعلى طاولة الشيف والأطباق اللبنانية اللي بتتقدّم بطريقة جديدة، بشكل صفحة وحدة ع الموبايل بالعربي والإنكليزي. ولا شي منشور، وما استعملنا ولا صورة أو لوغو من عندكم. إذا حبيتوا، بيسعدنا نعرض عليكم التصميم بخمس دقايق — وإذا ما كان مناسب، ما في داعي لأي متابعة.
>
> كل الاحترام،  
> [الاسم] — GMO Web Resto
