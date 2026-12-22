# layout.md - Swiss International (Swiss International)

> Clarity through strict asymmetric grids; hierarchy built from typographic scale and position, never decoration.

## 1. Visual Balance & Composition Rules
- **One Big Move per page** (at most one subtle echo motif in another section).
- **Scale Contrast:** Minimum 1:8 ratio between display headline and body size where appropriate for this family.
- **Grid Anchor:** Even when a big move crosses a frame, page margins, text left edges, and baselines stay anchored to the grid.
- **Section Rhythm:** Alternate loud/quiet - never let every section shout.
- **Experience Guardrails:** Navigation and primary CTA stay clear and conventional; body text >= 16px (14–15px allowed in dense Instrument UI); WCAG AA contrast mandatory; every big move must define its 375px mobile plan.

## 2. Structural DNA
- **Grid & Margin:** 12-column asymmetric (5/7 or 4/8 splits), max-width 1280px, 8px base unit, 64px desktop / 20px mobile margin, 24px gutter, 0–4px radius.
- **Hero Archetype:** Large left-aligned grotesque headline anchored top-left with active negative space on the right.
- **Typography:** Single grotesque family (e.g. Schibsted Grotesk / Hanken Grotesk), 1.333 modular scale, 96–160px desktop display (0.95 line-height, -0.03em tracking), flush-left, zero italics or accent-colored words in headlines.
- **Color Proportion:** 85% crisp white/off-white canvas, 12% deep black ink, 3% single signal color reserved for the single most important action per screen.
- **Vertical Rhythm:** Uniform 128px vertical section rhythm on desktop.
- **Signature Move:** Oversized key numeral or display word locked directly to a grid line.

## 3. Allowed Big Moves (Choose ONE per page from the brief)
1. Typography as visual hero (oversized display locked to grid)
2. Oversized key numeral as primary focal anchor
3. Split full-bleed color field with typography crossing the seam
4. Exposed structural grid lines
5. Extreme negative space framing one concise statement

## 4. Forbidden in Swiss International
- Centered marketing hero copy
- Rounded SaaS cards with soft drop shadows
- Decorative gradients or italic accent words

## 5. Motion & Interaction Character
- **Character:** Precise, brisk
- **Base Duration:** 160–240ms
- **Easing:** cubic-bezier(0.65, 0, 0.35, 1)
- **Signature Moment:** Hero headline lines reveal cleanly via clip-path mask.
- **Forbidden Motion:** Bounce springs or exaggerated parallax.
- **Universal Interaction Rules:** Respond to user input in <100ms (press scale 0.97–0.98); animate only `transform`, `opacity`, and `clip-path`; ONE choreographed hero entrance per page (no scroll fade-in on every below-the-fold section); respect `prefers-reduced-motion`.

## 6. Fit Guidance
- **Best for:** B2B SaaS, Financial ledgers, Architecture & industrial tech, Enterprise tools
- **Avoid for:** Residential real estate & home buyers, Playful consumer snacks/toys, Warm holistic wellness, Casual community apps


---

# Theme Token Specification - Eggshell Studio (Rule Pack v2.1)
> Category: AI Audio, Research & Bauhaus Minimal · Mode: light · Density: airy · Slop List v2026.12

## 1. Color Palette
- **Canvas (`--bg`):** `#FDFCFC`
- **Surface (`--surface`):** `#FDFCFC`
- **Surface Hover / Secondary (`--secondary`):** `#F5F3F1`
- **Border (`--border`):** `#F0ECE7`
- **Primary Text (`--text`):** `#000000`
- **Muted Text (`--muted`):** `#777169`
- **Brand Accent (`--accent`):** `#0447FF` (Foreground: `#FFFFFF`)
- **Positive Status:** Background `#F5F3F1` / Text `#000000`

## 2. Typography Scale
| Role | Font Family | Tracking | Weight |
| --- | --- | --- | --- |
| Display / H1 | Schibsted Grotesk | -0.02em | 300 |
| Body Copy | DM Sans | 0em | 400 (16–18px, `text-wrap: pretty`) |
| Metrics / Code | Geist Mono | -0.01em | 500 (lining + tabular-nums) |

