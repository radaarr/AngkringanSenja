# BRIEF — Angkringan Senja Beranda (scroll-craft)

**Self-authored, not interviewed.** No interactive interview was run. The user
asked for a scroll-craft landing page and explicitly handed over creative
execution. This brief is authored in the brand's own voice, grounded in
evidence already in the repo, not in invented user quotations.

Evidence used:
- `docs/design.md` — Design System v1.0 (brand "Angkringan Senja", tagline
  "Rasa Tradisi, Kemudahan Masa Kini", traditional-modern hybrid, warm earthy
  palette, Playfair Display + Plus Jakarta Sans, warm lanterns / wooden carts /
  evening motifs, Indonesian + IDR, Asia/Jakarta).
- `docs/PRD (1).md` — Landing page requirements (section 8.1) and MVP copy
  ("ANGKRINGAN TRADISIONAL", "Hangatnya Malam, Nikmatnya Kebersamaan.",
  CTA "Lihat Menu" / "Tentang Kami", featured menu, popular categories,
  "why visit us", location + hours, footer).
- `frontend/src/pages/HomePage.tsx` — existing real copy + structure to preserve.
- `frontend/src/index.css` — real brand tokens to theme scroll-craft.
- Real photography in `img/` and `backend/storage/app/public/products/`.

## Step 0 answers (authored under explicit creative delegation)

1. **Vibe in three to five words**, plus up to three references from any medium.
   - `warm`, `traditional`, `modern`, `honest`, `festive-night`.
   - References: printed Indonesian warung/angkringan menus; warm hanging
     lanterns at dusk; craft editorial food features (not specific sites).
   - Source: design.md §1–§2 (not user-provided; authored).
2. **The scroll journey, section by section, in their words.** (authored)
   Hero (recognition) -> chapter "Cerita" (the angkringan tradition, digital
   now) -> chapter "Menu" (featured dishes, real photos) -> chapter
   "Mengapa kami" (why visit, real hangat/autentik, QR, cepat) -> chapter
   "Cara memesan" (3 steps) -> close "Pesan sekarang". Sequence is a printed
   feature, hard cuts between chapters.
3. **The energy curve.** Calm warm open -> gentle rise through story ->
   intensity at the menu -> quiet trust -> simple steps -> calm resolution.
   Loud parts: menu + why-visit. Quiet parts: hero, intertitles, close.
4. **Stage-by-stage feeling + the ONE remembered moment.**
   - Hero: Recognition (your angkringan, now digital)
   - Intertitle: Longing (warm night, good company)
   - Cerita: Curiosity -> Trust (real hangat, real tradition)
   - **Menu: Appetite (PEAK)** — real dishes, big, you want one
   - Mengapa kami: Confidence
   - Cara memesan: Clarity (three simple steps)
   - Close: Resolve (one action, holds)
   - **Peak sentence a visitor would say:** "I scrolled and my mouth watered at
     the real Nasi Kucing / Sate, then it told me I could order it from my
     table in three taps." Peak lives in the **Menu** chapter.
5. **One thing this site does that no site they've seen does.** Signature move:
   **"Senja Lamp"** (see below). A warm hanging-lamp glow that travels down a
   persistent vertical trace rail as you scroll, lighting the current chapter
   and leaving a faint warm trace of passed chapters; it settles on the closing
   CTA. Thematic to warm lanterns + evening (design.md motifs).
6. **How far from premium-minimal.** **Editorial**, warm traditional-modern.
   NOT the banned cream-and-brass default: we use the brand's real named tokens
   (cream + espresso + terracotta per design.md) but with editorial structure,
   hard chapter cuts, asymmetry, real photography, not a single accent SaaS
   look. Not maximalist/brutalist.
7. **One unbroken world, or distinct scenes?** **Distinct scenes / chapters.**
   A chaptered editorial page; hard cuts; not a continuous worldflight.
8. **What assets do they already have?** Real product photography
   (`img/`, backend storage `products/`), a full brand kit in `docs/design.md`
   (colours, type, motifs, hard rules: no invented numbers, Indonesian, IDR,
   fallback imagery, alt text). **No video. No generated assets. No
   KIE_AI_API_KEY.** We build from own photos.

## Grammar

**Chaptered editorial** (uniqueness.md §2.2).