## 3. Geometry, Imagery & Allowed Patterns
- **Card Radius:** `20px` · **Button Radius:** `11px` · **Input Radius:** `10px`
- **Image Tokens:** `--image-radius: 20px` · `--image-ratio: 16 / 10` · `--image-treatment: natural`
- **Primary Imagery Type:** HTML Device Mockup or architectural SVG diagram / live ledger UI
- **Surface Rule:** Near-invisible 3-layer whisper shadow on elevated white cards: 0 0 1px rgba(0,0,0,0.4), 0 1px 1px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.04). Flat #F5F3F1 taupe cards use zero shadow.
- **Allowed Slop Patterns (`allowedPatterns`):** None (strict 0-slop enforcement)

## DECORATION KIT (HERO + CLOSING CTA)
- Decoration is on by default. Unless the brief asks for a quiet, minimal or plain page, the hero and the closing CTA carry a visible field: anything except `none` and `rule` (`rule` is hairlines only and reads as plain). Do not ask the user to pick; choose from the brief. Visible fields for this theme: grid, panel.
- Default for this theme: field=grid · headline=plain · proof=window · layout=split
- Allowed fields: none, grid, panel · Allowed headline treatments: plain, two-tone
- Decide in order: proof (what the product is) → headline (what the copy says) → field (calmer when the proof is busy) → layout.
- Full field only twice per page: the hero and the closing CTA, same field. Middle sections use structure only (construction lines, thin grid, panel as a frame).
- Every choice passes the meaning test: "this is here because the product/brief is ___". If you cannot finish the sentence, use the theme default.
- Write above the hero: {/* decoration: field=<id> (<why, from the brief>) · headline=<id> (<why>) · proof=<id> (<why>) · layout=<id> */}
- Worked combinations for this theme: Grid (field=grid · headline=two-tone · proof=window · layout=center); People (field=panel · headline=plain · proof=photo-cards · layout=split)
- This Free Starter pack includes 2 of 6 presets for this theme. Stay inside the allowed lists above; do not recreate other combinations by hand.

## PHOTO LIBRARY (VERIFIED UNSPLASH SAMPLE PHOTOS)
Hotlink as `https://images.unsplash.com/<path>?w=1600&q=80&auto=format` (add `&fit=crop&ar=4:3` to crop). Credit in a caption or comment: "Sample photo: <author> on Unsplash". Replace with the user's own photos before launch.
**workspace**
- `photo-1499750310107-5fef28a66643` · Laptop and coffee on wooden desk · Andrew Neel (@andrewtneel) · unsplash.com/photos/cckf4TsHAuw
- `photo-1487017159836-4e23ece2e4cf` · Laptop and mouse on wooden desk · Luca Bravo (@lucabravo) · unsplash.com/photos/9l_326FISzk
- `photo-1530893609608-32a9af3aa95c` · Laptop and accessories on city desk · Austin Poon (@austinpoon) · unsplash.com/photos/JO_S6ewBqAk
- `photo-1501504905252-473c47e087f8` · Laptop and notebook on wooden desk · Nick Morrison (@nickmorrison) · unsplash.com/photos/FHnnjk1Yj7Y
- `photo-1611677806845-363fccca2c51` · Laptop on brown wooden table · Geert Pieters (@shotsbywolf) · unsplash.com/photos/XAg7CqxcIx4
- `photo-1575318634028-6a0cfcb60c59` · Home office workspace with wooden desk · Max Andrey (@maxandrey) · unsplash.com/photos/TlRQin0iwjE
- `photo-1476365518243-f738bf58443d` · Laptop and headphones on wooden table · Dawid Liberadzki (@dawidliberadzki) · unsplash.com/photos/vPFbVB7DPZI
- `photo-1558478551-1a378f63328e` · Home office desk with laptop and planner · Alexa Williams (@glamorousplanning) · unsplash.com/photos/RaYjMmmaSCA
**team**
- `photo-1603201667141-5a2d4c673378` · People sitting in front of laptop computers · Cherrydeck (@cherrydeck) · unsplash.com/photos/rMILC1PIwM0
- `photo-1681949103006-70066fb25dfe` · A group of people sitting around a white table · Sable Flow (@sableflow) · unsplash.com/photos/T74mVg__F_k
- `photo-1572021335469-31706a17aaef` · Four coworkers smiling around a laptop · Jud Mackrill (@judmackrill) · unsplash.com/photos/Of_m3hMsoAA
- `photo-1690378820474-b468b8ee64d3` · A group of people around a table with laptops · Lyubomyr Reverchuk (@lreverchuk) · unsplash.com/photos/rtD_lcsN6_U
- `photo-1603201667230-bd139210db18` · People collaborating in a modern office · Cherrydeck (@cherrydeck) · unsplash.com/photos/UpsEF48wAgk
- `photo-1630487656049-6db93a53a7e9` · People reviewing documents in a workspace · Andreea Avramescu (@minakko) · unsplash.com/photos/wR56AUlEsE4
- `photo-1758518731706-be5d5230e5a5` · Business team collaborating in a modern office · Vitaly Gariev (@silverkblack) · unsplash.com/photos/_4tpElFQemQ
- `photo-1603195827187-459ab02554a0` · People collaborating on an office laptop · Cherrydeck (@cherrydeck) · unsplash.com/photos/Qx7A7SChpnI
**portrait**
- `photo-1560250097-0b93528c311a` · Man in blazer and white shirt · LinkedIn Sales Solutions (@linkedinsalesnavigator) · unsplash.com/photos/pAtA8xe_iVM
- `photo-1781888681811-332968760c2a` · Smiling woman in white blazer sitting in a chair · Jonathan Borba (@jonathanborba) · unsplash.com/photos/4mUk_DFImbI
- `photo-1573496359142-b8d87734a5a2` · Woman in gray jacket, shallow focus · Christina @ wocintechchat.com M (@wocintechchat) · unsplash.com/photos/0Zx1bDv5BNY
- `photo-1760543998147-117ae5649c5c` · Professional woman in a white suit smiling · arthur henrique (@arthurobraga) · unsplash.com/photos/SLd8M9knkGc
- `photo-1506863530036-1efeddceb993` · Woman with short curly hair · Rachel McDermott (@mrsrachelmcdermott) · unsplash.com/photos/0fN7Fxv1eWA
- `photo-1519085360753-af0119f7cbe7` · Man in dark suit and red tie · Ali Morshedlou (@alimorshedlou) · unsplash.com/photos/WMD64tMfc4k
- `photo-1758518729459-235dcaadc611` · Smiling woman wearing glasses and a blue suit · Vitaly Gariev (@silverkblack) · unsplash.com/photos/jI4HREHtae4
- `photo-1573497019940-1c28c88b4f3e` · Woman in an office, soft focus · Christina @ wocintechchat.com M (@wocintechchat) · unsplash.com/photos/SJvDxw0azqw
- `photo-1765005204058-10418f5123c5` · Young professional woman against a white background · Joecalih (@joecalih) · unsplash.com/photos/1l6UeCc9P9o
**interior**
- `photo-1774199496664-a9690967be5a` · Modern living room with fireplace and large windows · Clay Banks (@claybanks) · unsplash.com/photos/IE0m2PUI4Fg
- `photo-1618221195710-dd6b41faaea6` · White and brown living room set · Spacejoy (@spacejoy) · unsplash.com/photos/9M66C_w_ToM
- `photo-1618220179428-22790b461013` · Living room corner with a green plant · Spacejoy (@spacejoy) · unsplash.com/photos/IH7wPsjwomc
- `photo-1784790601988-7915393bc5a1` · Modern living room with white furniture and a large window · Maverick Frame (@maverickframe) · unsplash.com/photos/AVq_O7ITzfc
- `photo-1616047006789-b7af5afb8c20` · Living room with tan leather sectional sofa · Spacejoy (@spacejoy) · unsplash.com/photos/umAXneH4GhA
- `photo-1758565811176-ccd94357a844` · Modern living room with large windows and a view · Caroline Badran (@___atmos) · unsplash.com/photos/12WFO8yWrsw
**house**
- `photo-1721815693498-cc28507c0ba2` · Two-story house with many windows and balconies · Naksha Banwao (@nakshabanwao) · unsplash.com/photos/3ddHcjHmiGw
- `photo-1771366260867-7e07094579d7` · Modern white house with glass garage doors · GoodLifeConstruction (@goodlifeconstruction) · unsplash.com/photos/MUiv6OcHoto
- `photo-1580587771525-78b9dba3b914` · White and brown house under a blue sky · Ярослав Алексеенко (@webaliser) · unsplash.com/photos/_TPTXZd9mOo
- `photo-1776186243408-3c0489503faa` · Modern patio with outdoor seating and greenery · Caroline Badran (@___atmos) · unsplash.com/photos/frjvtsVykcU
- `photo-1748063578185-3d68121b11ff` · Modern house exterior with lights at dusk · Arthur BAUDRY (@bipow) · unsplash.com/photos/4vioYQ9Nn9Y
- `photo-1600596542815-ffad4c1539a9` · White modern house under a blue sky · Frames For Your Heart (@framesforyourheart) · unsplash.com/photos/mR1CIDduGLc
- `photo-1757524492552-d47a66a2b63e` · Modern house with large windows at dusk · Michael Brown (@vettexan) · unsplash.com/photos/cUoXTLVFQ9M
**hotel**
- `photo-1618773928121-c32242e63f39` · White bed linen with throw pillows · Vojtech Bruzek (@vojtechbruzek) · unsplash.com/photos/Yrxr3bsPdS0
- `photo-1781572725438-ac8c41476752` · Bedroom with a large bed and garden view · João Emanuel (@jjemanuel) · unsplash.com/photos/0ppqZpWTkXE
- `photo-1551882547-ff40c63fe5fa` · Resort swimming pool with palm trees · Valeriia Bugaiova (@bugaiova_valeriya) · unsplash.com/photos/_pPHgeHz1uk
- `photo-1629140727571-9b5c6f6267b4` · White bed with gray pillow · Linus Mimietz (@linusmimietz) · unsplash.com/photos/p3UWyaujtQo
- `photo-1759328257280-28bdb3050be3` · Sunlight through sheer curtains in a hotel room · Hiram Huang (@hiramh) · unsplash.com/photos/NIbUk7ATSuw
- `photo-1631049307264-da0ec9d70304` · White bed linen on a made bed · Point3D Commercial Imaging Ltd. (@3dottawa) · unsplash.com/photos/oxeCZrodz78
- `photo-1765547090903-348b711f0eee` · Bedroom with wooden accents and natural light · Marcel Strauß (@martzzl) · unsplash.com/photos/CMHgRFDANH8
**food**
- `photo-1414235077428-338989a2e8c0` · Salmon dinner with white wine · Jay Wennington (@jaywennington) · unsplash.com/photos/N_Y88TWmGwA
- `photo-1467003909585-2f8a72700288` · Seared salmon fillet with vegetables · Casey Lee (@simplethemes) · unsplash.com/photos/awj7sRviVXo
- `photo-1564759296729-771e78c26df7` · Plated dish on a white plate · Spencer Davis (@spencerdavis) · unsplash.com/photos/iisJTtwOa2c
- `photo-1515668236457-83c3b8764839` · Assorted gourmet dishes on a black table · Vinn Koonyosying (@mggbox) · unsplash.com/photos/DDn9I5V1ubE
- `photo-1565895405140-6b9830a88c19` · Person eating at a restaurant table · Louis Hansel (@louishansel) · unsplash.com/photos/rheOvfxOlOA
- `photo-1565895405227-31cffbe0cf86` · Restaurant table with food and glasses · Louis Hansel (@louishansel) · unsplash.com/photos/cH5IPjaAYyo
**cafe**
- `photo-1509042239860-f550ce710b93` · Latte art coffee with potted plants · Nathan Dumlao (@nate_dumlao) · unsplash.com/photos/zUNs99PGDg0
- `photo-1759269106058-a52e5ac35e01` · Wooden table with chairs and a flower vase · Aleksey Cherenkevich (@cherenkevich) · unsplash.com/photos/c9BaR5Qdrmc
- `photo-1542372147193-a7aca54189cd` · Croissant and latte on a wooden table · Rizky Subagja (@subagjav) · unsplash.com/photos/1k7TnX5GAww
- `photo-1760662018512-e881f06d0fe0` · Iced coffee with caramel on a counter · Dmitry Spravko (@kaprion) · unsplash.com/photos/0BNHjQZ8OsE
- `photo-1447933601403-0c6688de566e` · Roasted dark brown coffee beans · Mike Kenneally (@asthetik) · unsplash.com/photos/TD4DBagg2wE
- `photo-1495474472287-4d71bcdd2085` · Three hands toasting with coffee drinks · Nathan Dumlao (@nate_dumlao) · unsplash.com/photos/6VhPY27jdps
- `photo-1764489307253-da5c9c311fa2` · Coffee shop exterior with a person walking past · Hyory Liu (@lxrsone) · unsplash.com/photos/0gRpGU2UqfU
- `photo-1511920170033-f8396924c348` · Espresso portafilters with coffee beans · Nathan Dumlao (@nate_dumlao) · unsplash.com/photos/Y3AqmbmtLQI
- `photo-1778142375628-73010ebde16a` · Cafe interior with artwork and seating · Aleksandra Dementeva (@alexphotogram) · unsplash.com/photos/6lpikFFzyd4
**landscape**
- `photo-1667504485890-ec335b29b5a6` · Foggy field with trees · Sies Kranen (@sinusfiction) · unsplash.com/photos/Zv80SKB9Wb4
- `photo-1786788684934-8558ed5a4d23` · Duck swimming on a misty lake · Mantas Sinkevičius (@mantasink) · unsplash.com/photos/VO6lD_cwxMc
- `photo-1759406113196-955a992fc54d` · Misty green hills with textured slopes · Benjamin Esteves (@ben_esteves) · unsplash.com/photos/xbTyrwe_fqY
- `photo-1763477892768-fe3b7c176721` · Misty forest landscape with rolling hills · Bruno Aguirre (@elcuervo) · unsplash.com/photos/1o6qP1zAsBc
**architecture**
- `photo-1488972685288-c3fd157d7c7a` · Angular balconies on a modern facade · Anders Jildén (@andersjilden) · unsplash.com/photos/Sc5RKXLBjGg
- `photo-1766445318570-1dc4bf3f5d79` · Curved wooden ceiling with warm light · zai Dan (@danzai_ph) · unsplash.com/photos/JS3BH31COQg
- `photo-1479839672679-a46483c0e7c8` · Modern white building with cantilevered sections · Joel Filipe (@joelfilip) · unsplash.com/photos/RFDP7_80v5A
- `photo-1527576539890-dfa815648363` · Twisting towers against a gray sky · Joakim Nådell (@joakimnadell) · unsplash.com/photos/K67sBVqLLuw
- `photo-1758801306823-61a81ee3ede5` · Wooden spiral staircase with concrete steps · Declan Sun (@declansun) · unsplash.com/photos/xi0avF26R70
- `photo-1758800601206-11fe50fb1da8` · Wooden staircase with warm light · Declan Sun (@declansun) · unsplash.com/photos/J9NFc4iJmrA
**product**
- `photo-1695157712101-7336d70c373e` · Sunglasses on a white object · Kate Laine (@kikimora33) · unsplash.com/photos/7zVkSRYgQ4k
- `photo-1695157712163-f8ae0d2a835b` · Glasses on a white object · Kate Laine (@kikimora33) · unsplash.com/photos/Lm75Yu4luAk
- `photo-1695157712043-6d43f7a13803` · Glasses on a table · Kate Laine (@kikimora33) · unsplash.com/photos/KZ3WG94zV38
- `photo-1614098691332-7b838d40ca53` · Clear glass with brown liquid · Robin McSkelly (@robinmcskelly) · unsplash.com/photos/VyfllVu3BvI
- `photo-1654524438022-bd79018661c1` · Two white candles on a table · Marek Mucha (@marcc) · unsplash.com/photos/ykg6ILZf7Zk
- `photo-1680503504076-e5c61901c36d` · Perfume bottle on a shelf · Alex Duong (@alexd_228) · unsplash.com/photos/9XRpBxUoAm4
- `photo-1711818032617-0959ed594603` · Apple sliced in half with a knife · Kajetan Powolny (@brutalgeometric) · unsplash.com/photos/XnM_Ovt6ysY
**wellness**
- `photo-1600334089648-b0d9d3028eb2` · Hot stones at a spa · engin akyurt (@enginakyurt) · unsplash.com/photos/ZbzYDboN7fg
- `photo-1544843776-7c98a52e08a4` · Woman relaxing in a hot tub · paje victoria (@pajevictoria) · unsplash.com/photos/ohhEOp05h4g
- `photo-1488345979593-09db0f85545f` · Infinity pool overlooking the ocean · Alex Bertha (@alexbertha) · unsplash.com/photos/Jyg7xHRmXiU
- `photo-1696841212541-449ca29397cc` · Hot stone massage · Taylor Heery (@taylorheeryphoto) · unsplash.com/photos/_TyrA1RUaiI
- `photo-1630595271375-5073a6c0638b` · Woman in white robe on a white couch · Usen Parmanov (@parmantegin) · unsplash.com/photos/I3VF9Cu4agc
- `photo-1600334129128-685c5582fd35` · Hot stone massage in a spa · engin akyurt (@enginakyurt) · unsplash.com/photos/SMwCQZWayj0
- `photo-1583416750470-965b2707b355` · Sauna interior with wooden benches · HUUM (@huumsauna) · unsplash.com/photos/K65M3GbRYq8