Why the other seven lost:
- **Filmic one-shot:** burden of proof; it's the documented trap skeleton;
  needs scrub video we don't have; can't skip. Loses.
- **Continuous world:** needs worldflight + layered video/alpha assets + seam
  law; no such assets; a warung landing isn't a journey through one place.
  Loses.
- **Live surface:** this is a restaurant landing, not a running app demo; no
  operable surface to pitch. Loses.
- **Typographic poster:** brand is food + traditional warmth with real
  photography; "traditional warmth + food-first" would be weakened. Loses.
- **Gallery / catalog:** strong for menu only; would swallow the brand-story
  chapters; can't blend grammars; we keep menu as one chapter inside editorial.
  Loses.
- **Split stage:** needs a two-sided argument; no before/after here. Loses.
- **Rhythmic cutlist:** energy/youth; warm traditional + editorial story;
  would flatten the peak. Loses.

### Bans honoured (chaptered editorial)
- no `drift` as continuous gradient (hard chapter cuts instead)
- no full-bleed scrub hero
- no pinned crossfade type acts
- no magnetic CTA
- no centred hero copy (title page, left-anchored)
- media sits in its own column with caption, never bleeds under type
- bans `spotlight`, `magnet`, `scrub` beyond one chapter; we use **no scrub**
  (no video) and **no spotlight/magnet**
- no chapter-number-only sequence cliché; folio + lamp + chapter title

## Signature move

**Senja Lamp.** One bespoke interaction, coded in the page (not a kit device,
engine untouched). A small fixed warm hanging-lamp glyph + thin rail on the
left margin. Its glow translates down the rail tracking scroll progress
(`transform`, not `top`), lights the current chapter title (warm accent on the
active folio chapter) and leaves a faint warm trace for passed chapters; on
the final close it settles on the "Pesan sekarang" action. Gated to
`(hover: hover) and (pointer: fine)` optional pointer response is NOT required;
**must work on touch**; **disabled / static under
`prefers-reduced-motion`** (rail + active state still shown, no travel).
Not a recoloured spotlight; it's a narrative rail + lamp.

## Feeling curve (before score table; per feel.md §1)

One line per act: emotion, then what on screen causes it. Real content only.

1. **Hero** — Recognition: your angkringan, still warm, now orderable; layered
   real Nasi Kucing photo + brand title page + honest CTA. (kinetic + parallax
   + reveal)
2. **Intertitle "Senja"** — Longing: full-stop intertitle, hard cut to warm
   night; "Hangatnya malam, nikmatnya kebersamaan." (reveal)
3. **Cerita** — Curiosity then Trust: real story + real features in asymmetric
   spread; honest "hangat & autentik", "pesan via QR", no invented stats.
   (flow + in + reveal + parallax in media column)
4. **Menu (PEAK)** — Appetite: real featured dishes, real photos, real prices,
   real names; quiet act before it; **most scroll room**; honest labels.
   (reveal + in; spreads) — PEAK
5. **Mengapa kami** — Confidence: real reasons, not fake metrics. (flow + in)
6. **Cara memesan** — Clarity: three real steps, plain. (flow + in + reveal)
7. **Close** — Resolve: one action, holds; lamp settles on it. (flow + in,
   last act holds)

Two adjacent acts never share a feeling. Peak has silence before it + most
scroll room. Ending resolves and holds; nothing fades to empty.

**Peak:** act 4 (Menu). **tell-someone sentence:** "It's the site where you
scroll and your mouth waters at the real Nasi Kucing and Sate, then it tells
you to order from your table in three taps."

## Authored silence

- The hard-cut intertitles (act 2) are intentional quiet beats.
- A short hold before the Menu peak is intentional silence, not dead scroll.
- The close holds static; not an empty fade.

## Score table (device per beat)

Devices used: **kinetic, reveal, parallax, flow + in** (+ signature **Senja
Lamp** in page JS). **≥4 device families.** No device family twice in a row.
**No scrub** (no video). **No pin** (chaptered editorial bans pinned type).
**No count** (no verified figures to count; real menu count shown statically
where truthful, no invented numbers).

| Beat | Device | Why |
|---|---|---|
| Hero | `flow` + `kinetic` (headline lines) + `parallax` (layered planes) + `reveal` (media) | Recognition; dimensional hero; readable |
| Intertitle | `reveal` (wipe) + `flow`+`in` | hard chapter cut / silence |
| Cerita | `flow` + `in` (stagger) + `reveal` + `parallax` (media col) | dense asymmetric spread; trust |
| **Menu (peak)** | `flow` + `in` + `reveal` | appetite; real photos; **most scroll room** |
| Mengapa kami | `flow` + `in` | confidence; not fake cards-as-structure; asymmetric |
| Cara mesesan | `flow` + `in` + `reveal` | clarity; three real steps |
| Close | `flow` + `in` (holds) | resolve; one action; Senja Lamp settles |

Pacing: total ~8–12 viewport-heights. Peak (Menu) largest. Administrative
parts compact. Not the 6/7-act ~13.6vh fingerprint band by shape (7 acts +
hard cuts, editorial). 

## World / palette (theme scroll-craft tokens; brand names these colours)

Light **cream + espresso + terracotta** (brand names them; design.md). But
structure avoids the generic cream-brass artisan look via editorial chapters +
real photography + hard cuts + asymmetry + one warm accent used as a region.

- `--sc-canvas`: `#FAF7F0` (cream-50)
- `--sc-surface`: `#FFFFFF`
- `--sc-ink`: `#29231F`
- `--sc-ink-soft`: `#6D6259`
- `--sc-accent`: `#C87545` (terracotta-500) — one accent; terracotta-600 hover
- `--sc-accent-ink`: `#FAF7F0`
- espresso chapters `#493323` (brand-900) for hard-cut dark intertitles
  (restate `color`, per taste.md)
- type: display Playfair Display, text Plus Jakarta Sans
- radius hold; shadows with offset+blur, tinted; grain; reduced-motion safe

**No em dash anywhere visible.** Period, comma, colon, parentheses. Real
Indonesian copy. Real numbers only. Real images + alt. `asia/Jakarta`/IDR
context preserved.

## Language / format notes

UI is **Indonesian**. Keep existing real labels. **No invented statistics.**
Preserve app behaviour: Navbar/Footer from CustomerLayout; featured products
from `publicApi.products({featured:true})`; links to `/menu`, `/menu/:slug`,
existing sections `#cara-pesan`. CTA label **one label per intent**: "Lihat
Menu" / "Pesan Sekarang" per existing; keep honest.

---

## Feel check (feel.md section 6) - honest report

**Automated harness (scroll-craft shoot.mjs), 3 modes (desktop, mobile 390x844, reduced-motion):**
- `no dead scroll detected` in all three.
- `contrast over media: all cues clear 4.5:1 at their worst frame`.
- `settled=true` everywhere; only page-level console noise: `favicon.ico` 404
  (pre-existing; no favicon shipped) and `GET /api/v1/auth/me` 401 for guests
  (pre-existing app auth probe). Not introduced by this build.
- `contact sheet skipped (needs a full ffmpeg build)`, ffmpeg not installed
  here; individual shots written. **Contact sheet NOT visually inspected.**
- `CUES THAT NEVER PEAK` on mobile for kinetic `Menu Unggulan`, fixed by
  `data-sc-cue="0 1 0 0"`; mobile now clean.
- **This model cannot view images.** Screenshots are produced
  (`lab/shots`, `lab/mobile`, `lab/reduced`) but NOT visually reviewed by me.
  Visual quality is NOT claimed verified beyond harness checks + contrast.

**Intended vs felt curve:** intended order in Feeling curve section. Felt order
cannot be measured cold here (no image viewing + no human cold scroll). By
construction: no two adjacent acts share a feeling; peak (Menu) has silence
before + most scroll room; close resolves + holds. **Not independently diffed
on a live cold scroll.** Please open http://localhost:5173 to cold-scroll and
confirm, esp. hero readability with layered planes + Senja Lamp + peak +
ending, on a real phone (headless cannot reproduce iOS video/autoplay/touch;
no video used, but touch scroll + lamp on touch should be checked on device).

**What changed after harness:** kinetic menu cue `0.15 0.85` to `0 1 0 0`.
**Green run does NOT cover:** real iPhone/Android, Low Power Mode, real
keyboard/tab order in a real browser session, real human emotion, visual
inspection (model can't view images), ffmpeg contact sheet.

## Local URL

http://localhost:5173 (Vite) with backend http://127.0.0.1:8000.
Screenshots under `D:\Dummy Project\Angkringan\scrollcraft\builds\angkringan\lab\`.
