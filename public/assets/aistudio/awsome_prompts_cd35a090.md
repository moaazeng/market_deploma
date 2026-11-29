https://gadedhayatak.ai.studio/

الموقع هو منصة **"بصائر"**، وهو موقع مخصص لنشر **المقالات وتدبر القرآن الكريم والحياة** (يهدف لربط المعاني القرآنية بالتأمل في النفس والكون وتجديد الحياة).

لجعل الموقع يبدو حديثاً جداً (Modern & Immersive) ويتناسب مع الروح الهادئة والعميقة للتدبر، يفضل الابتعاد عن المؤثرات الصاخبة والاعتماد على **3D Animation** ناعم وتفاعلي (باستخدام مكتبات مثل **Spline** أو **Three.js**):

* **أشكال هندسية إسلامية عضوية (Organic Islamic Geometry):** نماذج ثلاثية الأبعاد لأشكال هندسية متداخلة أو موجات ضوئية ذهبية وبيضاء تدور ببطء شديد وتتفكك أو تتجمع مع حركة التمرير (Scroll-triggered animation) لتعبر عن التناغم والكون.
* **تأثيرات الضوء والظل (Volumetric Lighting & Sunbeams):** محاكاة لحركة الضوء الدافئ (مثل أشعة الفجر أو الغروب) التي تتفاعل مع حركة مؤشر الفأرة (Mouse Parallax)، مما يرمز لاسم الموقع "بصائر" والنور والهداية.
* **أوراق أو صفحات طافية بتأثير زجاجي (Glassmorphism 3D Cards):** بطاقات ثلاثية الأبعاد شبه شفافة تنحني بنعومة عند تمرير الفأرة عليها (Tilt effect) لعرض الآيات أو مقتبسات المقالات بشكل عصري.
* **مؤثرات الجزيئات الدقيقة (Subtle Particle Systems):** ذرات غبار ضوئية أو نجوم خافتة تتحرك بانسيابية في الخلفية لخلق جو من السكينة والتأمل دون تشتيت القارئ عن النص.

**نصيحة تقنية:** اجعل الحركة بطيئة جداً (Slow-motion) وناعمة (Smooth easing)؛ فالمحتوى التدبري يحتاج إلى هدوء بصري يعزز التركيز ولا يرهق العين.

Solar Fog (تحت تصنيف Interactive): لتأثيرات الضوء الدافئ والضباب البصري الهادئ.

Facet Glass (تحت تصنيف 3D): لتأثيرات الزجاج الشفاف وانكسار الضوء (Glassmorphism).

Moss Island (تحت تصنيف SaaS): للتكوينات ثلاثية الأبعاد العضوية والطبيعية الهادئة.

Flower Valley (تحت تصنيف 3D): للبيئات البصرية الناعمة والمريحة للعين.


# Lumen Roof — Morning / Night Fog Hero (exact recreation prompt)

Give me a single-file, full-viewport solar company hero called **Lumen Roof**. A charcoal farmhouse with solar panels fills the screen under a big centred headline. A glass Morning / Night toggle sits at the bottom. Clicking it sinks the whole house about a quarter of the screen into rising fog, swaps the time of day while it is hidden, and floats the house back up in the new light, while the sky, fog colour, nav, headline and button change with it.

Plain HTML, CSS and one vanilla script with raw WebGL2 in one file, with no libraries. The only external resources are the Google Font and the six image URLs below. Reproduce every value, string and timing exactly, and use the complete code at the end as the source of truth.

Six rules define it:
1. **Three layers, one moving.** A blurred sky stays still. The house and its garden sit in one layer that moves on the Y axis only. Fog is a live shader canvas above both, and all text sits above the fog.
2. **Two images make the moving layer.** The full photo is masked so only its lower part shows (the ground and shrubs). The transparent house cutout sits on top of it, so the house's outline stays clean against the blurred sky.
3. **The swap happens at the deepest point.** Fog fully covers the roof at that moment, so the change of house is never seen.
4. **Everything is driven by one clock.** There are no CSS transitions on the scene. One `requestAnimationFrame` function computes sink, fog surge and colours from the time since the click and writes them to CSS variables and shader uniforms.
5. **Colours are mixed, not swapped.** Every text colour is a `color-mix()` on `--k`, where 0 is morning and 1 is night.
6. **No video.** The fog is a generated shader, so it moves forever and never loops.

---

## 1. Page basics

- Title: `Lumen Roof`
- Meta description: `Forget the energy market, weather conditions and seasons. Our Smart Controller guarantees you get no electricity bill for seven years.`
- Font: `https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap`, with preconnects to fonts.googleapis.com and fonts.gstatic.com (crossorigin). The supplied standalone file embeds the latin woff2 as base64 instead.
- `html`, `body` and `.hero` background `#0b1426`. `.hero` is `100svh` tall with `min-height:520px`, `overflow:hidden` and `isolation:isolate`. Body has `overflow:hidden`.
- The unit for all desktop sizes is `--u:min(calc(100vw/1600),calc(100vh/900))`. It becomes `1px` at 820px wide and below.
- The page starts on **Night**: `--k:1`, the night set visible and the Night button pressed.

## 2. Images (use these exact URLs)

All are served through images.higgs.ai as webp and are `object-fit:cover; object-position:50% 62%`.

1. Morning sky, blurred, no house (w=1600, q=80): `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040343_a73684b4-3f71-4613-a843-c8be80fb1211.png&w=1600&q=80`
2. Night sky, blurred, no house (w=1600, q=80): `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040308_f31964ab-ed8e-4ea4-90eb-3226c0859936.png&w=1600&q=80`
3. Morning full photo, used for ground (w=2560, q=85): `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040259_1be34093-835e-4de4-b3a8-f875e6a74591.png&w=2560&q=85`
4. Morning house cutout, transparent (w=2560, q=85): `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040416_e3b05fa4-cc80-4a43-afde-8a0a053933e9.png&w=2560&q=85`
5. Night full photo, used for ground (w=2560, q=85): `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040211_c8fd4865-285e-4c1f-8a37-4bfe0771357b.png&w=2560&q=85`
6. Night house cutout, transparent (w=2560, q=85): `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040415_2ab95096-8c39-449f-b36c-17c2813815a4.png&w=2560&q=85`

## 3. Layer stack, bottom to top

1. `.sky`: morning image with the night image on top. Both have `filter:blur(calc(7*var(--u)))` and `transform:scale(1.05)`. The night image has `opacity:var(--k)`, so the sky blends in step with the text.
2. `.home`: full-screen layer with `transform:translate3d(0,var(--sink,0px),0)` and `will-change:transform`. It holds `#setM` and `#setN`, of which only `.is-on` is visible (`visibility`). Each set is a `.ground` layer with the full photo under `mask-image:linear-gradient(transparent 54%,#000 64%)`, then the cutout at full size.
3. `.tilt`: `backdrop-filter:blur(calc(9*var(--u)))` masked with `linear-gradient(transparent 70%,#000 92%)`, which softens the foreground like a tilt-shift lens.
4. `#fog`: the WebGL2 canvas, `pointer-events:none`.
5. `.ui`: all text and buttons, `z-index:2`.

## 4. Content

- Logo: 12-ray sun, each ray `M18.3 3.5h3.4l.9 8.4h-5.2Z` rotated in 30° steps about (20,20) in a 40 viewBox, 38u wide, filled with `color-mix(in srgb,#6d8f2a calc((1 - var(--k))*100%),#d8ee8e)`. Wordmark `Lumen Roof`, 25u, weight 500, letter spacing -.025em, gap 9u.
- Nav, centred: `How It Works`, `Our Cases`, `About Us`, `Careers`, `Resources`, 16.5u, weight 500, gap 42u.
- Right side: `Customers`, then the pill button `Get an Instant Quote`, 46u tall, 26u side padding, radius 99px. Black `#0d1117` with white text in the morning, white with `#0d1117` text at night, mixed on `--k`. It lifts 1px on hover.
- Bar padding: 22u top, 38u sides. Logo and right side are `flex:1 1 0` so the links stay truly centred.
- Headline, 58u below the bar, 64u, line height 1.09, weight 500, letter spacing -.022em: `$0 Electricity Bills` / `for the next 7 Years`.
- Headline colour `--ink` mixes `#14202f` to `#fff`. `for the next` uses `--k2` and a muted `#7c8794` tone in the morning, so it is two-tone by day and all white by night, exactly like the reference's split headline.
- Toggle, 524u × 86u, radius 16u, 2u padding, `rgba(120,132,140,.34)` with a `rgba(255,255,255,.2)` border and `backdrop-filter:blur(14u)`. Two equal buttons: `Morning` and `Night`, each 23u weight 500 with `$0 for Electricity` under it at 15u, 72% opacity.
- The active button shows a `:before` with `linear-gradient(160deg,#f7f8dc,#e2ee9f 90%)` and `box-shadow:inset 0 0 18u rgba(255,255,255,.65)`. Its opacity is `--on`, which is `1 - k` on Morning and `k` on Night, so the two buttons crossfade rather than slide. Label colour mixes `#1c2316` and `#fff` on `--on`.
- Caption, 22u below the toggle, 16.4u, line height 1.3, colour `--soft`: `Forget the energy market, weather conditions and seasons. Our Smart` line break `Controller guarantees you get no electricity bill for seven years.` Dock has 40u bottom padding.

## 5. The switch

Constants: `SINK=240`, `RISE=820`, `DEPTH=.27`. With `d` as milliseconds since the click:

- **Sink:** for `d<SINK`, `y = x*x*(3-2*x)*DEPTH` with `x=d/SINK`.
- **Swap:** the first frame with `d>=SINK` swaps the visible house set.
- **Rise:** `y = Math.pow(1-x,3.4)*DEPTH` with `x=(d-SINK)/RISE`.
- `--sink` is `y*innerHeight` in px.
- **Fog surge:** `s = smooth(0,SINK*.92,d) * (1-smooth(SINK+70,SINK+RISE*.92,d))`.
- **UI dip:** `dip = smooth(30,190,d) * (1-smooth(330,720,d))`. Nav links, `Customers` and the headline's first line and `7 Years` fade by 80–82%, and the button by 62%. `for the next` stays solid, as it does in the reference.
- **Colours:** `k` moves from its start to the target on `smooth(120,520,d)`. `k2` does the same on `smooth(340,760,d)`.
- At `d>=SINK+RISE` the animation ends. A click during the animation is queued and runs next, unless it matches the current target.
- With `prefers-reduced-motion` the state changes instantly.
- Buttons are real `<button>` elements with `aria-pressed`, inside `role="group" aria-label="Time of day"`, with a 2px white focus ring.

## 6. Fog shader

A fragment shader on one fullscreen triangle, rendered at no more than 960px wide (upscaled by CSS), with `premultipliedAlpha:true`. Uniforms: `R` size, `T` seconds, `S` surge, `K` night amount.

- Five-octave value-noise `fbm`, rotated first by `mat2(.8,.6,-.6,.8)` and offset by 5.3 so no grid shows, then by `mat2(1.6,1.2,-1.2,1.6)` for each octave.
- Time is `T*.05`. Domain warp `w`, then density `d`, then a slower `e`.
- Resting fog is three parts added together: `low` along the bottom (`smoothstep(.70,1.04,y+(d-.5)*.34)`), `side` on the left and right edges at 20% strength, and `wisps` in mid-air at 18%.
- Surge: fog front at `1.02-S*.68`, with `rise = smoothstep(front-.02,front+.26,y+(d-.5)*.5)`, plus overall `haze = S*(.3+.46*d)`.
- Alpha is the largest of resting fog, `rise*.97` and `haze`.
- Colour is mixed by density: morning `(.79,.78,.71)` to `(.97,.93,.84)`, night `(.15,.19,.29)` to `(.40,.45,.57)`, blended by `K`.
- At night a warm amber `(.86,.55,.27)` glow spot at (.72,.74) tints the fog by the porch, at 42%, and it disappears during a surge.

## 7. Phones (820px and below)

`--u:1px`, nav links and `Customers` hidden, bar padding 16px, logo 21px, button 40px tall. Headline `clamp(34px,10.4vw,56px)`. Images shift to `object-position:72% 62%` so the panels and porch stay in frame. Toggle is full width up to 440px and 74px tall, labels 19px and 13px. Caption is 14px with its line break removed.

---

## Complete code

This is the finished page. Build exactly this.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lumen Roof</title>
<meta name="description" content="Forget the energy market, weather conditions and seasons. Our Smart Controller guarantees you get no electricity bill for seven years.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{
  --u:min(calc(100vw/1600),calc(100vh/900));
  --k:1;--k2:1;--dip:0;
  --ink:color-mix(in srgb,#14202f calc((1 - var(--k))*100%),#fff);
  --nav:color-mix(in srgb,#1b2736 calc((1 - var(--k))*100%),#eef1f6);
  --soft:color-mix(in srgb,#1b2736 calc((1 - var(--k))*100%),#dfe5ee);
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;background:#0b1426}
body{font-family:"Instrument Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.hero{position:relative;height:100svh;min-height:520px;overflow:hidden;isolation:isolate;background:#0b1426}
.layer,.layer img{position:absolute;inset:0;width:100%;height:100%}
.layer img{display:block;object-fit:cover;object-position:50% 62%}
.sky img{filter:blur(calc(7*var(--u)));transform:scale(1.05)}
#skyN{opacity:var(--k)}
.home{will-change:transform;transform:translate3d(0,var(--sink,0px),0)}
.home .set{position:absolute;inset:0;visibility:hidden}
.home .set.is-on{visibility:visible}
.ground{-webkit-mask-image:linear-gradient(transparent 54%,#000 64%);mask-image:linear-gradient(transparent 54%,#000 64%)}
.tilt{position:absolute;inset:0;pointer-events:none;-webkit-backdrop-filter:blur(calc(9*var(--u)));backdrop-filter:blur(calc(9*var(--u)));-webkit-mask-image:linear-gradient(transparent 70%,#000 92%);mask-image:linear-gradient(transparent 70%,#000 92%)}
#fog{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ui{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;pointer-events:none}
.ui a,.ui button{pointer-events:auto}
.bar{width:100%;display:flex;align-items:center;padding:calc(22*var(--u)) calc(38*var(--u)) 0;color:var(--nav)}
.logo{display:flex;align-items:center;gap:calc(9*var(--u));font-size:calc(25*var(--u));font-weight:500;letter-spacing:-.025em;color:var(--ink);flex:1 1 0}
.logo svg{width:calc(38*var(--u));height:calc(38*var(--u));flex:none}
.links{display:flex;gap:calc(42*var(--u));list-style:none;font-size:calc(16.5*var(--u));font-weight:500;opacity:calc(1 - var(--dip)*.82)}
.side{flex:1 1 0;display:flex;align-items:center;justify-content:flex-end;gap:calc(40*var(--u));font-size:calc(16.5*var(--u));font-weight:500}
.side>a:first-child{opacity:calc(1 - var(--dip)*.82)}
.cta{display:inline-flex;align-items:center;height:calc(46*var(--u));padding:0 calc(26*var(--u));border-radius:99px;
  background:color-mix(in srgb,#0d1117 calc((1 - var(--k))*100%),#fff);color:color-mix(in srgb,#fff calc((1 - var(--k))*100%),#0d1117);opacity:calc(1 - var(--dip)*.62);transition:transform .25s}
.cta:hover{transform:translateY(-1px)}
h1{margin-top:calc(58*var(--u));text-align:center;font-size:calc(64*var(--u));line-height:1.09;font-weight:500;letter-spacing:-.022em;color:var(--ink)}
h1 span{display:block}
h1 .l1,h1 .y{opacity:calc(1 - var(--dip)*.8)}
h1 i{font-style:normal;color:color-mix(in srgb,#14202f calc((1 - var(--k2))*42%),color-mix(in srgb,#fff calc(var(--k2)*100%),#7c8794))}
h1 .y{display:inline}
.dock{margin-top:auto;padding-bottom:calc(40*var(--u));display:flex;flex-direction:column;align-items:center}
.toggle{position:relative;display:grid;grid-template-columns:1fr 1fr;width:calc(524*var(--u));height:calc(86*var(--u));padding:calc(2*var(--u));border-radius:calc(16*var(--u));overflow:hidden;
  background:rgba(120,132,140,.34);border:1px solid rgba(255,255,255,.2);-webkit-backdrop-filter:blur(calc(14*var(--u)));backdrop-filter:blur(calc(14*var(--u)))}
.toggle button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(3*var(--u));border-radius:calc(13*var(--u));color:#fff;overflow:hidden}
.toggle button:before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(160deg,#f7f8dc,#e2ee9f 90%);box-shadow:inset 0 0 calc(18*var(--u)) rgba(255,255,255,.65);opacity:var(--on)}
.toggle b,.toggle small{position:relative;color:color-mix(in srgb,#1c2316 calc(var(--on)*100%),#fff)}
.toggle b{font-size:calc(23*var(--u));font-weight:500;letter-spacing:-.012em}
.toggle small{font-size:calc(15*var(--u));opacity:.72}
.toggle button:focus-visible{outline:2px solid #fff;outline-offset:-4px}
#bm{--on:calc(1 - var(--k))}#bn{--on:var(--k)}
.cap{margin-top:calc(22*var(--u));text-align:center;font-size:calc(16.4*var(--u));line-height:1.3;color:var(--soft)}
@media (max-width:820px){
  :root{--u:1px}
  .bar{padding:16px 16px 0}
  .logo{font-size:21px}.logo svg{width:32px;height:32px}
  .links,.side>a:first-child{display:none}
  .cta{height:40px;padding:0 16px;font-size:14px}
  h1{margin-top:34px;padding:0 16px;font-size:clamp(34px,10.4vw,56px)}
  .layer img,.home .cut{object-position:72% 62%!important}
  .dock{width:100%;padding:0 16px 24px}
  .toggle{width:100%;max-width:440px;height:74px}
  .toggle b{font-size:19px}.toggle small{font-size:13px}
  .cap{font-size:14px;max-width:360px}
  .cap br{display:none}
}
</style>
</head>
<body>
<main class="hero">
  <div class="layer sky">
    <img id="skyM" alt="" src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040343_a73684b4-3f71-4613-a843-c8be80fb1211.png&amp;w=1600&amp;q=80">
    <img id="skyN" alt="" src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040308_f31964ab-ed8e-4ea4-90eb-3226c0859936.png&amp;w=1600&amp;q=80">
  </div>
  <div class="layer home">
    <div class="set" id="setM">
      <div class="layer ground"><img alt="" src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040259_1be34093-835e-4de4-b3a8-f875e6a74591.png&amp;w=2560&amp;q=85"></div>
      <img class="cut" alt="A charcoal farmhouse with solar panels in soft morning light" src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040416_e3b05fa4-cc80-4a43-afde-8a0a053933e9.png&amp;w=2560&amp;q=85" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 62%">
    </div>
    <div class="set is-on" id="setN">
      <div class="layer ground"><img alt="" src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040211_c8fd4865-285e-4c1f-8a37-4bfe0771357b.png&amp;w=2560&amp;q=85"></div>
      <img class="cut" alt="The same farmhouse at dusk with warm amber windows" src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040415_2ab95096-8c39-449f-b36c-17c2813815a4.png&amp;w=2560&amp;q=85" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 62%">
    </div>
  </div>
  <div class="tilt"></div>
  <canvas id="fog" aria-hidden="true"></canvas>
  <div class="ui">
    <header class="bar">
      <a class="logo" href="#" aria-label="Lumen Roof">
        <svg viewBox="0 0 40 40" aria-hidden="true"><g fill="color-mix(in srgb,#6d8f2a calc((1 - var(--k))*100%),#d8ee8e)"><circle cx="20" cy="20" r="0"/><path id="ray" d="M18.3 3.5h3.4l.9 8.4h-5.2Z"/><use href="#ray" transform="rotate(30 20 20)"/><use href="#ray" transform="rotate(60 20 20)"/><use href="#ray" transform="rotate(90 20 20)"/><use href="#ray" transform="rotate(120 20 20)"/><use href="#ray" transform="rotate(150 20 20)"/><use href="#ray" transform="rotate(180 20 20)"/><use href="#ray" transform="rotate(210 20 20)"/><use href="#ray" transform="rotate(240 20 20)"/><use href="#ray" transform="rotate(270 20 20)"/><use href="#ray" transform="rotate(300 20 20)"/><use href="#ray" transform="rotate(330 20 20)"/></g></svg>
        Lumen Roof
      </a>
      <ul class="links">
        <li><a href="#">How It Works</a></li><li><a href="#">Our Cases</a></li><li><a href="#">About Us</a></li><li><a href="#">Careers</a></li><li><a href="#">Resources</a></li>
      </ul>
      <div class="side"><a href="#">Customers</a><a class="cta" href="#">Get an Instant Quote</a></div>
    </header>
    <h1><span class="l1">$0 Electricity Bills</span><span><i>for the next</i> <span class="y">7 Years</span></span></h1>
    <div class="dock">
      <div class="toggle" role="group" aria-label="Time of day">
        <button id="bm" aria-pressed="false"><b>Morning</b><small>$0 for Electricity</small></button>
        <button id="bn" aria-pressed="true"><b>Night</b><small>$0 for Electricity</small></button>
      </div>
      <p class="cap">Forget the energy market, weather conditions and seasons. Our Smart<br>Controller guarantees you get no electricity bill for seven years.</p>
    </div>
  </div>
</main>
<script>
const root=document.documentElement.style,$=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SINK=240,RISE=820,DEPTH=.27;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
let night=1,target=1,from=1,start=-1e9,queued=null,swapped=true,k=1,surge=0;

const cv=$('fog'),gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});
let U={};
if(gl){
  const vs=`#version 300 es
  void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
  const fs=`#version 300 es
  precision highp float;
  uniform vec2 R;uniform float T,S,K;out vec4 O;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);p=mat2(.8,.6,-.6,.8)*p+5.3;for(int i=0;i<5;i++){s+=a*n(p);p=m*p;a*=.5;}return s;}
  void main(){
    vec2 uv=gl_FragCoord.xy/R;uv.y=1.-uv.y;
    float asp=R.x/R.y;vec2 p=vec2(uv.x*asp,uv.y);
    float t=T*.05;
    vec2 w=vec2(fbm(p*1.3+vec2(t,-t*.6)),fbm(p*1.3+vec2(-t*.8,t)+7.));
    float d=fbm(p*1.9+w*1.7+vec2(t*1.6,-t*1.1+S*.5));
    float e=fbm(p*.9-w+vec2(-t,t*.5)+3.);
    float low=smooth2(.70,1.04,uv.y+(d-.5)*.34);
    float side=smooth2(.2,.0,uv.x+(e-.5)*.28)+smooth2(.8,1.,uv.x+(e-.5)*.28);
    side*=smooth2(.25,.6,uv.y)*.2;
    float wisps=smooth2(.5,.78,d)*smooth2(.22,.5,uv.y)*smooth2(.86,.6,uv.y)*.18;
    float rest=clamp(low+side+wisps,0.,1.);
    float front=1.02-S*.68;
    float rise=smooth2(front-.02,front+.26,uv.y+(d-.5)*.5);
    float haze=S*(.3+.46*d);
    float a=clamp(max(rest,max(rise*.97,haze)),0.,1.);
    vec3 dayA=vec3(.97,.93,.84),dayB=vec3(.79,.78,.71);
    vec3 nitA=vec3(.40,.45,.57),nitB=vec3(.15,.19,.29);
    vec3 c=mix(mix(dayB,dayA,d*1.15),mix(nitB,nitA,d*1.1),K);
    float porch=exp(-dot((uv-vec2(.72,.74))*vec2(1.7,2.6),(uv-vec2(.72,.74))*vec2(1.7,2.6))*3.2);
    c=mix(c,vec3(.86,.55,.27),K*porch*.42*(1.-S));
    O=vec4(c*a,a);
  }`.replace(/smooth2/g,'smoothstep');
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);
    if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));
  gl.linkProgram(pr);gl.useProgram(pr);
  for(const u of['R','T','S','K'])U[u]=gl.getUniformLocation(pr,u);
}
function size(){
  if(!gl)return;
  const w=Math.round(Math.min(innerWidth,960)),h=Math.round(w*innerHeight/innerWidth);
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
}
addEventListener('resize',size);size();

function show(n){
  $('setM').classList.toggle('is-on',!n);$('setN').classList.toggle('is-on',!!n);
}
function pick(n){
  if(n===target&&queued===null)return;
  $('bm').setAttribute('aria-pressed',!n);$('bn').setAttribute('aria-pressed',!!n);
  if(calm){target=night=n;k=n;show(n);return}
  if(animating)queued=n;else begin(n,clock);
}
let animating=false,clock=0;
function begin(n,now){target=n;from=k;start=now;swapped=false;animating=true}
$('bm').onclick=()=>pick(0);$('bn').onclick=()=>pick(1);

function frame(now){
  clock=now;
  const d=now-start;let y=0,s=0,dip=0,k2=k;
  if(animating){
    if(d<SINK){const x=d/SINK;y=x*x*(3-2*x)*DEPTH}
    else{
      if(!swapped){swapped=true;night=target;show(target)}
      const x=clamp((d-SINK)/RISE);y=Math.pow(1-x,3.4)*DEPTH;
    }
    s=smooth(0,SINK*.92,d)*(1-smooth(SINK+70,SINK+RISE*.92,d));
    dip=smooth(30,190,d)*(1-smooth(330,720,d));
    k=from+(target-from)*smooth(120,520,d);
    k2=from+(target-from)*smooth(340,760,d);
    if(d>=SINK+RISE){animating=false;k=k2=target;y=s=dip=0;if(queued!==null&&queued!==target){const q=queued;queued=null;begin(q,now)}else queued=null}
  }
  root.setProperty('--sink',(y*innerHeight).toFixed(1)+'px');
  root.setProperty('--k',k.toFixed(3));root.setProperty('--k2',k2.toFixed(3));root.setProperty('--dip',dip.toFixed(3));
  if(gl){gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,now/1000);gl.uniform1f(U.S,s);gl.uniform1f(U.K,k);gl.drawArrays(gl.TRIANGLES,0,3)}
}
function loop(t){frame(t);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
</script>
</body>
</html>
```






# Prompt: Facet "Designed in glass" hero

Build a one-screen **WebGL hero for a fictional real-time material studio, Facet**. The page is a dark website shattered into **thick smoked-glass shards** floating on black. The content is printed on the shards. The whole slab tilts toward the cursor, the shard under the pointer lifts and tips, and "Read paper →" shatters the page to reveal a second view. Use plain HTML, CSS and JS with three.js 0.169.0 from jsDelivr (import map, plus `RoomEnvironment` from the addons). No build step and no images: all content is drawn in code. Font: Inter (variable woff2, 400–600).

## Scene and scale

- **Background:** #050507.
- **Camera:** perspective, fov 30°, placed so that 1 world unit = 1 CSS px at z = 0.
- **Renderer:** ACES filmic tone mapping, DPR capped at 2.
- **Environment:** PMREM RoomEnvironment, `environmentIntensity` .42, plus a soft white-blue key light from the top-left.
- **Page block:** centred, with side margins of 5.5 % of the width and top/bottom margins of 8.5 % of the height (16 px on phones).
  - The block is a **nav slab** (10.8 % of the block height) above a **14 px gap** and a **shard panel** (the rest).
  - Layout scale: S = blockWidth / 1730.

## The glass

- **Construction:** every piece is an `ExtrudeGeometry` of a rounded polygon.
  - Corner radius 20·S, depth 13·S, bevel 2.6·S with 3 segments.
  - The outline is inset by half the gap, so pieces sit 14·S apart.
- **Material:** MeshPhysicalMaterial.
  - color #17171b, roughness .36, clearcoat .7, clearcoatRoughness .12, specularIntensity .7.
  - Iridescence .55 (IOR 1.3, thickness 250–650 nm), rising to 1.0 together with envMapIntensity 1 → 1.9 while a piece is hovered.
  - The result: dark charcoal faces, soft studio gradients, thin bright rims, and a green/violet sheen when a piece tips toward the light.
- **Cursor glow:** a soft lavender emission injected into the glass shader via `onBeforeCompile`: `vec3(.42,.37,.62) · .16 · exp(−1.6·(d/300S)²)` around the pointer's world position. It fades in and out with the pointer.

## The cut pattern (live)

- **Cells:** five cells measured from the reference, in panel-normalised coordinates (x right, y down).
  - Edge points: top .22, .515, .84; bottom .34, .865.
  - Inner junctions: J0 (.385,.72), J1 (.48,.62), J2 (.716,.49).
  - A = TL·tAB·J0·bAD·BL (hero), B = tAB·tBC·J1·J0, C = tBC·tCE·J2·J1, D = J0·J1·J2·bDE·bAD, E = tCE·TR·BR·bDE·J2.
- **Drift:** every point drifts on its own slow sine (x ±.03; junctions also y ±.05; periods ≈10–20 s).
- **Cursor push:** points within .6 of the pointer are pushed away by up to .05, so the cell under the cursor grows.
- **Rebuild:** geometry is rebuilt about 45×/s.
- **Portrait screens:** the pattern is transposed so the hero cell sits on top.

## Content printed on the glass

- **Page image:** one canvas (DPR ≥1.5) of the whole panel. Each cell carries a `ShapeGeometry` of its own outline just above its top face, with UVs mapped to its original page position. A lifted or flying shard takes its slice of the text with it, and the seams read like refraction.
- **Panel content:**
  - Eyebrow "REAL-TIME MATERIAL STUDIO": 11·S px, tracking .2em, 38 % white, at 13.5 % of the height.
  - Headline "Designed / in glass.": Inter 500, size min(7.8 % of panel width, 20 % of height), tracking −.045em, leading .97, a #dcdce0→#bdbdc3 vertical gradient.
  - Two-line sub "Author dispersion, transmission, and refraction in the browser. Live / previews, real materials.": 55 % white.
  - "Open studio" light pill (116×40·S, radius 6). It **turns green #36d67e on hover**.
  - "Read paper →" link (underlines on hover).
  - "© Facet Lab" bottom-left and "KHR_materials_dispersion" bottom-right, 11·S px at 34 % white.
- **Nav slab:** square mark + "Facet", links "Studio · Materials · Pricing" (60 % white, brighten on hover), "Sign in" right.
- **Text layer:** a transparent DOM copy of all text is mapped onto the tilted panel with a homography (`matrix3d` from the panel's four projected corners). Text is selectable (blue selection box) and buttons and links are real hit areas.

## Interaction

- **Global tilt:** the block rotates as if pressed at the pointer: rotateY = x·7° − 1.2°, rotateX = −y·5.5° + .8°. It is smoothed with a 0.3 s exponential and eases back when the pointer leaves the window.
- **Hover:** a raycast picks the piece under the pointer (cells and nav). It springs (k 170, c 19) up 50·S toward the camera (nav 32·S) and tips up to ±.24 rad, with the edge nearest the pointer dipping away. Neighbours stay put.
- **Shatter (click "Read paper →"):**
  - Every piece, nav first, flies off in 0.72 s with ease-in cubic, with a small stagger per piece.
  - Each piece gets an outward and downward velocity plus 420–800·S toward the camera, gravity, and 2.0–3.6 rad of tumble about a random axis. The printed text rides along.
  - From 0.28 s the definitions view fades in on black over 0.4 s. Its type scales with viewport width, measured from the reference:
    - The column starts at 32.4 % W and is 33.9 % W wide. The title baseline sits at 35.9 % H.
    - Title "Real-time glass, in five terms.": Inter 650, 1.36 vw, tracking −.022em, white.
    - Five paragraphs (Iridescence, Index of refraction, Dispersion, Transmission, Roughness): .73 vw on a 1.72 line height, 60 % white, with the bold term in white + an em dash. Gaps are 1.05 vw.
  - The **"← Back" sliver** is a thin dark smoked-glass shard, the same material as the cells with iridescence .35 and no cursor glow.
    - Outline: viewport fractions (.147,.243) (.252,.169) (.287,.277) (.151,.258), with rounded corners, an 11·k extrusion and a bright bevel (k = W/1918).
    - It leans in 3D: rotateY −.16 (left end further away) and rotateX .08. It has a slow idle wobble (±.03–.04 rad at ≈1 Hz) and tips up to .14 rad toward the pointer on hover.
    - "← Back" is .66 vw Inter 500, white, centred at (.219 W, .238 H). It turns lavender #b9abff on hover.
    - It grows in from .3 s after the click and shrinks away on Back.
- **Back:** the definitions fade out in 0.25 s and the sliver shrinks away. The pieces fly back along the same paths in 0.72 s with ease-out-back (a slight overshoot), nav first, then a 30 ms stagger.
- **Load:** the page enters with the same fly-in.
- **Reduced motion / no WebGL:** a static styled HTML version.

## Acceptance check (1440×960)

- The dark glass shards and nav slab look thick, with bright hairline rims and black gaps. The headline is printed across the cuts.
- Moving the mouse tilts the whole slab, and the hovered shard lifts, tips, gains a sheen and glows lavender under the cursor.
- The cut lines slowly breathe.
- "Read paper →" shatters everything, with the text flying on the shards, into the five-terms view. "← Back" reassembles it.
- **Content:** no real brands or logos.

# Mossline: Floating Moss Island Scroll Fly-In (exact recreation prompt)

Build a single-file landing page for **Mossline**, a fictional environmental-data company that measures ecosystems with field sensors. The page is one long pinned scroll story followed by a white solutions section.

The story has five beats:

1. **Hero:** a misty pale-grey sky with a huge floating rock island covered in moss and ferns, and the one-line headline "Measure the Living Planet". The island's ferns grow in front of the bottom of the headline letters.
2. **Fly-in:** scrolling scrubs a cinematic video in which the camera pushes into the island, glides over its mossy top and lands at eye level in a moss landscape facing a slim sensor mast. Two small floating rocks fly past the camera, and the vision statement resolves out of blur mid-flight.
3. **Landscape:** an accounting paragraph writes in word by word and four lime hotspots pop up on the moss. A fog bank rolls in from the left to keep the sky behind the text clean.
4. **Station:** a heading, a glass "Accumulated carbon balance" card with a count-up and a drawing sparkline, and a five-row feature list.
5. **Solutions:** a white rounded panel slides up with a heading, three tilting image cards and four count-up stats.

Use plain HTML, CSS and vanilla JS in one file, with no libraries. Every value below is exact. Reproduce every string, number, timing and URL as written.

---

## 1. Page basics

- `<html lang="en">`, title `Mossline — Measure the Living Planet`, viewport `width=device-width,initial-scale=1`, charset utf-8.
- **Fonts (Google Fonts):** `https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`, with preconnects to `https://fonts.googleapis.com` and `https://fonts.gstatic.com` (crossorigin). The standalone version embeds the five latin woff2 faces (Inter Tight 400/500/600, JetBrains Mono 400/500) as base64 `@font-face` rules instead of the link.
- **CSS variables on `:root`:**
  - `--ink:#10291a`, `--ink2:#2c4434`
  - `--mist:#e7ebe8`, `--paper:#f6f7f4`
  - `--lime:#c6f35c`, `--lime2:#a9dd3a`
  - `--glass:rgba(244,247,243,.16)`, `--line:rgba(255,255,255,.28)`
  - `--sans:"Inter Tight","Helvetica Neue",Arial,sans-serif`
  - `--mono:"JetBrains Mono",ui-monospace,Menlo,monospace`
- **Global reset and base:**
  - Universal `box-sizing:border-box;margin:0;padding:0`.
  - `html` and `body` background `var(--mist)`; body font `var(--sans)`, colour `var(--ink)`, `-webkit-font-smoothing:antialiased`, `overflow-x:hidden`.
  - Links inherit colour with no underline.
- **`.mono` utility:** mono font, uppercase, letter-spacing .14em, 11px.
- **`.chip`** (the lime tag used everywhere): inline-flex, centred, height 22px, padding 0 9px, background `--lime`, colour `--ink`, radius 3px, mono 10.5px, letter-spacing .16em, uppercase.

## 2. Assets (all URLs exact)

All images are Higgsfield results served through the images.higgs.ai proxy. The video is a direct CloudFront mp4.

1. **Fly-in video (Kling 4.0, 5.04 s, 24 fps, 121 frames, 1912×1080, no audio):**
   `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261106_025717_906b686d-9a9a-4dea-bab4-ae2454f8390e.mp4`
   Content: the camera starts on the floating moss island in the misty sky, pushes forward and descends over its mossy top through fog, and lands at eye level in a moss-and-fern landscape facing a slim grey sensor mast (white louvered sensor housings, small solar panel). Distant floating rocks hang in the haze behind.
2. **High-res hero still (GPT Image 2.5 recreation of video frame 0, 2688×1520):**
   `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_031618_8ce6dca1-972d-429d-8d13-bf0691c37848.png&w=2400&q=88`
3. **Transparent cut-out of that still (big island plus two small side rocks on transparency):**
   `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_031657_baaa3380-5ece-482a-a623-a1838fd7653c.png&w=2400&q=90`
4. **Floating rock sprite sheet (three mossy rocks in a row on transparency, treated as a 1200×678 coordinate frame):**
   `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025635_82593f6a-1cf7-41c1-94ac-96fb89ebfd1a.png&w=2400&q=85`
5. **Sensor-mast landscape still (used for two solution cards):**
   `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025630_9a37a1e0-2547-4973-8160-c75205993914.png&w=1400&q=82`
6. **Floating island in clouds still (used for the middle solution card):**
   `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025545_b003e5cc-e68f-4fee-b686-c217a5d81eea.png&w=1400&q=82`

## 3. Navigation (fixed)

- **Bar:** fixed to the top, z-index 50, a three-column grid (`1fr auto 1fr`), items centred, padding 22px 34px.
- **Logo (left):**
  - Flex with 9px gap; Inter Tight 600, 21px, letter-spacing -.02em; text "Mossline".
  - Icon: a 26×26 inline SVG on a 32×32 viewBox.
    - A hexagon filled with currentColor: path `M16 2l12 7v14l-12 7-12-7V9z`.
    - A lime `#c6f35c` leaf on top: path `M16 8c-4 4-5 9-1 16 1-5 4-9 8-11-3 0-5 1-7 3 0-3 0-5 0-8z`.
- **Menu (centre):**
  - Four links with a 30px gap: "Solutions", "Our tech", "Company", "Resources".
  - Each is mono 11.5px, letter-spacing .14em, uppercase, with a 7px gap before a chevron.
  - Chevron: a 6×6 box with 1.3px right and bottom borders in currentColor, `translateY(-2px) rotate(45deg)`.
  - Hover colour `--lime2`.
- **Right:**
  - "LET'S TALK" in mono 11.5px, letter-spacing .16em, with a 12px gap before a 20×20 lime square (radius 3px) holding "›" in ink.
  - On hover the square shifts 3px right (.3s transition).

## 4. Scroll story structure

- **`#story`:** position relative, height **640vh**.
- **Stage:** sticky at top 0, height 100vh, overflow hidden, background `#dfe3e0`. Inside it, in stacking order:
  1. **Camera box `.cam`:** absolute with inset `-9% -3% -3%` (it overhangs the top by 9% and the other sides by 3%), `will-change:transform`. It contains:
     - A `<canvas id="cv">`.
     - The high-res still (asset 2) as `<img class="plate">`, absolutely filling the box with `object-fit:cover`, stacked above the canvas.
     - A `.mist` div at inset -10% with two radial gradients: `40% 30% at 20% 80%` white .55 → transparent 70%, and `35% 25% at 85% 30%` white .4 → transparent 70%. It runs a "drift" animation (18 s ease-in-out infinite alternate) to `translate3d(4%,-2%,0)`.
  2. **Hidden `<video id="push">`:** asset 1, `muted playsinline preload="auto" crossorigin="anonymous"`, 2×2px, opacity 0, pointer-events none.
  3. **Fog bank `.fog`** (section 8).
  4. **Layer L0:** the hero headline block.
  5. **Front cut-out `.cam.camF`:** a second camera box with the same inset. It holds asset 3 as an `<img>` filling the box with `object-fit:cover`. A horizontal mask keeps only the big island: `linear-gradient(90deg, transparent 25%, #000 27.5%, #000 71.5%, transparent 74%)`, with a `-webkit-` prefix too. It starts `visibility:hidden` and has no pointer events.
  6. **Two floating rock sprites** (section 6).
  7. **Layers L1** (hero HUD, caption, scroll hint), **L2** (vision), **L3** (accounting and hotspots) and **L4** (station).
  8. **Progress bar `.prog`:** absolute, centred at bottom 22px, 120×2px, background `rgba(16,41,26,.18)`, radius 2px. Its inner bar is `--lime2` with left origin and `scaleX(progress)`.
- **Every `.layer`:** absolute inset 0, pointer-events none, with children re-enabled (`pointer-events:auto`).

## 5. Video frame cache and canvas scrubbing

The clip has only a couple of keyframes, so it is never seeked live. It plays once on load while every frame is cached as a JPEG blob, and the canvas then draws cached frames by scroll position.

- **Constants and state:** `FPS=24`. When the video reaches `loadeddata` (or immediately if `readyState>=2`):
  - `NF=max(2, round(duration*24))`, which is 121 here; `frames=new Array(NF)`.
  - An offscreen grab canvas of 1600×900.
- **Frame 0 first:** draw the video into the grab canvas immediately and `toBlob` it as `image/jpeg` quality .9 into `frames[0]`, then call drawWant. Playback callbacks can skip frame 0, and the hero hand-off depends on it.
- **With `requestVideoFrameCallback`:**
  - On each callback compute `i=min(NF-1, round(mediaTime*24))`.
  - If `i>0` and that frame isn't cached, draw the video into the grab canvas and store a JPEG blob at quality .86. If `i` is the wanted frame, call drawWant.
  - Re-register until the video ends. Start with `play()`.
- **Fallback (no rVFC):** step `currentTime=min(i/24, duration-.01)` for i=0…NF-1. On each `seeked`, grab the frame the same way and advance.
- **Canvas size:** the backing store is `canvas.clientWidth × canvas.clientHeight × min(devicePixelRatio, 1.5)`, recomputed on resize. This matches the canvas's CSS box exactly so the frame isn't stretched.
- **drawWant():**
  - If not busy, find the nearest cached frame to `want`, searching outward ±k.
  - If it differs from the one shown, `createImageBitmap(blob)` and draw it cover-fitted and centred into the canvas, using `max(cw/bw, ch/bh)` as the scale.
  - Record `shown`, close the bitmap, and repeat if the target has changed.
- **Expose** `window.__hero = { ready: () => cached >= NF-2, settled: () => !busy && nearest(want)===shown }` (used only by the recording script; omit it from the standalone).

## 6. Floating rock sprites

Each rock is cropped from the sprite sheet (asset 4) using a crop rectangle in the sheet's 1200×678 frame.

- **Markup:** `.rock` is `position:absolute; overflow:hidden`, with an inner `.bob` (absolute inset 0) holding an `<img>`.
- **Crop maths:** for a crop `x,y,w,h`, the img is absolute with `max-width:none`, width `1200/w*100%`, left `-x/w*100%` and top `-y/h*100%`.
- **Rock 1 `.rk1`:** left 4%, top 13%, width 7.5vw, aspect-ratio 260/295; crop `30,200,260,295`; data x -.3, y -.6, depth 1.3.
- **Rock 3 `.rk3`:** left 80%, top 58%, width 14vw, aspect-ratio 265/270; crop `895,240,265,270`; data x 1, y .55, depth 1.8.
- **Bob animation:** `.bob` runs "bob" 7 s ease-in-out infinite alternate, from `translateY(-1.2%) rotate(-1.2deg)` to `translateY(1.6%) rotate(1.4deg)`. Rock 1 uses 6 s; rock 3 uses 8.5 s with a -3 s delay.
- **Fly past (per frame):**
  - `fp=seg(sp, .02, .2)`, `fe=fp²`.
  - Transform: `translate3d(x*fp*70 + sx*-24*d vw, y*fp*60 + sy*-16*d vh, 0) scale(1+fe*1.6*d)`.
  - Filter: `blur(fe*5*d px)`.
  - Hidden once fp reaches 1.

## 7. Hero (L0 and L1)

- **Headline block `.hero-copy`** (in L0): absolute, left and right 0, centred text.
  - A chip "Planet intelligence".
  - An `h1` holding one masked line "Measure the Living Planet".
    - h1 style: Inter Tight 500, line-height .92, letter-spacing -.045em, margin-top 18px, colour ink.
    - The line wrapper is `display:block; overflow:hidden; padding-bottom:.06em; white-space:nowrap`.
    - The inner span starts at `translateY(105%)` and animates "rise" to none over 1.1 s with `cubic-bezier(.2,.8,.2,1)`.
- **Placement (JS layoutHero; runs on load, on resize and after `document.fonts.ready`).** The island's fern tips must sit on the lower half of the letters at any viewport shape:
  1. `bw=W*1.06`, `bh=H*1.12`, `k=max(bw/1600, bh/900)`.
  2. `fernTop = -.09H + (bh - 900k)/2 + 245k + .06H` (fern tips are at y=245 in the 1600×900 frame, and the resting camera sits .06H lower).
  3. Font size `fs=min(104, 72k)` px. If the line is wider than 86% of the viewport, scale fs down to fit.
  4. Block top = `fernTop + .5*fs - blockHeight`.
  - Below 821px wide, clear these inline values, allow the line to wrap, and fall back to the CSS (top 12.5vh, size `clamp(44px,6vw,96px)`).
- **HUD** (in L1): absolute at left 53.5%, top 62%, sitting on the island.
  - A white 22px crosshair (two 1px lines) 44px to its left, at top 4px.
  - A chip "Biodiversity".
  - A `pre` in mono 11px, letter-spacing .12em, line-height 1.65, white with `text-shadow 0 1px 6px rgba(0,0,0,.35)`, margin-top 12px, reading `LAT  34.0922° N` / `LON 116.2432° W` / `ELEV 842 M`.
  - A thin corner-bracket frame around it: a 1px `rgba(255,255,255,.55)` border, offset -8px left and top, -14px right and -10px bottom, clip-pathed so only 14px corner ticks show.
- **Caption** (bottom-left, left and bottom 34px): 16px left padding with a 2px lime left border; mono 11.5px, line-height 1.75, letter-spacing .13em, uppercase, colour ink2. Text: "Real-time ecosystem insights. / Powered by science, blockchain, / and transparent data."
- **Scroll hint** (right 34px, bottom 36px): mono 11px, letter-spacing .16em, ink2, "SCROLL TO EXPLORE". It follows a 20px circle (1.3px border) holding a small chevron that nudges 2px down and back every 1.6 s.

## 8. Fog bank

This keeps the sky behind the left-hand copy clean by covering the distant left island.

- **Box:** absolute at left -8vw, top -6vh, 56vw × 60vh; hidden until needed.
- **Mask:** `radial-gradient(ellipse 52% 48% at 46% 46%, #000 44%, rgba(0,0,0,.7) 64%, transparent 100%)` (with a `-webkit-` prefix).
- **Three stacked layers:**
  - **f0:** `radial-gradient(60% 55% at 40% 45%, #d9dddd, #cfd4d4 60%, #c9cfcf)` with blur 10px. These are the sky's own sampled greys.
  - **f1:** inset -20%. An SVG data-URI fractal-noise texture (700×460, feTurbulence fractalNoise, baseFrequency `0.006 0.014`, 3 octaves, seed 4). A colour matrix maps it to grey `.74/.78/.79`, with alpha `1.4·R - .7`. Opacity .55, blur 14px. Animated "fogA" 26 s alternate to `translate3d(6%,3%,0) scale(1.08)`.
  - **f2:** inset -20%. The same kind of noise (baseFrequency `0.004 0.009`, 4 octaves, seed 11), mapped to light grey `.9/.92/.92` with alpha `1.6·R - .55`. Opacity .9, blur 8px. Animated "fogB" 19 s alternate to `translate3d(-7%,-2%,0) scale(1.12)`.
- **Per frame:**
  - `fg=ease(seg(sp, .38, .47))`, used for visibility and opacity.
  - Transform: `translate3d((fg-1)*18 + sx*-10 vw, sy*-6 px, 0)`, so it rolls in from the left.

## 9. Vision (L2)

- **Block:** centred at 50%/50% (translate -50%,-50%), width `min(820px,90vw)`, white, centred text.
- **Contents:**
  - A chip "Our vision".
  - An h2 with each word in its own inline-block span: "From Data Chaos to" / "Science-Backed," / "Actionable Insights" (line breaks after "to" and after "Science-Backed,").
    - h2 style: Inter Tight 500, `clamp(34px,4.6vw,70px)`, line-height 1, letter-spacing -.04em, margin 18px 0 20px.
    - Shadows: `0 2px 40px rgba(10,30,15,.55)` and `0 1px 3px rgba(10,30,15,.3)`.
  - A 16px paragraph (line-height 1.45, shadow `0 1px 14px rgba(10,30,15,.7)`): "A breakthrough in environmental measurement, / built for commercial use."
- **Per frame:**
  - `vIn=seg(sp,.16,.27)`, `vOut=seg(sp,.34,.42)`.
  - Each word i gets `k=clamp(vIn*1.6 - i*.08)`:
    - transform `translate3d(0, (1-k)*30 - vOut*60 px, 0)`
    - blur `(1-k)*12 + vOut*14 px`
    - opacity `k*(1-vOut)`
  - The chip and paragraph get opacity `clamp(vIn*2-.6)*(1-vOut)` and lift `-vOut*50px`.

## 10. Accounting and hotspots (L3)

- **Paragraph `.acct`:**
  - Position: left 34px, top 14vh, width `min(560px,86vw)`.
  - Type: ink, `clamp(20px,1.9vw,29px)`, line-height 1.16, letter-spacing -.02em, with a soft white halo `text-shadow:0 0 24px rgba(255,255,255,.8)`.
  - Text, split into word spans: "Our ecosystem-level accounting translates complex field science into verifiable, compliance-ready metrics — so you can drive measurable results, not just reports."
- **Four hotspots** (positions are relative to the stage):
  - left 12%, top 58%: "Soil carbon", value "+3.8 t/ha"
  - left 33%, top 41%: "Canopy moisture", value "71 % RH"
  - left 70%, top 66%: "Species index", value "214 taxa"
  - left 83%, top 47%: "Microclimate", value "14.2 °C"
- **Hotspot anatomy:**
  - **Dot:** 22px lime circle with a centred ink plus (two 10×1.4px bars). It pings with a box-shadow every 2.4 s: 0 → 14px transparent at 70%.
  - **Label:** a glass pill in mono 10.5px, letter-spacing .14em, uppercase, ink; padding 6px 9px, radius 4px, background `rgba(246,248,245,.72)`, backdrop blur 8px.
  - **Value:** sits in a hidden `em` (colour `#4f8a12`, max-height 0). It expands to 20px on hover or when the hotspot has the `.on` class (.45s).
  - **Interaction:** clicking toggles `.on` (one at a time). On hover the dot scales 1.15.
- **Per frame:**
  - `aIn=seg(sp,.45,.55)`, `aOut=seg(sp,.63,.68)`.
  - Word i of the paragraph gets `k=clamp(aIn*2.2 - i/count*1.2)`: opacity `(.15+.85k)*(1-aOut)`, blur `(1-k)*6 + aOut*10 px`.
  - Hotspot i gets `k=seg(sp, .49+i*.02, .53+i*.02)`: transform `translate3d(sx*-30px, sy*-20px, 0) scale(k*(1-aOut))`.

## 11. Station (L4)

- **Heading `.cred`:**
  - Position: left 34px, top 13vh, max-width 380px.
  - Type: ink, `clamp(22px,2vw,30px)`, line-height 1.08, letter-spacing -.025em, white halo shadow.
  - Above it, a lime mono label on its own line (`display:flex; width:max-content`, 10.5px, padding 4px 8px, radius 3px): "✕ Field station 07".
  - Heading text: "Scientific credibility for corporate climate action".
- **Carbon card:**
  - Box: left 38%, top 38vh, 250px wide, padding 18px, radius 10px, background `rgba(40,58,44,.32)`, border `1px rgba(255,255,255,.22)`, `backdrop-filter: blur(16px) saturate(1.2)`, white text.
  - Contents, top to bottom:
    - h4 "Accumulated carbon / balance" (15px, 500).
    - Mono 9.5px note at opacity .7: "Plot 07 · 12 months".
    - Big number (46px, 500, -.04em) counting 0 → 24, followed by a mono 10px "tCO₂e".
    - A lime tag "+2.6 tCO₂e" absolutely placed at right 16px, top 96px.
    - A 220×70 SVG sparkline: a lime 1.6px polyline `0,60 30,55 60,57 90,44 120,46 150,30 180,24 214,10`, white 2.4px dots at (90,44) and (150,30), and a lime 3.4px dot at (214,10).
    - A mono footer "Q1 · Q2 · Q3 · Q4".
- **Feature list `.feats`:**
  - Box: right 34px, top 30vh, width `min(400px,36vw)`, padding 6px 16px, radius 10px, background `rgba(246,248,245,.62)`, backdrop blur 14px.
  - Each row is a grid of `30px 1fr 16px` with an 8px gap: index (opacity .6), label, "→".
  - Row type: padding 11px 0, a 1px bottom rule `rgba(16,41,26,.14)` (none on the last row), mono 11px, letter-spacing .12em, uppercase.
  - Rows:
    - 01 Gold-standard observation system
    - 02 World-class atmospheric monitoring (AMRV)
    - 03 Integrated algorithmic processing
    - 04 Blockchain-secured traceability
    - 05 Built for scale and complexity
  - Hover (or `.on` after a click; one at a time): colour `#4f8a12`, 6px extra left padding, and the arrow moves 4px right (.3s).
- **Per frame:**
  - `sIn=seg(sp,.72,.82)`: the heading's opacity, rise of `(1-sIn)*30px` and blur of `(1-sIn)*8px`.
  - `cIn=ease(seg(sp,.74,.86))`: card opacity, and transform `translate3d(sx*-14px, (1-cIn)*60 + sy*-10 px, 0) rotateY(sx*8deg) rotateX(-sy*8deg)`.
  - Number = `round(24*seg(sp,.76,.9))`.
  - The sparkline's dashoffset goes from its full length to 0 over `seg(sp,.77,.92)`.
  - Row i: `k=ease(seg(sp,.76+i*.025,.82+i*.025))`, giving opacity k and transform `translateX((1-k)*40px)`.

## 12. Per-frame scroll controller

One rAF loop drives everything.

- **Helpers:** `seg(p,a,b)=clamp((p-a)/(b-a))`; `ease` is cubic in-out (`t<.5 ? 4t³ : 1-(-2t+2)³/2`).
- **Progress:**
  - Raw `p = clamp(-storyRect.top / (story.offsetHeight - innerHeight))`.
  - Smoothed `sp += (p-sp)*(1-.86^(dt/16.7))`, with dt capped at 64ms. Snap to p when within .0002.
- **Pointer:** `mx,my` = pointer position / viewport - .5. Smoothed `sx,sy` follow at 6% per frame.
- **Video:** `vp=ease(seg(sp,.05,.70))`, `want=round(vp*(NF-1))`, then drawWant.
- **Camera:** both `.cam` and `.camF` get `translate3d(-sx*18px, -sy*12 + (1-vp)*innerHeight*.06 px, 0) scale(1+.02*(1-vp))`.
- **Hand-off (no visible jump):**
  - `ho = shown<0 ? 0 : (shown===0 ? seg(sp,.06,.105) : 1)`.
  - The plate (high-res still) and the front cut-out both get opacity `1-ho` and become hidden at 0.
  - Because the eased scrub keeps the video parked on frame 0 until about sp .115, both high-res layers dissolve into the identical frame 0 while the headline is blurring out. The scrub only starts moving after that.
- **Hero copy:**
  - `h=seg(sp,.02,.1)`.
  - Headline block: transform `translate3d(-sx*10px, -h*80 - sy*6 px, 0) scale(1+h*.12)`, blur `h*14px`, opacity `1-h`.
  - HUD: `translate3d(sx*26px, sy*18 - h*40 px, 0)`, opacity `1-seg(sp,.02,.08)`.
  - Caption and hint: opacity `1-seg(sp,.01,.05)`.
  - L0 and L1 hide when h reaches 1.
- **Other layers:** set `visibility` hidden whenever their computed amount is 0.
- **Progress bar:** `scaleX(sp)`.

## 13. Solutions section

- **Panel `#sol`:**
  - position relative, z-index 5, margin-top **-30vh** (it slides up over the end of the pinned stage).
  - White background, radius 22px 22px 0 0, padding 70px 34px 90px, shadow `0 -30px 60px rgba(16,41,26,.12)`.
- **Head:** a flex row (space-between, aligned to the bottom, 40px gap, wraps).
  - Left: a chip "Our solutions" and an h2 "Validating what the ecosystem does naturally" (Inter Tight 500, `clamp(34px,3.9vw,58px)`, line-height 1, -.04em, max-width 640px, margin-top 20px).
  - Right: a 15px paragraph (max-width 360px, colour `#4a5a4f`): "Field sensors, atmospheric flux towers and satellite data fused into one auditable record — so every tonne you report can be traced back to the ground it came from."
- **Cards:** a three-column grid (14px gap, margin-top 54px), each card 440px tall, radius 12px, overflow hidden, base `#1b3122`, white text.
  - **Background:** an image div with `background-size:cover` that scales 1.07 on hover (1.2 s, `cubic-bezier(.2,.8,.2,1)`).
  - **Overlay:** `linear-gradient(180deg, rgba(10,25,15,.45), transparent 35%, transparent 55%, rgba(10,25,15,.75))`.
  - **Top row** (18px insets): a mono bracket label, and a 28px lime circle with "→" that rotates -45deg on hover.
  - **Bottom:** an h3 (25px, 500, -.03em, line-height 1.05) and a 13.5px paragraph hidden at max-height 0 that opens to 80px on hover (.6s).
  - **Tilt:** on pointermove each card gets `perspective(1000px) rotateY(x*6deg) rotateX(-y*6deg)`, where x and y are the pointer position in the card minus .5. Reset on leave.
  - **Card 1:** asset 5 at `background-position:22% 70%; background-size:260%`. Label "[Nature-based solutions]". Title "Forest & peatland / carbon projects". Body: "Continuous flux measurement replaces sampled estimates, so credits reflect what the land actually absorbs."
  - **Card 2:** asset 6 at `50% 50%`, size 190%. Label "[Supply chain solutions]". Title "Scope 3 sourcing / verification". Body: "Trace commodities to the plots that grew them, with deforestation-free evidence attached to every shipment."
  - **Card 3:** asset 5 at `62% 30%`, size 230%. Label "[Biodiversity credits]". Title "Living species / baselines". Body: "Acoustic and eDNA monitoring builds a measurable biodiversity baseline you can report against year over year."
- **Stats:** a four-column grid, margin-top 60px, top rule `1px #e0e5e0`, each cell padded 22px on top.
  - Numbers: 44px, 500, -.04em. Labels: mono 10.5px, .14em, uppercase, `#6a7a6f`.
  - Values: 1240 "Sensors deployed" (shown with a thousands comma), 38 "Countries monitored", 2.1 "Mt CO₂e verified" (1 decimal), 99.4 "% Data uptime" (1 decimal).
  - The first time the panel's top passes 60% of the viewport height, all four count up from 0 over 1.6 s with the cubic in-out ease.

## 14. Responsive (≤820px)

- Nav padding becomes 16px 18px; the menu is hidden.
- Rock widths: rk1 16vw; rk3 30vw at top 70%.
- The headline wraps.
- HUD moves to 50%/66%. Caption sits at left and right 18px, bottom 70px. Hint at right 18px, bottom 24px.
- Station:
  - Heading at left 18px, top 11vh, max-width 80vw.
  - Card at left 18px, bottom 6vh, 210px wide.
  - Feature list at right 18px, bottom 6vh, 45vw wide, 9.5px text, arrows hidden.
- Solutions: padding 50px 18px 70px, one-column cards 340px tall, two-column stats.





# Fernhollow — Night Flower Valley Hero (exact recreation prompt)

Give me a single-file, full-screen hero for a regenerative design studio called **Fernhollow**. It sits on top of an interactive 3D night valley of glowing flowers. A centred cream headline "Grown, not built." in tall condensed type sits over the valley, with a short caption, a round arrow button, a top nav and a sound toggle.

The valley is the 3D flower valley from gladeye.com, used with permission. It is not rebuilt. The page runs the original compiled engine: their webpack runtime and chunks, including three.js r154, the valley scene class, its shaders and its post-processing. It also loads their ten valley assets. The supplied **HTML Code** section contains everything inlined in one file: every script chunk, every asset as a base64 data URI, and both fonts. Use that file as the source of truth. The prompt below describes the interface layer and how the valley is started.

How the valley behaves (all from the original engine):
- **Flowers:** thousands of point-sprite flowers and leaves are scattered over a terrain map. Flowers bloom from small to full size as they approach the camera, and leaves grow in further back.
- **Camera path:** the camera flies along a path baked into `camera-path07.glb`. Wheel or touch moves along it through a virtual scroller (20× touch multiplier). When idle it drifts forward slowly by itself.
- **Mouse:** pushes every point on screen away from the cursor in screen space, with the strongest push close by. Points nearest the cursor glow, and the camera tilts slightly toward the mouse.
- **Effects:** bloom, a split-RGB noise pass, depth fog, light ray sprites, dust particles and a vignette that tightens as you move faster.
- **Hover transition:** `startHoverTransition()` eases the flight to a stop, disperses the flowers outward into floating glowing particles, and muffles the ambient sound through a low-pass filter. `stopHoverTransition()` reverses all of it.
- **Audio:** a looping ambient track through the three.js `AudioListener`. It starts muted and fades in and out when toggled.

---

## 1. Page basics

- Title: `Fernhollow`
- Meta description: `A regenerative design studio. Wander through a night valley of flowers that grows as you move.`
- Fonts: `https://fonts.googleapis.com/css2?family=Antonio:wght@400&family=Manrope:wght@400;500&display=swap`. Antonio is the headline face, and Manrope is used for everything else. The supplied file embeds both.
- Colours: black background, cream `#f5efe2` text, dark text `#151510` on the cream pill.
- Unit: `--u:min(calc(100vw/1600),calc(100vh/900))`, which becomes `1px` at 820px and below.
- `html` and `body` have overflow hidden. `#valley` is fixed full screen and holds `.js-canvas-container`, which the engine mounts its canvas into. The engine's debug panel (`.lil-gui`) is hidden.

## 2. Interface (fixed above the canvas, `pointer-events:none` except links and buttons)

- **Header,** padding 24u top and 44u sides: the wordmark `Fernhollow` at 26u, weight 500. On the right, `Work`, `About`, `Journal` at 14.5u uppercase with .16em tracking and 44u gap, then the cream pill `Let’s talk`, 46u tall with 26u side padding.
- **Hero,** centred horizontally and vertically (`top:50%`, `translateY(-46%)`):
  - `Grown, not built.` in Antonio 400 at 158u, line height .92, tracking -.012em, no wrapping.
  - `Rooted in nature.` / `Built for what’s next.` at 20u, line height 1.3, 48u below.
  - A 58u circle with a 1.5px cream border holding a right arrow, 34u below. It fills cream on hover.
- **Bottom right,** at 44u: `Scroll to wander` at 12.5u uppercase with .16em tracking, a 1px divider 26u tall, then a 28u speaker icon button. It shows a speaker with an X when muted and with waves when playing.
- **Loader:** a black full-screen cover with one pulsing 9u cream dot. It fades out over 1s when the engine reports it has loaded.
- **Interface reveal:** it starts at opacity 0 and fades in over 1.6s the first time the engine reports its intro has finished.

## 3. Starting the original engine

After all chunks have run:

```js
self.webpackChunk_N_E.push([[90001],{},function(r){window.__req=r}]);
__req(889);                                   // the valley module
const Valley=window.__GE.et(), audioStore=window.__GE.Y();
let introShown=false;
const valley=new Valley(document.getElementById('valley'),
  ()=>loader.classList.add('gone'),           // onLoaded
  ()=>{ if(!introShown){ introShown=true; ui.classList.add('on') } });  // onIntroDone, called every frame after the intro
audioStore().initAudio();
sound.onclick=()=>{ const s=audioStore(); if(!s.isInitialized) return; const muted=s.toggleMute(); sound.setAttribute('aria-pressed', String(!muted)) };
go.addEventListener('pointerenter',()=>valley.startHoverTransition());
go.addEventListener('pointerleave',()=>valley.stopHoverTransition());
```

The page chunk is patched with one line before its `var ew=e=>{` so the module exposes its classes: `window.__GE={et:()=>et,Y:()=>Y};`

In the single-file version, each `"valley/…"` asset path inside the page chunk is replaced by its data URI. The camera path GLB URI must include `name=camera-path.glb`, because the engine picks its loader from the text after the first dot.

## 4. Phones (820px and below)

Header padding is 18px, and the nav links are hidden so only the `Let’s talk` pill shows (40px tall, 12px text). The headline is `clamp(64px,19vw,96px)` and may wrap. The caption is 17px. `Scroll to wander` and the sound button are centred at the bottom, 30px up.

---

## Interface code

This is the interface page as served next to the original `_next/static/chunks/` and `valley/` files. The HTML Code section has the same page with all of them inlined.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fernhollow</title>
<meta name="description" content="A regenerative design studio. Wander through a night valley of flowers that grows as you move.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Antonio:wght@400&family=Manrope:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{--u:min(calc(100vw/1600),calc(100vh/900));--cream:#f5efe2}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;background:#000;overflow:hidden}
body{color:var(--cream);font-family:Manrope,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
#valley{position:fixed;inset:0}
.js-canvas-container{position:absolute;inset:0}
.js-canvas-container canvas{display:block;width:100%!important;height:100%!important}
.lil-gui{display:none!important}
.ui{position:fixed;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity 1.6s ease}
.ui.on{opacity:1}
.ui a,.ui button{pointer-events:auto}
header{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;padding:calc(24*var(--u)) calc(44*var(--u)) 0}
.logo{font-size:calc(26*var(--u));font-weight:500;letter-spacing:-.02em}
nav{display:flex;align-items:center;gap:calc(44*var(--u));font-size:calc(14.5*var(--u));font-weight:500;letter-spacing:.16em;text-transform:uppercase}
nav a:not(.pill){transition:opacity .2s}nav a:not(.pill):hover{opacity:.6}
.pill{display:inline-flex;align-items:center;height:calc(46*var(--u));padding:0 calc(26*var(--u));border-radius:99px;background:var(--cream);color:#151510;transition:transform .25s}
.pill:hover{transform:translateY(-1px)}
.hero{position:absolute;left:0;right:0;top:50%;transform:translateY(-46%);display:flex;flex-direction:column;align-items:center;text-align:center}
h1{font:400 calc(158*var(--u))/.92 Antonio,"Arial Narrow",sans-serif;letter-spacing:-.012em;white-space:nowrap}
.cap{margin-top:calc(48*var(--u));font-size:calc(20*var(--u));line-height:1.3}
.go{display:grid;place-items:center;margin-top:calc(34*var(--u));width:calc(58*var(--u));height:calc(58*var(--u));border:1.5px solid var(--cream);border-radius:50%;transition:background .3s,color .3s}
.go:hover{background:var(--cream);color:#151510}
.go svg{width:calc(22*var(--u));height:calc(22*var(--u));fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.corner{position:absolute;right:calc(44*var(--u));bottom:calc(44*var(--u));display:flex;align-items:center;gap:calc(18*var(--u));font-size:calc(12.5*var(--u));font-weight:500;letter-spacing:.16em;text-transform:uppercase}
.corner i{width:1px;height:calc(26*var(--u));background:rgba(245,239,226,.45)}
.sound{display:grid;place-items:center;width:calc(28*var(--u));height:calc(28*var(--u))}
.sound svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.sound .w{transition:opacity .3s}.sound[aria-pressed=false] .w{opacity:0}
.sound[aria-pressed=true] .x{opacity:0}
.loader{position:fixed;inset:0;z-index:3;display:grid;place-items:center;background:#000;transition:opacity 1s ease;pointer-events:none}
.loader.gone{opacity:0}
.loader span{width:calc(9*var(--u));height:calc(9*var(--u));min-width:6px;min-height:6px;border-radius:50%;background:var(--cream);animation:pulse 1.2s ease-in-out infinite}
@keyframes pulse{50%{transform:scale(.4);opacity:.4}}
a:focus-visible,button:focus-visible{outline:2px solid var(--cream);outline-offset:3px}
@media (max-width:820px){
  :root{--u:1px}
  header{padding:18px 18px 0}
  nav a:not(.pill){display:none}
  .pill{height:40px;padding:0 18px;font-size:12px}
  .hero{left:20px;right:20px}
  .corner{left:20px;justify-content:center}
  h1{font-size:clamp(64px,19vw,96px);white-space:normal}
  .cap{font-size:17px}
  .corner{right:20px;bottom:30px;font-size:11px}
}
@media (prefers-reduced-motion:reduce){.loader span{animation:none}}
</style>
</head>
<body>
<div id="valley" aria-hidden="true"><div class="js-canvas-container"></div></div>
<div class="ui" id="ui">
  <header>
    <a class="logo" href="#" aria-label="Fernhollow">Fernhollow</a>
    <nav aria-label="Main"><a href="#">Work</a><a href="#">About</a><a href="#">Journal</a><a class="pill" href="#">Let’s talk</a></nav>
  </header>
  <section class="hero">
    <h1>Grown, not built.</h1>
    <p class="cap">Rooted in nature.<br>Built for what’s next.</p>
    <a class="go" href="#" id="go" aria-label="See our work"><svg viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>
  </section>
  <div class="corner"><span>Scroll to wander</span><i></i>
    <button class="sound" id="sound" aria-pressed="false" aria-label="Ambient sound"><svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5Z"/><path class="w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="x" d="m16 10 4 4m0-4-4 4"/></svg></button>
  </div>
</div>
<div class="loader" id="loader"><span></span></div>
<script src="_next/static/chunks/webpack-a76c04a7ba9aa4ef.js"></script>
<script src="_next/static/chunks/fd9d1056-76aadce26f555392.js"></script>
<script src="_next/static/chunks/123-3b7f3df3cc5866d7.js"></script>
<script src="_next/static/chunks/450-96e2a31dde902aa5.js"></script>
<script src="_next/static/chunks/567-6466d5cc81546a43.js"></script>
<script src="_next/static/chunks/340-4c85e05b44fc7370.js"></script>
<script src="_next/static/chunks/15-91b52fecfdd8e21a.js"></script>
<script src="_next/static/chunks/780-35f43a00462f78e8.js"></script>
<script src="_next/static/chunks/419-c9aec889e32d9e7b.js"></script>
<script src="_next/static/chunks/131-8efcfd03f067c029.js"></script>
<script src="_next/static/chunks/app/layout-681f1a9fe4dd4628.js"></script>
<script src="_next/static/chunks/4b5b508e-6dceef0b9f02cb18.js"></script>
<script src="_next/static/chunks/8-5234b317a5794281.js"></script>
<script src="_next/static/chunks/785-3ec288b614fa287f.js"></script>
<script src="_next/static/chunks/b536a0f1-51636bd4ac051d8f.js"></script>
<script src="_next/static/chunks/596-40a806be0d0d2bb3.js"></script>
<script src="_next/static/chunks/app/page-4c279de0997d388f.js"></script>
<script>
// boot the original flower valley from its own bundle, outside of its React page
self.webpackChunk_N_E.push([[90001],{},function(r){window.__req=r}]);
__req(889);
const Valley=window.__GE.et(),audioStore=window.__GE.Y();
let introShown=false;
const valley=new Valley(document.getElementById('valley'),
  ()=>document.getElementById('loader').classList.add('gone'),
  ()=>{if(!introShown){introShown=true;document.getElementById('ui').classList.add('on')}});
audioStore().initAudio();
const sound=document.getElementById('sound');
sound.onclick=()=>{const s=audioStore();if(!s.isInitialized)return;const muted=s.toggleMute();sound.setAttribute('aria-pressed',String(!muted))};
// hovering the arrow eases the camera to a stop and muffles the sound, like the original call to action
const go=document.getElementById('go');
go.addEventListener('pointerenter',()=>valley.startHoverTransition());
go.addEventListener('pointerleave',()=>valley.stopHoverTransition());
</script>
</body>
</html>
```










# Mossline: Floating Moss Island Scroll Fly-In (exact recreation prompt)

Build a single-file landing page for **Mossline**, a fictional environmental-data company that measures ecosystems with field sensors. The page is one long pinned scroll story followed by a white solutions section.

The story has five beats:

1. **Hero:** a misty pale-grey sky with a huge floating rock island covered in moss and ferns, and the one-line headline "Measure the Living Planet". The island's ferns grow in front of the bottom of the headline letters.
2. **Fly-in:** scrolling scrubs a cinematic video in which the camera pushes into the island, glides over its mossy top and lands at eye level in a moss landscape facing a slim sensor mast. Two small floating rocks fly past the camera, and the vision statement resolves out of blur mid-flight.
3. **Landscape:** an accounting paragraph writes in word by word and four lime hotspots pop up on the moss. A fog bank rolls in from the left to keep the sky behind the text clean.
4. **Station:** a heading, a glass "Accumulated carbon balance" card with a count-up and a drawing sparkline, and a five-row feature list.
5. **Solutions:** a white rounded panel slides up with a heading, three tilting image cards and four count-up stats.

Use plain HTML, CSS and vanilla JS in one file, with no libraries. Every value below is exact. Reproduce every string, number, timing and URL as written.

---

## 1. Page basics

- `<html lang="en">`, title `Mossline — Measure the Living Planet`, viewport `width=device-width,initial-scale=1`, charset utf-8.
- **Fonts (Google Fonts):** `https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`, with preconnects to `https://fonts.googleapis.com` and `https://fonts.gstatic.com` (crossorigin). The standalone version embeds the five latin woff2 faces (Inter Tight 400/500/600, JetBrains Mono 400/500) as base64 `@font-face` rules instead of the link.
- **CSS variables on `:root`:**
  - `--ink:#10291a`, `--ink2:#2c4434`
  - `--mist:#e7ebe8`, `--paper:#f6f7f4`
  - `--lime:#c6f35c`, `--lime2:#a9dd3a`
  - `--glass:rgba(244,247,243,.16)`, `--line:rgba(255,255,255,.28)`
  - `--sans:"Inter Tight","Helvetica Neue",Arial,sans-serif`
  - `--mono:"JetBrains Mono",ui-monospace,Menlo,monospace`
- **Global reset and base:**
  - Universal `box-sizing:border-box;margin:0;padding:0`.
  - `html` and `body` background `var(--mist)`; body font `var(--sans)`, colour `var(--ink)`, `-webkit-font-smoothing:antialiased`, `overflow-x:hidden`.
  - Links inherit colour with no underline.
- **`.mono` utility:** mono font, uppercase, letter-spacing .14em, 11px.
- **`.chip`** (the lime tag used everywhere): inline-flex, centred, height 22px, padding 0 9px, background `--lime`, colour `--ink`, radius 3px, mono 10.5px, letter-spacing .16em, uppercase.

## 2. Assets (all URLs exact)

All images are Higgsfield results served through the images.higgs.ai proxy. The video is a direct CloudFront mp4.

1. **Fly-in video (Kling 4.0, 5.04 s, 24 fps, 121 frames, 1912×1080, no audio):**
   `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261106_025717_906b686d-9a9a-4dea-bab4-ae2454f8390e.mp4`
   Content: the camera starts on the floating moss island in the misty sky, pushes forward and descends over its mossy top through fog, and lands at eye level in a moss-and-fern landscape facing a slim grey sensor mast (white louvered sensor housings, small solar panel). Distant floating rocks hang in the haze behind.
2. **High-res hero still (GPT Image 2.5 recreation of video frame 0, 2688×1520):**
   `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_031618_8ce6dca1-972d-429d-8d13-bf0691c37848.png&w=2400&q=88`
3. **Transparent cut-out of that still (big island plus two small side rocks on transparency):**
   `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_031657_baaa3380-5ece-482a-a623-a1838fd7653c.png&w=2400&q=90`
4. **Floating rock sprite sheet (three mossy rocks in a row on transparency, treated as a 1200×678 coordinate frame):**
   `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025635_82593f6a-1cf7-41c1-94ac-96fb89ebfd1a.png&w=2400&q=85`
5. **Sensor-mast landscape still (used for two solution cards):**
   `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025630_9a37a1e0-2547-4973-8160-c75205993914.png&w=1400&q=82`
6. **Floating island in clouds still (used for the middle solution card):**
   `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025545_b003e5cc-e68f-4fee-b686-c217a5d81eea.png&w=1400&q=82`

## 3. Navigation (fixed)

- **Bar:** fixed to the top, z-index 50, a three-column grid (`1fr auto 1fr`), items centred, padding 22px 34px.
- **Logo (left):**
  - Flex with 9px gap; Inter Tight 600, 21px, letter-spacing -.02em; text "Mossline".
  - Icon: a 26×26 inline SVG on a 32×32 viewBox.
    - A hexagon filled with currentColor: path `M16 2l12 7v14l-12 7-12-7V9z`.
    - A lime `#c6f35c` leaf on top: path `M16 8c-4 4-5 9-1 16 1-5 4-9 8-11-3 0-5 1-7 3 0-3 0-5 0-8z`.
- **Menu (centre):**
  - Four links with a 30px gap: "Solutions", "Our tech", "Company", "Resources".
  - Each is mono 11.5px, letter-spacing .14em, uppercase, with a 7px gap before a chevron.
  - Chevron: a 6×6 box with 1.3px right and bottom borders in currentColor, `translateY(-2px) rotate(45deg)`.
  - Hover colour `--lime2`.
- **Right:**
  - "LET'S TALK" in mono 11.5px, letter-spacing .16em, with a 12px gap before a 20×20 lime square (radius 3px) holding "›" in ink.
  - On hover the square shifts 3px right (.3s transition).

## 4. Scroll story structure

- **`#story`:** position relative, height **640vh**.
- **Stage:** sticky at top 0, height 100vh, overflow hidden, background `#dfe3e0`. Inside it, in stacking order:
  1. **Camera box `.cam`:** absolute with inset `-9% -3% -3%` (it overhangs the top by 9% and the other sides by 3%), `will-change:transform`. It contains:
     - A `<canvas id="cv">`.
     - The high-res still (asset 2) as `<img class="plate">`, absolutely filling the box with `object-fit:cover`, stacked above the canvas.
     - A `.mist` div at inset -10% with two radial gradients: `40% 30% at 20% 80%` white .55 → transparent 70%, and `35% 25% at 85% 30%` white .4 → transparent 70%. It runs a "drift" animation (18 s ease-in-out infinite alternate) to `translate3d(4%,-2%,0)`.
  2. **Hidden `<video id="push">`:** asset 1, `muted playsinline preload="auto" crossorigin="anonymous"`, 2×2px, opacity 0, pointer-events none.
  3. **Fog bank `.fog`** (section 8).
  4. **Layer L0:** the hero headline block.
  5. **Front cut-out `.cam.camF`:** a second camera box with the same inset. It holds asset 3 as an `<img>` filling the box with `object-fit:cover`. A horizontal mask keeps only the big island: `linear-gradient(90deg, transparent 25%, #000 27.5%, #000 71.5%, transparent 74%)`, with a `-webkit-` prefix too. It starts `visibility:hidden` and has no pointer events.
  6. **Two floating rock sprites** (section 6).
  7. **Layers L1** (hero HUD, caption, scroll hint), **L2** (vision), **L3** (accounting and hotspots) and **L4** (station).
  8. **Progress bar `.prog`:** absolute, centred at bottom 22px, 120×2px, background `rgba(16,41,26,.18)`, radius 2px. Its inner bar is `--lime2` with left origin and `scaleX(progress)`.
- **Every `.layer`:** absolute inset 0, pointer-events none, with children re-enabled (`pointer-events:auto`).

## 5. Video frame cache and canvas scrubbing

The clip has only a couple of keyframes, so it is never seeked live. It plays once on load while every frame is cached as a JPEG blob, and the canvas then draws cached frames by scroll position.

- **Constants and state:** `FPS=24`. When the video reaches `loadeddata` (or immediately if `readyState>=2`):
  - `NF=max(2, round(duration*24))`, which is 121 here; `frames=new Array(NF)`.
  - An offscreen grab canvas of 1600×900.
- **Frame 0 first:** draw the video into the grab canvas immediately and `toBlob` it as `image/jpeg` quality .9 into `frames[0]`, then call drawWant. Playback callbacks can skip frame 0, and the hero hand-off depends on it.
- **With `requestVideoFrameCallback`:**
  - On each callback compute `i=min(NF-1, round(mediaTime*24))`.
  - If `i>0` and that frame isn't cached, draw the video into the grab canvas and store a JPEG blob at quality .86. If `i` is the wanted frame, call drawWant.
  - Re-register until the video ends. Start with `play()`.
- **Fallback (no rVFC):** step `currentTime=min(i/24, duration-.01)` for i=0…NF-1. On each `seeked`, grab the frame the same way and advance.
- **Canvas size:** the backing store is `canvas.clientWidth × canvas.clientHeight × min(devicePixelRatio, 1.5)`, recomputed on resize. This matches the canvas's CSS box exactly so the frame isn't stretched.
- **drawWant():**
  - If not busy, find the nearest cached frame to `want`, searching outward ±k.
  - If it differs from the one shown, `createImageBitmap(blob)` and draw it cover-fitted and centred into the canvas, using `max(cw/bw, ch/bh)` as the scale.
  - Record `shown`, close the bitmap, and repeat if the target has changed.
- **Expose** `window.__hero = { ready: () => cached >= NF-2, settled: () => !busy && nearest(want)===shown }` (used only by the recording script; omit it from the standalone).

## 6. Floating rock sprites

Each rock is cropped from the sprite sheet (asset 4) using a crop rectangle in the sheet's 1200×678 frame.

- **Markup:** `.rock` is `position:absolute; overflow:hidden`, with an inner `.bob` (absolute inset 0) holding an `<img>`.
- **Crop maths:** for a crop `x,y,w,h`, the img is absolute with `max-width:none`, width `1200/w*100%`, left `-x/w*100%` and top `-y/h*100%`.
- **Rock 1 `.rk1`:** left 4%, top 13%, width 7.5vw, aspect-ratio 260/295; crop `30,200,260,295`; data x -.3, y -.6, depth 1.3.
- **Rock 3 `.rk3`:** left 80%, top 58%, width 14vw, aspect-ratio 265/270; crop `895,240,265,270`; data x 1, y .55, depth 1.8.
- **Bob animation:** `.bob` runs "bob" 7 s ease-in-out infinite alternate, from `translateY(-1.2%) rotate(-1.2deg)` to `translateY(1.6%) rotate(1.4deg)`. Rock 1 uses 6 s; rock 3 uses 8.5 s with a -3 s delay.
- **Fly past (per frame):**
  - `fp=seg(sp, .02, .2)`, `fe=fp²`.
  - Transform: `translate3d(x*fp*70 + sx*-24*d vw, y*fp*60 + sy*-16*d vh, 0) scale(1+fe*1.6*d)`.
  - Filter: `blur(fe*5*d px)`.
  - Hidden once fp reaches 1.

## 7. Hero (L0 and L1)

- **Headline block `.hero-copy`** (in L0): absolute, left and right 0, centred text.
  - A chip "Planet intelligence".
  - An `h1` holding one masked line "Measure the Living Planet".
    - h1 style: Inter Tight 500, line-height .92, letter-spacing -.045em, margin-top 18px, colour ink.
    - The line wrapper is `display:block; overflow:hidden; padding-bottom:.06em; white-space:nowrap`.
    - The inner span starts at `translateY(105%)` and animates "rise" to none over 1.1 s with `cubic-bezier(.2,.8,.2,1)`.
- **Placement (JS layoutHero; runs on load, on resize and after `document.fonts.ready`).** The island's fern tips must sit on the lower half of the letters at any viewport shape:
  1. `bw=W*1.06`, `bh=H*1.12`, `k=max(bw/1600, bh/900)`.
  2. `fernTop = -.09H + (bh - 900k)/2 + 245k + .06H` (fern tips are at y=245 in the 1600×900 frame, and the resting camera sits .06H lower).
  3. Font size `fs=min(104, 72k)` px. If the line is wider than 86% of the viewport, scale fs down to fit.
  4. Block top = `fernTop + .5*fs - blockHeight`.
  - Below 821px wide, clear these inline values, allow the line to wrap, and fall back to the CSS (top 12.5vh, size `clamp(44px,6vw,96px)`).
- **HUD** (in L1): absolute at left 53.5%, top 62%, sitting on the island.
  - A white 22px crosshair (two 1px lines) 44px to its left, at top 4px.
  - A chip "Biodiversity".
  - A `pre` in mono 11px, letter-spacing .12em, line-height 1.65, white with `text-shadow 0 1px 6px rgba(0,0,0,.35)`, margin-top 12px, reading `LAT  34.0922° N` / `LON 116.2432° W` / `ELEV 842 M`.
  - A thin corner-bracket frame around it: a 1px `rgba(255,255,255,.55)` border, offset -8px left and top, -14px right and -10px bottom, clip-pathed so only 14px corner ticks show.
- **Caption** (bottom-left, left and bottom 34px): 16px left padding with a 2px lime left border; mono 11.5px, line-height 1.75, letter-spacing .13em, uppercase, colour ink2. Text: "Real-time ecosystem insights. / Powered by science, blockchain, / and transparent data."
- **Scroll hint** (right 34px, bottom 36px): mono 11px, letter-spacing .16em, ink2, "SCROLL TO EXPLORE". It follows a 20px circle (1.3px border) holding a small chevron that nudges 2px down and back every 1.6 s.

## 8. Fog bank

This keeps the sky behind the left-hand copy clean by covering the distant left island.

- **Box:** absolute at left -8vw, top -6vh, 56vw × 60vh; hidden until needed.
- **Mask:** `radial-gradient(ellipse 52% 48% at 46% 46%, #000 44%, rgba(0,0,0,.7) 64%, transparent 100%)` (with a `-webkit-` prefix).
- **Three stacked layers:**
  - **f0:** `radial-gradient(60% 55% at 40% 45%, #d9dddd, #cfd4d4 60%, #c9cfcf)` with blur 10px. These are the sky's own sampled greys.
  - **f1:** inset -20%. An SVG data-URI fractal-noise texture (700×460, feTurbulence fractalNoise, baseFrequency `0.006 0.014`, 3 octaves, seed 4). A colour matrix maps it to grey `.74/.78/.79`, with alpha `1.4·R - .7`. Opacity .55, blur 14px. Animated "fogA" 26 s alternate to `translate3d(6%,3%,0) scale(1.08)`.
  - **f2:** inset -20%. The same kind of noise (baseFrequency `0.004 0.009`, 4 octaves, seed 11), mapped to light grey `.9/.92/.92` with alpha `1.6·R - .55`. Opacity .9, blur 8px. Animated "fogB" 19 s alternate to `translate3d(-7%,-2%,0) scale(1.12)`.
- **Per frame:**
  - `fg=ease(seg(sp, .38, .47))`, used for visibility and opacity.
  - Transform: `translate3d((fg-1)*18 + sx*-10 vw, sy*-6 px, 0)`, so it rolls in from the left.

## 9. Vision (L2)

- **Block:** centred at 50%/50% (translate -50%,-50%), width `min(820px,90vw)`, white, centred text.
- **Contents:**
  - A chip "Our vision".
  - An h2 with each word in its own inline-block span: "From Data Chaos to" / "Science-Backed," / "Actionable Insights" (line breaks after "to" and after "Science-Backed,").
    - h2 style: Inter Tight 500, `clamp(34px,4.6vw,70px)`, line-height 1, letter-spacing -.04em, margin 18px 0 20px.
    - Shadows: `0 2px 40px rgba(10,30,15,.55)` and `0 1px 3px rgba(10,30,15,.3)`.
  - A 16px paragraph (line-height 1.45, shadow `0 1px 14px rgba(10,30,15,.7)`): "A breakthrough in environmental measurement, / built for commercial use."
- **Per frame:**
  - `vIn=seg(sp,.16,.27)`, `vOut=seg(sp,.34,.42)`.
  - Each word i gets `k=clamp(vIn*1.6 - i*.08)`:
    - transform `translate3d(0, (1-k)*30 - vOut*60 px, 0)`
    - blur `(1-k)*12 + vOut*14 px`
    - opacity `k*(1-vOut)`
  - The chip and paragraph get opacity `clamp(vIn*2-.6)*(1-vOut)` and lift `-vOut*50px`.

## 10. Accounting and hotspots (L3)

- **Paragraph `.acct`:**
  - Position: left 34px, top 14vh, width `min(560px,86vw)`.
  - Type: ink, `clamp(20px,1.9vw,29px)`, line-height 1.16, letter-spacing -.02em, with a soft white halo `text-shadow:0 0 24px rgba(255,255,255,.8)`.
  - Text, split into word spans: "Our ecosystem-level accounting translates complex field science into verifiable, compliance-ready metrics — so you can drive measurable results, not just reports."
- **Four hotspots** (positions are relative to the stage):
  - left 12%, top 58%: "Soil carbon", value "+3.8 t/ha"
  - left 33%, top 41%: "Canopy moisture", value "71 % RH"
  - left 70%, top 66%: "Species index", value "214 taxa"
  - left 83%, top 47%: "Microclimate", value "14.2 °C"
- **Hotspot anatomy:**
  - **Dot:** 22px lime circle with a centred ink plus (two 10×1.4px bars). It pings with a box-shadow every 2.4 s: 0 → 14px transparent at 70%.
  - **Label:** a glass pill in mono 10.5px, letter-spacing .14em, uppercase, ink; padding 6px 9px, radius 4px, background `rgba(246,248,245,.72)`, backdrop blur 8px.
  - **Value:** sits in a hidden `em` (colour `#4f8a12`, max-height 0). It expands to 20px on hover or when the hotspot has the `.on` class (.45s).
  - **Interaction:** clicking toggles `.on` (one at a time). On hover the dot scales 1.15.
- **Per frame:**
  - `aIn=seg(sp,.45,.55)`, `aOut=seg(sp,.63,.68)`.
  - Word i of the paragraph gets `k=clamp(aIn*2.2 - i/count*1.2)`: opacity `(.15+.85k)*(1-aOut)`, blur `(1-k)*6 + aOut*10 px`.
  - Hotspot i gets `k=seg(sp, .49+i*.02, .53+i*.02)`: transform `translate3d(sx*-30px, sy*-20px, 0) scale(k*(1-aOut))`.

## 11. Station (L4)

- **Heading `.cred`:**
  - Position: left 34px, top 13vh, max-width 380px.
  - Type: ink, `clamp(22px,2vw,30px)`, line-height 1.08, letter-spacing -.025em, white halo shadow.
  - Above it, a lime mono label on its own line (`display:flex; width:max-content`, 10.5px, padding 4px 8px, radius 3px): "✕ Field station 07".
  - Heading text: "Scientific credibility for corporate climate action".
- **Carbon card:**
  - Box: left 38%, top 38vh, 250px wide, padding 18px, radius 10px, background `rgba(40,58,44,.32)`, border `1px rgba(255,255,255,.22)`, `backdrop-filter: blur(16px) saturate(1.2)`, white text.
  - Contents, top to bottom:
    - h4 "Accumulated carbon / balance" (15px, 500).
    - Mono 9.5px note at opacity .7: "Plot 07 · 12 months".
    - Big number (46px, 500, -.04em) counting 0 → 24, followed by a mono 10px "tCO₂e".
    - A lime tag "+2.6 tCO₂e" absolutely placed at right 16px, top 96px.
    - A 220×70 SVG sparkline: a lime 1.6px polyline `0,60 30,55 60,57 90,44 120,46 150,30 180,24 214,10`, white 2.4px dots at (90,44) and (150,30), and a lime 3.4px dot at (214,10).
    - A mono footer "Q1 · Q2 · Q3 · Q4".
- **Feature list `.feats`:**
  - Box: right 34px, top 30vh, width `min(400px,36vw)`, padding 6px 16px, radius 10px, background `rgba(246,248,245,.62)`, backdrop blur 14px.
  - Each row is a grid of `30px 1fr 16px` with an 8px gap: index (opacity .6), label, "→".
  - Row type: padding 11px 0, a 1px bottom rule `rgba(16,41,26,.14)` (none on the last row), mono 11px, letter-spacing .12em, uppercase.
  - Rows:
    - 01 Gold-standard observation system
    - 02 World-class atmospheric monitoring (AMRV)
    - 03 Integrated algorithmic processing
    - 04 Blockchain-secured traceability
    - 05 Built for scale and complexity
  - Hover (or `.on` after a click; one at a time): colour `#4f8a12`, 6px extra left padding, and the arrow moves 4px right (.3s).
- **Per frame:**
  - `sIn=seg(sp,.72,.82)`: the heading's opacity, rise of `(1-sIn)*30px` and blur of `(1-sIn)*8px`.
  - `cIn=ease(seg(sp,.74,.86))`: card opacity, and transform `translate3d(sx*-14px, (1-cIn)*60 + sy*-10 px, 0) rotateY(sx*8deg) rotateX(-sy*8deg)`.
  - Number = `round(24*seg(sp,.76,.9))`.
  - The sparkline's dashoffset goes from its full length to 0 over `seg(sp,.77,.92)`.
  - Row i: `k=ease(seg(sp,.76+i*.025,.82+i*.025))`, giving opacity k and transform `translateX((1-k)*40px)`.

## 12. Per-frame scroll controller

One rAF loop drives everything.

- **Helpers:** `seg(p,a,b)=clamp((p-a)/(b-a))`; `ease` is cubic in-out (`t<.5 ? 4t³ : 1-(-2t+2)³/2`).
- **Progress:**
  - Raw `p = clamp(-storyRect.top / (story.offsetHeight - innerHeight))`.
  - Smoothed `sp += (p-sp)*(1-.86^(dt/16.7))`, with dt capped at 64ms. Snap to p when within .0002.
- **Pointer:** `mx,my` = pointer position / viewport - .5. Smoothed `sx,sy` follow at 6% per frame.
- **Video:** `vp=ease(seg(sp,.05,.70))`, `want=round(vp*(NF-1))`, then drawWant.
- **Camera:** both `.cam` and `.camF` get `translate3d(-sx*18px, -sy*12 + (1-vp)*innerHeight*.06 px, 0) scale(1+.02*(1-vp))`.
- **Hand-off (no visible jump):**
  - `ho = shown<0 ? 0 : (shown===0 ? seg(sp,.06,.105) : 1)`.
  - The plate (high-res still) and the front cut-out both get opacity `1-ho` and become hidden at 0.
  - Because the eased scrub keeps the video parked on frame 0 until about sp .115, both high-res layers dissolve into the identical frame 0 while the headline is blurring out. The scrub only starts moving after that.
- **Hero copy:**
  - `h=seg(sp,.02,.1)`.
  - Headline block: transform `translate3d(-sx*10px, -h*80 - sy*6 px, 0) scale(1+h*.12)`, blur `h*14px`, opacity `1-h`.
  - HUD: `translate3d(sx*26px, sy*18 - h*40 px, 0)`, opacity `1-seg(sp,.02,.08)`.
  - Caption and hint: opacity `1-seg(sp,.01,.05)`.
  - L0 and L1 hide when h reaches 1.
- **Other layers:** set `visibility` hidden whenever their computed amount is 0.
- **Progress bar:** `scaleX(sp)`.

## 13. Solutions section

- **Panel `#sol`:**
  - position relative, z-index 5, margin-top **-30vh** (it slides up over the end of the pinned stage).
  - White background, radius 22px 22px 0 0, padding 70px 34px 90px, shadow `0 -30px 60px rgba(16,41,26,.12)`.
- **Head:** a flex row (space-between, aligned to the bottom, 40px gap, wraps).
  - Left: a chip "Our solutions" and an h2 "Validating what the ecosystem does naturally" (Inter Tight 500, `clamp(34px,3.9vw,58px)`, line-height 1, -.04em, max-width 640px, margin-top 20px).
  - Right: a 15px paragraph (max-width 360px, colour `#4a5a4f`): "Field sensors, atmospheric flux towers and satellite data fused into one auditable record — so every tonne you report can be traced back to the ground it came from."
- **Cards:** a three-column grid (14px gap, margin-top 54px), each card 440px tall, radius 12px, overflow hidden, base `#1b3122`, white text.
  - **Background:** an image div with `background-size:cover` that scales 1.07 on hover (1.2 s, `cubic-bezier(.2,.8,.2,1)`).
  - **Overlay:** `linear-gradient(180deg, rgba(10,25,15,.45), transparent 35%, transparent 55%, rgba(10,25,15,.75))`.
  - **Top row** (18px insets): a mono bracket label, and a 28px lime circle with "→" that rotates -45deg on hover.
  - **Bottom:** an h3 (25px, 500, -.03em, line-height 1.05) and a 13.5px paragraph hidden at max-height 0 that opens to 80px on hover (.6s).
  - **Tilt:** on pointermove each card gets `perspective(1000px) rotateY(x*6deg) rotateX(-y*6deg)`, where x and y are the pointer position in the card minus .5. Reset on leave.
  - **Card 1:** asset 5 at `background-position:22% 70%; background-size:260%`. Label "[Nature-based solutions]". Title "Forest & peatland / carbon projects". Body: "Continuous flux measurement replaces sampled estimates, so credits reflect what the land actually absorbs."
  - **Card 2:** asset 6 at `50% 50%`, size 190%. Label "[Supply chain solutions]". Title "Scope 3 sourcing / verification". Body: "Trace commodities to the plots that grew them, with deforestation-free evidence attached to every shipment."
  - **Card 3:** asset 5 at `62% 30%`, size 230%. Label "[Biodiversity credits]". Title "Living species / baselines". Body: "Acoustic and eDNA monitoring builds a measurable biodiversity baseline you can report against year over year."
- **Stats:** a four-column grid, margin-top 60px, top rule `1px #e0e5e0`, each cell padded 22px on top.
  - Numbers: 44px, 500, -.04em. Labels: mono 10.5px, .14em, uppercase, `#6a7a6f`.
  - Values: 1240 "Sensors deployed" (shown with a thousands comma), 38 "Countries monitored", 2.1 "Mt CO₂e verified" (1 decimal), 99.4 "% Data uptime" (1 decimal).
  - The first time the panel's top passes 60% of the viewport height, all four count up from 0 over 1.6 s with the cubic in-out ease.

## 14. Responsive (≤820px)

- Nav padding becomes 16px 18px; the menu is hidden.
- Rock widths: rk1 16vw; rk3 30vw at top 70%.
- The headline wraps.
- HUD moves to 50%/66%. Caption sits at left and right 18px, bottom 70px. Hint at right 18px, bottom 24px.
- Station:
  - Heading at left 18px, top 11vh, max-width 80vw.
  - Card at left 18px, bottom 6vh, 210px wide.
  - Feature list at right 18px, bottom 6vh, 45vw wide, 9.5px text, arrows hidden.
- Solutions: padding 50px 18px 70px, one-column cards 340px tall, two-column stats.


# Noa Ellsworth — Sea Ring Portfolio: exact recreation prompt

Build a two-view, single-file portfolio site (one `index.html`, vanilla HTML/CSS/JS, no frameworks, no build step) for a fictional product engineer called **Noa Ellsworth**. View one, **Home**, is a full-screen stage: a serif sentence and three stats across the top, and below it a large rounded panel showing a looping video of a sunlit turquoise sea with white flowers, inside which a 3D cylindrical ring of 16 landscape website-preview video cards surrounds the viewer and spins with the wheel, drag and touch. View two, **Build**, is a rounded panel with the same sea video behind a centred two-line headline and a fill-in-the-blanks project brief card. A full-screen loader opens the site: the name "Noa." rises letter by letter, a percentage odometer counts up while the card posters load, the cards assemble into a small tilted ring, then the ring expands to wrap the viewer while the loader fades, the panel's clip closes to its rounded frame and "Noa." flies into the nav wordmark. Every value below is taken from the shipped source; reproduce it exactly.

---

## 1. Media (all remote, use these exact URLs)

Image proxy wrapper used for every still image: `https://images.higgs.ai/?default=1&output=webp&url=<URL-encoded source>&w=<width>&q=85`.

Base for generated media: `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/` (call it CF). Base for preview videos: `https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/` (call it R2).

| Asset | Source | Used as |
|---|---|---|
| Sea plate (still) | CF + `hf_20261111_224417_17e8d78c-9384-4a50-93b4-92510f1957db.png` (2688×1520, 16:9), through the proxy at w=2048 | Poster/fallback image of the scene on both views |
| Sea loop video | CF + `hf_20261111_232613_bf108dd9-dc98-4729-9163-748475f20b61.mp4` (1276×720, h264, 24 fps, 5.04 s, no audio; Kling 3 loop: waves rolling, sun glitter flickering, white flowers swaying; first frame = last frame) | Scene video on both views, played over the still |

The 16 ring cards, in this exact order (slot data). Poster = CF + `<poster id>.png` through the proxy at w=720. Video = R2 + path. Link = `https://motionsites.ai/?prompt=<slug>`. Ratio = native video width ÷ height.

| # | Title | Slug | Video path | Poster id | Native size | World |
|---|---|---|---|---|---|---|
| 01 | Look Circle | look-circle | aaaf/look-circle-hero.mp4 | hf_20261111_034848_928e6733-ce60-48f4-9a65-14dc76a1d74b | 1600×900 | brand |
| 02 | Video Studio | video-studio | aaaf/kolibrie-landing.mp4 | hf_20261110_232427_5e9a291a-5c3e-4f0e-9506-06fedc0020f4 | 1440×810 | build |
| 03 | Balloon Drop | balloon-drop | aaaf/balloon-drop-hero-edge.mp4 | hf_20261109_030427_0961b20a-ba6b-4094-8ea2-de5916dfa0b3 | 1600×900 | brand |
| 04 | Fox Couture | fox-couture | aaaf/fox-couture-hero.mp4 | hf_20261107_154307_13b28214-7ca8-4b2a-b8aa-a2f84e7cfcec | 1440×900 | brand |
| 05 | Laptop Portfolio | laptop-portfolio | aaaf/laptop-portfolio.mp4 | hf_20261111_030305_aa366bc0-85e3-4f61-82c1-cbf8ae8217a3 | 1440×810 | build |
| 06 | Ink Portfolio | ink-portfolio | aaaf/ink-portfolio.mp4 | hf_20261111_001348_8bc89068-e31a-4ccf-a6cb-893ff11c134f | 1440×810 | build |
| 07 | Clothing Rail | clothing-rail | aaaf/clothing-rail-hero.mp4 | hf_20261108_064619_5aab2bf3-3e14-41b3-9421-250f3c9eac47 | 1500×1000 | brand |
| 08 | Spin Product | spin-product | aaaf/spin-product-hero.mp4 | hf_20261107_113531_66f5b631-47f4-45da-8094-29dc04544d61 | 1500×1000 | brand |
| 09 | Sphere Gallery | sphere-gallery | aaaf/sphere-gallery.mp4 | hf_20261111_011719_6594eb98-1eff-4903-9888-f4617764070d | 1440×810 | learn |
| 10 | Video Editor | video-editor | aaaf/glaze-motion.mp4 | hf_20261110_223913_74dc89fd-5948-4da9-8749-3bcd3f40fd8d | 1440×810 | build |
| 11 | Card Story | card-story | aaaf/kinestra-card-story-v2.mp4 | hf_20261108_020030_b8d50a01-c927-44a4-ad51-ab48c283c9d5 | 1440×900 | learn |
| 12 | Year Recap | year-recap | aaaf/halftone-recap.mp4 | hf_20261107_001441_a517a376-cfaa-415e-95d8-ea8b61c1727c | 1440×900 | learn |
| 13 | Future Fashion | future-fashion | aaaf/orbe-future-mode.mp4 | hf_20261106_084953_1d74b316-6fa3-4558-a532-462e7ae8d559 | 1440×900 | brand |
| 14 | VHS Archive | vhs-archive | aaaf/vhs-arc-hero.mp4 | hf_20261105_045553_51e4ba42-a8a4-4702-ad5f-18c0e2a5ba85 | 1600×900 | learn |
| 15 | Moss Island | moss-island | aaaf/mossline-hero.mp4 | hf_20261106_032528_99eb9a00-a553-40b6-8b97-017e918971c6 | 1600×900 | build |
| 16 | Outfit Carousel | outfit-carousel | aaaf/try-the-look-hero.mp4 | hf_20261105_051536_4f458170-47a1-440e-a08c-8ed434394ce8 | 1600×900 | brand |

The three "worlds" (one per sentence choice) and their colours:

| World | Label | Colour (`--world`) | Text on it (`--on`) | Preview blurb |
|---|---|---|---|---|
| build | BUILD | #3AA8D0 | #04121A | Software for startups, from first sketch to a shipped product. |
| brand | BRAND | #EEF4F6 | #0A0E11 | Showreels and launch sites for labels that want to move. |
| learn | LEARN | #9ED8E4 | #0E2A3B | Free toolkits and breakdowns for learners, one site at a time. |
| ai (4th choice) | NOA'S ASSISTANT | marker #9ED8E4 with #0A0E11 text; preview card #05090C | white | Answers about projects, rates and timelines, in Noa's own words. |

## 2. Fonts

Load from Google Fonts or self-host the latin woff2 files (the shipped standalone embeds them as base64):

- **Newsreader**, variable, weight axis 300–500, normal style (`https://fonts.gstatic.com/s/newsreader/v26/cY9AfjOCX1hbuyalUrK4397yjA.woff2`). Serif for the wordmark, the sentence, stats numbers, card titles, preview text, headline, brief sentence and logos.
- **Geist Mono**, variable 100–900 (`https://fonts.gstatic.com/s/geistmono/v6/or3nQ6H-1_WfwkMZI_qYFrcdmg.woff2`). Nav links, labels, kickers, loader caption and odometer, card chips, send button.
- **Geist**, variable 100–900 (`https://fonts.gstatic.com/s/geist/v5/gyByhwUxId8gMEwcGFU.woff2`). Body default and small preview paragraph.

All with `font-display: swap`. Stacks: serif = "Newsreader", Georgia, serif; mono = "Geist Mono", ui-monospace, monospace; sans = "Geist", system-ui, sans-serif.

## 3. Head and tokens

- Title: `Noa Ellsworth | Product engineer, site builder, creator`. Meta description: "Noa Ellsworth builds software for startups, showreels for labels and free toolkits for learners. A ring of recent motion sites floating over a sunlit sea." Viewport `width=device-width, initial-scale=1`.
- Favicon: inline SVG data URI, 32×32 rounded square (rx 8) filled #0A0E11 with a Georgia "N." 17px in #EEF4F6 centred at y 22.
- **Dark mode.** `html { color-scheme: dark }`. Colour tokens: paper (page background) #0A0E11, paper-deep #111920, surface #141C22, ink (main text) #EEF4F6, ink-soft #9FB4BF, ink-muted #647C8A, line rgba(238,244,246,.14), accent (underlines, focus, links; "clay" token) #3AA8D0, button blue ("btn" token) #1E86AC (hover #2597C0), aqua ("sage" token) #9ED8E4, night #05090C, on-sky text #0E2A3B (used only where text sits directly on the bright sky image). The sea image and video are unchanged; only the UI around them is dark.
- Main ease: cubic-bezier(.22,1,.36,1).
- Grain: an inline SVG data URI, 160×160, `feTurbulence type=fractalNoise baseFrequency=.9 numOctaves=3 stitchTiles=stitch` on a full rect. Used twice: a fixed full-page overlay (`body::before`, inset −50%, opacity .045, blend mode screen, z 200, no pointer events) and inside each scene layer (see 6).
- Page: background paper, text ink, Geist, antialiased. `html, body { overflow-x: clip; max-width: 100% }` so nothing can ever create a horizontal scrollbar. While the Home view is shown the body is `overflow: hidden; overscroll-behavior: none; height: 100svh` (the wheel spins the ring instead of scrolling).

## 4. Scaling system

One design unit: `--u = min(100vw, 160svh) / 1440` (a 1440×900 frame). Every desktop measurement below is "N u" = N × --u. At ≤820 px the unit becomes `100vw / 390` and the phone rules in section 9 apply.

## 5. Nav (both views)

A 92u-tall flex row, space-between, padding 0 46u 0 45u, z 50.

- Left: the wordmark link "Noa Ellsworth." (href #home, goes to Home). Newsreader 40u, letter-spacing −0.02em, line-height 1. It is two inline-block spans: "Noa" (class wmFirst, the fly-in target) and "&nbsp;Ellsworth." (fades in).
- Right: "HOME / BUILD". Geist Mono 13u, letter-spacing .1em, uppercase, ink-soft, gap 10u between items; the "/" is ink-muted. Each link has 3px bottom padding and a 1.5px accent underline (scaleX 0 → 1 from the left, .5s main ease) shown on hover and on the current page (aria-current="page"), which is also ink coloured. Home is current on load.
- During the intro, everything except "Noa" is at opacity 0 and fades in over .9s when the intro ends; "Noa" is hidden until the flying loader name lands on it.

## 6. Home view (desktop 1440×900)

The stage is a flex column, height 100svh − 92u.

**6a. Top row.** Grid with columns `1fr auto`, column gap 40u, padding 8u 46u 26u 45u, z 4.

- Sentence (left): Newsreader 400, 45u, line-height 50u, letter-spacing −0.005em, max-width 800u, three lines with forced breaks: "I craft products for **startups**⁰¹," / "showreels for **labels**⁰² and free toolkits" / "for **learners**⁰³. Or just **chat with Noa**⁰⁴." Each plain word is wrapped in a word mask (inline-block, overflow hidden, 0.08em bottom padding offset by −0.08em margin) whose inner span starts at translateY(110%). The four bold items are "choices": inline, nowrap links (startups → Build view; the others stay on Home), each containing a marker (absolute, inset .1em −.12em −.02em, background = its world colour, scaleX 0 from the left), the masked words, an underline bar (absolute, bottom .02em, height max(2px, .05em), accent colour, scaleX 0 from the left), and a superscript number 01–04 (Newsreader, max(10px, .34em), vertical-align top, nudged up .05em, ink). Punctuation directly after a choice (",", ".") is placed inside that choice so it can never wrap to the start of the next line. Each word gets a stagger delay of 0.05 s + 0.035 s × its index across the whole sentence; underlines and superscripts reuse the index at that point.
- Stats (right): a definition list with a 1px line on its left and 39u left padding; three columns, each with 28u side padding (none on the outer edges) and 1px lines between them. Each column is number above label: number Newsreader 38u, line-height 1, letter-spacing −0.02em, tabular figures; label Geist Mono 12u, letter-spacing .14em, uppercase, ink-soft, 14u gap. Values: **11.4M+** PLAYS, **38.2K** COMMUNITY, **24.9K** MEMBERS. Each column starts at opacity 0 and translateY(14px) and fades up over .9 s main ease with delays .35 s, .45 s, .55 s.

**6b. World frame (the rounded scene panel).** Fills the rest of the stage: flex 1, margin 0 16u 22u, border-radius 22u, clip-path inset(0 round 22u), background paper-deep, isolation isolate. On a 1440×900 screen it runs from about y 255 to y 878. The clip-path animates over 1.1 s cubic-bezier(.5,0,.1,1). During the intro it carries an "open" state whose clip-path is a negative inset reaching the viewport edges (top/left/right/bottom distances measured in JS and set as --ft/--fl/--fr/--fb), with no rounding, so the forming ring is never clipped; at reveal the open state is removed and the clip shrinks to the rounded frame. While entering it has z 101 and a transparent background; once not open it is overflow hidden. Layers inside, back to front:

1. Scene layer (z 0, inset −4%, so it can drift with the pointer): the sea still (object-fit cover, object-position 50% 62%) and over it the sea loop video (same fit and position, muted, loop, playsinline, preload none, opacity 0 → 1 over .8 s once it fires "playing"). A grain overlay sits on top (inset −4%, opacity .07, a 0.9 s steps(5) jitter loop through translate (0,0) → (−3%,2%) → (2%,−3%) → (−1%,−2%) → (3%,1%) → (0,0)).
2. Back petals (z 1).
3. The ring wall (z 2), see 6c.
4. Mist layer (z 3): left/right −6%, bottom −4%, height 46%, two white radial gradients (60%×70% at 18% 100%, rgba(250,252,253,.78) fading by 70%; 55%×60% at 82% 100%, rgba(250,252,253,.7) by 72%) plus a linear gradient to top from rgba(246,250,251,.55) to transparent at 75%. It starts at opacity 0 and translateY(18%) and rises to opacity .92 over 1.6 s (opacity over .9 s) at reveal.
5. Front petals (z 3) and light motes (z 4).

The scene layers (sky, mist, both petal layers, motes) stay at opacity 0 until reveal and then fade in over .9 s.

**Petals** (same data as the reference): leaf-shaped spans (border-radius 80% 0, height = 0.62 × width, opacity .85, shadow 0 1px 3px rgba(14,42,59,.18)), colours alternating white #FFFFFF and pale aqua #D6EEF3. Each item is [left %, top %, width px, duration s, delay s, layer]: back layer — [4,14,9,29,0], [14,4,7,34,−12], [24,26,8,31,−21], [36,10,6,37,−5], [46,30,9,27,−16], [56,6,7,33,−27], [66,20,8,30,−9], [76,2,6,36,−24], [86,24,9,28,−3], [94,12,7,35,−18], [30,44,6,39,−31], [60,40,7,32,−13]; front layer — [10,50,14,23,−6], [40,62,12,26,−19], [70,56,16,21,−11], [88,46,13,24,−2], [52,70,11,28,−23]. Colours by list position: white, aqua, white, aqua… (the original alternation: back items 1,3,5,7,9,11 white, 2,4,6,8,10,12 aqua; front items aqua, white, white, aqua, aqua). Every third petal (index % 3 = 0 within its layer) uses the mirrored keyframes. Drift keyframes (linear, infinite): 0% opacity 0, translate(−6vw,−12vh) rotate 0; 8% opacity .85; 50% translate(14vw,18vh) rotate 260deg; 92% opacity .85; 100% opacity 0, translate(34vw,46vh) rotate 540deg. Mirrored: 0% (6vw,−12vh); 50% (−12vw,16vh) rotate −240deg; 100% (−28vw,44vh) rotate −500deg.

**Motes**: 14 round glows (radial-gradient white f2 → #bfeaf3 at 45% → transparent at 70%), items [left %, top %, size px, duration s, delay s]: [8,62,10,14,−2], [18,40,6,18,−9], [27,70,14,16,−5], [36,52,8,20,−13], [44,30,5,17,−3], [53,66,12,15,−11], [61,44,7,19,−7], [69,74,16,14,−1], [77,36,6,21,−15], [85,58,11,16,−8], [92,46,7,18,−4], [13,82,9,22,−17], [48,84,13,17,−6], [72,22,5,23,−19]. Keyframes ease-in-out infinite: 0% opacity 0 scale .6; 20% opacity .9; 50% opacity .55, translate(14px,−9vh) scale 1; 80% opacity .85; 100% opacity 0, translate(−6px,−20vh) scale .7.

**Pointer parallax**: on fine pointers only (and not with reduced motion), pointer x and y are mapped to −1…1 across the window and smoothed by a spring (stiffness 40, damping 18, mass 1). Each layer is translated by (−x × depth, −y × depth × 0.5) px with depths: scene 10, back petals 22, mist 34, motes 40, front petals 48. The Build panel's scene and petals use the same parallax.

**6c. The ring of cards.**

Structure: the wall fills the frame (cursor grab, touch-action pinch-zoom, no text selection). Inside it a "lens" box (absolute, inset −100vh 0, carries the CSS perspective) contains the ring centre: a zero-size element at 50%/50% with preserve-3d and transform translate(--intro-x, --intro-offset) rotateZ(--intro-roll) rotateX(--intro-tilt) scale3d(s, s, --intro-sz), where s = wall-scale × --intro-scale and wall-scale = 1.1 on desktop (0.9 when the viewport is ≤760px tall, 0.8 on phones).

Cards: 16 slots, one per site. Each card is an anchor (opens the motionsites link in a new tab), height 160 px and width 160 × the site's ratio (so 284 px for 16:9, 256 px for 16:10, 240 px for 3:2), positioned with its centre on the ring centre (top −80 px, left −width/2), preserve-3d, starting at opacity 0. Inside: a tilt wrapper (preserve-3d), a frame (inset −9px, 3px border in the world colour, radius 24px, glow 0 40px 80px −30px world colour, clip-path inset(0 100% 0 0 round 24px) that opens to full in .55 s on hover), and the face (radius 16px, overflow hidden, backface hidden, navy #0E2A3B fill, shadow 0 18px 36px −24px rgba(0,0,0,.45), and a reflection below it: `-webkit-box-reflect: below 10px linear-gradient(transparent 52%, rgba(255,255,255,.32))`). The face holds the poster image (cover), the preview video (cover, muted, loop, playsinline, preload none, opacity 0 → 1 over .4 s on "playing"), a chip at bottom-left (14px in, pill, rgba(0,0,0,.45) background, white Geist Mono 13px, a 6px dot in the world colour, text "No. 01" … "No. 16"; it fades out on hover), and a label bar (12px from left/right/bottom, padding 11px 14px, radius 12px, world colour background, `--on` text; contents: world label in Geist Mono 500 12px .12em tracking, the site title in Newsreader 22px truncated, and an "↗" that springs from translate(−6px,6px) to 0 over .5s cubic-bezier(.34,1.56,.64,1) with .15 s delay; the bar is revealed by clip-path from the left over .5 s with 50 ms delay on hover). A paper-coloured overlay on the face rises to opacity .6 on cards whose world is not the one currently focused by the sentence hover.

Slot → site mapping: slot e shows site `((e − a·16 + min(3, N−1)) mod N + N) mod N`, where a = floor((360e/16 + rotation + 180) / 360) and N = 16 (with exactly 16 sites this is a stable offset of 3; during the intro rotation is treated as 0). Slot angle: `angle(e) = ((((360e/16 + rotation + 180) mod 360) + 360) mod 360) − 180`.

Ring geometry for expansion e ∈ [0,1] (e = 0 small intro ring, e = 1 final ring):
- tilt = −22 × (1 − e) degrees
- radius = 460 + 1340 × e
- anchor = −radius × sin(tilt) + 460 × sin(−22°) × (1 − e)
- perspective = 1000 + (760 − 1000) × e (final camera distance 760)
- roll = −20 × (1 − e) degrees
- card scale = 0.52 + (2.3 − 0.52) × e²

Card placement for a slot with angle r and formation f ∈ [0,1]: n = ((r + 180) mod 360), a = n/360, i = clamp((f − 0.7a)/0.3, 0, 1), s = 1 − (1 − i)³, yaw l = −180 + n × s, effective radius c = radius − (1 − s) × a × 24, x = −sin(l) × c, z = −cos(l) × c, appear = min(1, 2.5 i). The card transform is translate3d(x, 0, z) rotateY(l deg) scale(card scale) and its opacity = appear. A card is hidden if z × cos(tilt) ≥ perspective − 70 (behind the camera), or, once the intro is complete, if |r| > 96°. If z > radius² / perspective, the face is flipped with rotateY(180deg).

Per-frame camera values (A = wall-scale × (fit + (1 − fit) × e), fit = min(1.05, (innerWidth − 32)/1240, 0.66 × innerHeight/800) ÷ wall-scale, introOff = 0.44 × innerHeight − frame centre y): --intro-offset = introOff × (1 − e) + anchor × A px; lens perspective = perspective × A px; lens perspective-origin = 50% calc(50% + introOff × (1 − e) px); --intro-tilt, --intro-roll in degrees; --intro-x = 160 × sin(roll) × A px; --intro-sz = A; --intro-scale = fit + (1 − fit) × e. (So during the intro the small ring sits centred at 44% of the viewport height, tilted and rolled, slightly to one side, and it grows into the frame.)

Rotation: a target value m and a displayed value g that follows m with a spring (stiffness 150, damping 27, mass 1). Every frame (frame factor k = dt in ms ÷ 16.67, capped at 3): an easing factor E moves toward 0.2 when the mouse is over a card (checked every third frame with elementFromPoint) and toward 1 otherwise, by min(1, 0.08 k) of the gap. If not dragging, not focused inside the wall and not reduced motion, m increases by 0.3 × E × k degrees once the intro is complete; during the intro by 0.3 × (0.5 + 0.5e) × clamp((78 − m)/20, 0, 1) × E × k (so it spins until about 78° and eases off).
- Wheel (window listener, non-passive, Home view only, ignored over inputs or with Ctrl/Meta; it always prevents page scroll): delta = the larger of deltaY/deltaX, ×16 for line mode or ×innerHeight for page mode, then m += 0.5 × clamp(delta, −480, 480). Only after the intro completes.
- Drag (mouse button 0 on the wall, after the intro): m = start m + 0.2 × (the larger-magnitude of dx, dy); moving more than 4 px marks it a drag, and a click right after a drag (within 50 ms) is cancelled; cursor shows "grabbing".
- Touch (one finger, not starting on a card or input): same 0.2 factor.
- With reduced motion the spring jumps straight to the target.
- Card hover tilt: on mouse move over a card, normalised x/y in −0.5…0.5 set targets rotateX = −20 × y, rotateY = 24 × x, translateZ = 45 px, each on its own spring (stiffness 180, damping 24); leaving resets them to 0. Applied to the tilt wrapper.
- Videos: a card's preview video plays only when formation > 0.5, |angle| ≤ 78°, the tab is visible, the Home view is shown and reduced motion is off; its src is set the first time it needs to play; it pauses otherwise. When a slot's site changes, the video is paused, its src removed and reloaded.

**6d. Sentence hover and preview card.** Only after the intro has entered. Hovering a choice marks it active and the sentence "hovering": all words drop to opacity .28 except the active choice, whose words turn the `--on` colour while its marker sweeps in (scaleX 0 → 1, .5 s main ease) behind it in the world colour. For build/brand/learn the stage gets a focus attribute that dims every card of another world (a page-black overlay to .6). A preview card follows the pointer: a fixed anchor translated to the pointer by springs (stiffness 260, damping 28, mass 0.6), holding a 260 px card (radius 16px, surface background #141C22, shadow 0 30px 60px −28px #000 and a 1px rgba(238,244,246,.1) ring), placed so it always stays fully on screen: by default its bottom-left corner sits 18 px right of and 22 px above the pointer; if there is not room above (it would come closer than 12 px to the top edge) it flips to 22 px below the pointer, and if there is not room on the right it flips to the left side (18 px gap); a 24 px hysteresis stops it flickering on the threshold, and the final position is clamped 12 px inside every viewport edge; its transform-origin follows the corner nearest the pointer; opacity 0/scale .85 → 1/1 (.25 s / .35 s). Its media area is 146 px tall, shows that site’s poster as its background (and as the video poster) straight away, and plays the first site of that world (Look Circle for brand, Video Studio for build, Sphere Gallery for learn); below it a meta block (12px padding 14px, 12px Geist, line-height 1.5): a Geist Mono 500 11px .1em line with an 8px world-coloured square, "BRAND · LOOK CIRCLE" style text, then the world blurb. For "chat with Noa" the card turns night (#05090C), the media hides, and it shows "Ask me anything" in Newsreader 28px white with a 2px aqua caret blinking every 1 s (step-end), label "NOA'S ASSISTANT", blurb in #9fb4bf. Leaving the sentence clears everything and pauses the preview video. Clicking "startups" opens the Build view.

## 7. Build view (desktop)

A flex column, min-height 100svh − 92u.

- Panel: margin −15u 22u 0 24u (it starts at about y 77), height 716u, radius 24u, clip-path inset(0 round 24u), overflow hidden, background paper-deep, flex column centred. Inside: the same scene layer (sea still + sea video, object-position 50% 70%, grain, parallax depth 10) and a back petal layer containing all 17 petals.
- Headline: two lines "I take startups" / "from sketch to ship.", centred, Newsreader weight 460, 88u, line-height 76u, letter-spacing −0.015em, colour #0E2A3B (dark navy: it sits directly on the bright sky, so it stays dark in dark mode for contrast), margin-top 86u. Each word is masked and rises from translateY(110%) over .8 s main ease with delay 0.15 s + 0.06 s × index when the view is entered. A visually hidden line reads "Build: software for startups".
- Brief card: margin-top 60u, width 542u, padding 28u 30u 25u, radius 16u, dark glass: surface #141C22 at 86% (color-mix) with 10px backdrop blur, shadow 0 40px 80px −40px rgba(0,0,0,.8) plus an inset 1px rgba(238,244,246,.08) ring; all its text uses the light ink tokens, column gap 14u. It fades up (opacity 0, translateY 16px → 0 over .9 s, delay .45 s). Contents:
  - Kicker "SHARE WHAT YOU'RE CREATING": Geist Mono 11u, .1em, uppercase, ink-soft.
  - Sentence in Newsreader 25.5u, line-height 41u, three lines on desktop: "I'm creating [a booking app for gyms]" / "for [coaches in Porto], and I want it" / "[in 6 weeks] by next May / when it's ready." The blanks are text inputs styled as underlines (width = characters × 0.5em, with 23 and 17 characters; 1.5px ink-muted bottom border that turns accent on focus; placeholder ink-muted). The timeline is a radiogroup of three buttons ("in 6 weeks" checked by default, "by next May", "when it's ready", with a space before the second and " / " before the third); each button is ink-muted with a button-blue (#1E86AC) highlight behind it (inset .12em −.1em .04em, radius .22em, scaleX 0 → 1 from the left over .5 s) shown on hover and when checked, which also turns its text white; clicking selects it.
  - Note "GOES TO ME@NOAELLSWORTH.COM. NOA REPLIES, ALWAYS." in the kicker style.
  - Actions row (gap 14u): two 44u round ghost buttons (inset 1px line ring, ink-soft icon 20u, ring 1.5px ink on hover) — an eight-ray asterisk ("Copy this brief": copies the composed sentence to the clipboard and shows "Brief copied" in accent mono 11u for 1.6 s) and a target/orbit icon ("Share this brief": the Web Share API, or copy as a fallback) — then the send button "Send to Noa ↗": 40u tall pill, padding 0 22u, button-blue #1E86AC background (hover #2597C0), white Geist Mono 13u. The button is magnetic: on mouse move it translates by 0.3 × the x offset and 0.4 × the y offset from its centre, resetting on leave. Submitting opens `mailto:me@noaellsworth.com` with subject "A new brief" and body "Hi Noa, I'm creating <what> for <who>, and I want it <when>. Could we talk?" (empty blanks fall back to their placeholders).
- Under the panel: "WORKED AT" kicker (padding 24u 53u 26u) and two wordmarks 48u apart, Newsreader 27u: a wave line icon + "Fernway" and a peak line icon + "Quill Labs" (icons 42u wide, ink-soft, 1.6px strokes). Fades up with .7 s delay.

## 8. Opening sequence (Home)

| Time | What happens |
|---|---|
| 0 | Full-screen loader (fixed, z 100, page-black #0A0E11 background, light #EEF4F6 text). Top-left (3.2vh, 4vw), "Noa." in Newsreader clamp(64px, 9vw, 150px), line-height .95, −0.03em: each letter is in a mask and rises from translateY(105%) rotate(8deg) to rest over 1 s main ease with delays 0.10 / 0.18 / 0.26 / 0.34 s. Bottom-right (4vh, 5vw): the caption types "LOADING SITES" one character every 45 ms starting at 350 ms (Geist Mono 12px, .14em, ink-soft); below it a three-digit odometer (Geist Mono clamp(80px, 12vw, 180px), −0.09em tracking, each digit a column of 0–9 that slides .7 s main ease; unused leading digits hidden) rises into its mask over .9 s with .2 s delay, followed by a small "%". Bottom-left: a 44px round skip button "↗". |
| 0–2.6 s | Formation goes 0 → 1 linearly over 2.6 s: cards sweep around the small tilted ring one after another (placement formula above) above the loader (the wall and frame are z 101 with the frame clip open and its scene layers hidden). Meanwhile the odometer counts to (posters loaded ÷ 16) × 100, each change tweened over .65 s main ease; a 9 s failsafe forces 100%. |
| reveal (formation done and all posters loaded) | The loader fades out over .9 s and is removed after 1 s; the odometer slides up out of its mask (.5 s, cubic-bezier(.6,0,.8,.4)); the frame drops its open clip and animates to the rounded frame (1.1 s); its scene layers fade in (.9 s) and the mist rises (1.6 s); expansion goes 0 → 1 over 1.9 s with cubic-bezier(.5,0,.15,1); the loader "Noa." flies to the nav's "Noa" over 1.3 s with cubic-bezier(.65,0,.35,1) (translate to the target's top-left and scale by the ratio of font sizes) while its "." fades out over .5 s; when it lands, the real wordmark and nav fade in and the flying copy is removed. |
| reveal + 1.05 s | The page is marked "entered": sentence words rise (staggered), underlines draw in (1 s, delayed .35 s after each word), superscripts fade in, stats fade up. |
| reveal + 1.9 s | Expansion complete: the ring becomes interactive (wheel, drag, hover), its slot mapping follows rotation, and the constant 0.3°/frame auto-spin starts. |

Escape, Tab or the skip button (1px rgba(238,244,246,.16) ring) jumps straight to the final state. With reduced motion, or when the page is opened directly on #build, the intro is skipped entirely.

## 9. Views and routing

The two views are sections with ids view-home and view-build (not "home"/"build", so the #build hash never scroll-jumps). Links carry data-go="home"/"build"; clicking one shows that view, hides the other, plays a .6 s opacity fade-in on the shown one, updates aria-current in the nav, pushes #home or #build to history (back/forward work), scrolls to top, re-runs the Build entrance when entering Build, and switches the sea video so only the visible view's video plays (it starts loading the first time its view is shown). Opening the URL with #build lands on Build.

## 10. Phone and tablet (≤ 820 px)

Unit becomes 100vw/390. Nav 64 px tall, padding 0 16px, wordmark 24px, links 11px with 7px gap. Home: top row becomes one column (14px row gap, padding 4px 16px 16px); the sentence is clamp(26px, 7.4vw, 32px) with line-height 1.12, the forced line breaks and superscripts are removed so it reflows naturally; stats lose the outer line, columns get 16px side padding and a 6px gap, numbers 26px, labels 10px. The frame gets margin 0 10px 10px and radius 20px; the ring's wall-scale is 0.8. Build: panel margin 0 10px, auto height with min-height 100svh − 170px, bottom padding 22px, radius 20px; headline 46px/42px with 34px top margin and 12px side padding; the brief is full width minus 24px, padding 20px 18px, radius 14px, gap 12px, kicker 10px, sentence 22px/36px with its desktop line breaks removed and blanks at 0.44em per character; ghost buttons 40px (18px icons); send 40px tall, 12px text, padding 0 18px, never wrapping; "worked at" padding 18px 20px 24px, wordmarks 22px with 34px icons and 28px gap. There is no horizontal scrolling at any width from 320 px up.

## 11. Reduced motion

`prefers-reduced-motion: reduce` hides the loader, stops the petals, motes and grain jitter, shows all text instantly with no transitions on masks, underlines, markers, frames or labels, keeps the scene as the still image (videos never play), keeps the ring static at its final shape, and makes wheel/drag move it directly without the spring. Changing the setting live re-applies this.

## 12. Acceptance checklist

- At 1440×900 after the intro: the sentence occupies three lines between about y 100 and y 225, the stats sit at the right behind a vertical line, the frame starts near y 255, and about seven landscape cards are visible in a gently curved row over the water with reflections, the outer ones larger and cut by the frame edge.
- The intro reads in order: name rises, count runs to 100, ring forms tilted above the loader, loader fades while the ring opens around you, the clip closes to the rounded frame and "Noa." lands in the nav.
- Wheel and drag spin the ring with spring easing; hovering a card slows the spin, tilts the card toward the cursor and reveals its frame and label; clicking opens the motionsites page.
- Hovering each sentence choice dims the rest, sweeps its marker, dims other worlds' cards and shows the matching preview; "chat with Noa" shows the dark assistant card.
- Build shows the centred headline, the brief with working blanks, radio chips, copy, share, magnetic send and mailto.
- The sea video loops on whichever view is showing; the still shows until it plays.
- No horizontal scrollbar at any size; layouts hold at 320, 390, 768, 1024×768 and 1440×900.




Build a single, standalone index.html landing page called "Melli — Master 3D Artistry". Everything (HTML, CSS, JS) lives in ONE file. No build step, no frameworks. Use three.js 0.160.0 via an import map. Reproduce EXACTLY the structure, copy, assets, CSS values, animations and the scroll-driven 3D honeybee described below.

=====================================================================
1. HEAD
=====================================================================
<meta charset="utf-8">, <meta name="viewport" content="width=device-width, initial-scale=1">
<title>Melli — Master 3D Artistry</title>
Fonts: preconnect to https://fonts.googleapis.com and https://fonts.gstatic.com (crossorigin), then load:
https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap
Whole site uses font-family: "Poppins", system-ui, sans-serif.

=====================================================================
2. ASSETS (use these exact CloudFront URLs)
=====================================================================
HERO_BG (soft lavender bokeh, CSS background):
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261016_130303_301c35dd-e2d1-4b40-a396-2b53f884d787.png
COSMOS (transparent PNG, purple dewy cosmos, hero bottom-left):
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132919_c994332b-7f9d-43b5-933d-1e94faa91dd4.png
HANGING COSMOS (transparent PNG, upside-down flower, section 01 top-left):
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132924_764b726d-d37a-44cc-8eba-662d823d9a4c.png
S2_BG (deep violet macro bokeh, CSS background):
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132814_c3d2b090-c27d-49d1-8107-66d0cfa216c2.png
IRIS PETAL (transparent PNG, section 02 bottom-right):
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132926_a7892ae5-8052-4e4b-96a8-ccbdcaaaa5ad.png
PASSION FLOWER (transparent PNG, section 03 left):
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132921_d71538ea-5066-4372-963a-2f2d6468374f.png
BEE_GLB (3D bumblebee body, NO wings, head points along the model's +Z axis):
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132918_e8364d8f-7df2-4788-a725-dec28ec19af8.glb
WING_TEX (single veined iridescent bee wing photographed on pure BLACK, 16:9, wing root at left edge, pointing right):
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132814_3a56ac14-47d8-4e49-a163-94234dea5639.png
All flower <img> tags use alt="".

=====================================================================
3. CSS (exact values)
=====================================================================
:root {
  --ink: #0d0b1a; --muted: #4a4568; --lilac: #e7e3fb; --num: #cfc6f6;
  --num-dark: rgba(214,203,255,.55); --violet: #5b3bd1; --pad: clamp(18px, 3.2vw, 46px);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: auto; }
body { font-family: Poppins; color: var(--ink); background: var(--lilac); overflow-x: hidden; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }

NAV (fixed):
.nav { position: fixed; z-index: 30; top:0; left:0; right:0; display:flex; align-items:center; padding: 18px var(--pad) 0; pointer-events:none; }  .nav > * { pointer-events:auto; }
.logo { 40x40, display:grid; place-items:center; margin-right: clamp(28px,5vw,66px); }  .logo svg { 38x38; transition: transform .6s cubic-bezier(.2,.8,.2,1); }  .logo:hover svg { rotate(90deg) }
.nav__links { display:flex; gap: clamp(22px,4.5vw,58px); font-size:15.5px; font-weight:400; }
.nav__links a { position:relative } with ::after underline: left:0; right:0; bottom:-3px; height:1.5px; background currentColor; transform scaleX(0) origin left; transition transform .35s ease; on hover scaleX(1).
.nav__cta { margin-left:auto; font-weight:600; font-size:16px; padding-right: clamp(0px,4vw,70px); }
.nav, .badge { transition: color .5s ease; }   body.on-dark .nav, body.on-dark .badge { color:#fff; }

BADGE (fixed bottom-right): position fixed; z-index 30; right var(--pad); bottom 22px; flex; align-items center; gap 8px; font-size 12.5px; font-weight 500; color #2b2550.  .badge b { font-weight:700; color: var(--violet) }  body.on-dark .badge b { color:#d9ccff }  .badge svg { 20x20 }

BEE CANVAS: #bee { position:fixed; inset:0; z-index:20; width:100%; height:100%; pointer-events:none; opacity:0; transition: opacity 1.2s ease; }  #bee.ready { opacity:1 }

SECTIONS: section { position:relative; min-height:100vh; height:100vh; overflow:hidden; }
.flower { position:absolute; pointer-events:none; user-select:none; will-change:transform; }

HERO:
.hero { background: #e4e0fa url(HERO_BG) center/cover no-repeat; overflow: visible; z-index: 3; }
.hero h1 { position:absolute; left:0; right:0; top:15.5vh; text-align:center; font-weight:800; font-size: clamp(42px, 6.25vw, 112px); line-height:1.04; letter-spacing:-.035em; color:var(--ink); text-shadow: 0 0 40px rgba(255,255,255,.35); will-change:transform; z-index:2; }
.hero h1 .line { display:block; overflow:hidden; padding-bottom:.06em; }
.hero h1 .line span { display:inline-block; transform: translateY(110%); }
.loaded .hero h1 .line span { animation: rise 1.1s cubic-bezier(.2,.8,.15,1) forwards; }
.hero h1 .line:nth-child(2) span { animation-delay: .12s; }
@keyframes rise { to { transform: translateY(0); } }
.hero__side { position:absolute; right: clamp(24px,6.5vw,120px); top:59vh; width: min(260px,80vw); z-index:2; opacity:0; }
.loaded .hero__side { animation: fade 1s .7s ease forwards; }
.hero__side p { font-size: clamp(15px,1.45vw,20px); line-height:1.32; color:var(--muted); font-weight:400; }
@keyframes fade { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:none } }
.join { display:inline-flex; align-items:center; gap:14px; margin-top:40px; font-weight:600; font-size: clamp(15px,1.4vw,19px); }
.join i { width:25px; height:32px; border:1.8px solid currentColor; border-radius:10px; display:grid; place-items:center; transition: transform .35s ease, background .35s; }  .join i svg { 9x9 }  .join:hover i { transform: translateX(4px) }
.hero .flower--cosmos { width: clamp(420px,64vw,1100px); left:-14vw; bottom:-24vw; transform-origin:60% 40%; filter: drop-shadow(0 30px 40px rgba(80,50,160,.18)); z-index:1; }

SHARED TYPE:
.num { font-weight:600; line-height:.8; letter-spacing:-.06em; font-size: clamp(110px,15vw,250px); color: var(--num); }
.title { font-weight:700; font-size: clamp(30px,3.4vw,56px); line-height:1.12; letter-spacing:-.02em; }
.copy { margin-top:22px; font-size: clamp(13.5px,1.05vw,16px); line-height:1.6; color:var(--muted); max-width:420px; }
.reveal { opacity:0; transform:translateY(40px); transition: opacity 1s ease, transform 1.1s cubic-bezier(.2,.8,.15,1); }
.in .reveal { opacity:1; transform:none; }  .in .reveal.d1 { transition-delay:.1s }  .in .reveal.d2 { transition-delay:.22s }  .in .reveal.d3 { transition-delay:.34s }

SECTION 01:
.s1 { background: linear-gradient(180deg, #e4e0fa 0%, #ece9fc 100%); z-index:2; }
.s1 .flower--hang { width: clamp(380px,46vw,820px); left:-9vw; top:-14vw; transform-origin:50% 0%; }
.s1 .num { position:absolute; left:6vw; top:50vh; }
.s1 .text { position:absolute; left:50vw; top:41vh; width: min(520px,44vw); }

SECTION 02 (dark):
.s2 { background: #3a1f8c url(S2_BG) center/cover no-repeat; color:#fff; z-index:3; }
.s2::before { content:""; position:absolute; inset:0; background: linear-gradient(90deg, rgba(25,10,70,.45) 0%, rgba(25,10,70,0) 55%); }
.s2 .num { color: var(--num-dark); position:relative; }
.s2 .text { position:absolute; left:6vw; top:22vh; width: min(500px,46vw); }
.s2 .title { margin-top:22px; }  .s2 .copy { color: rgba(240,234,255,.82); }
.s2 .flower--iris { width: clamp(380px,46vw,820px); right:-8vw; bottom:-20vw; transform-origin:30% 30%; filter: drop-shadow(0 40px 60px rgba(20,0,60,.45)); z-index:2; }

SECTION 03:
.s3 { background: linear-gradient(180deg, #ece9fc 0%, #e7e3fb 100%); z-index:1; }
.s3 .flower--passion { width: clamp(360px,42vw,760px); left:-10vw; top:6vh; transform-origin:40% 50%; }
.s3 .text { position:absolute; left:54vw; top:26vh; width: min(500px,40vw); }  .s3 .title { margin-top:24px; }

FOOTER:
.foot { background:#e7e3fb; height:100vh; z-index:1; }
.foot .brand { position:absolute; left:var(--pad); bottom:80px; }  .foot .brand strong { display:block; font-size: clamp(30px,3vw,46px); font-weight:700; letter-spacing:-.02em; }  .foot .brand span { font-size:14px; color:var(--muted); }
.foot .cols { position:absolute; right: calc(var(--pad) + 120px); bottom:80px; display:flex; gap:64px; font-size:14.5px; font-weight:500; }  .foot .cols a { display:block; line-height:1.9; }  .foot .cols a:hover { color: var(--violet); }
.foot .cta { position:absolute; left:50%; top:18vh; transform:translateX(-50%); text-align:center; }  .foot .cta .title { font-size: clamp(30px,3.6vw,60px); }

LOADER:
.loader { position:fixed; inset:0; z-index:50; background:var(--lilac); display:grid; place-items:center; transition: opacity .8s ease, visibility .8s; }  .loader.done { opacity:0; visibility:hidden; }
.loader svg { 46x46; animation: spin 1.6s linear infinite; }  @keyframes spin { to { transform: rotate(360deg) } }

MOBILE (@media (max-width: 760px)):
.nav__links { display:none }
.hero h1 { top:14vh }
.hero__side { top:auto; bottom:14vh; right:18px; width:62vw }
.hero .flower--cosmos { width:110vw; left:-38vw; bottom:-55vw }
.s1 .num { top:16vh; left:auto; right:6vw }
.s1 .text, .s3 .text { left:18px; right:18px; width:auto; top:auto; bottom:10vh }
.s2 .text { left:18px; right:18px; width:auto; top:14vh }
.s3 .flower--passion { width:90vw }
.foot .cols { right:18px; bottom:150px; gap:30px }
.foot .brand { bottom:150px }

=====================================================================
4. HTML BODY (exact order and copy)
=====================================================================
4-point star SVG path (used for logo and loader), viewBox "0 0 40 40":
M20 0c1.2 11.5 8.5 18.8 20 20-11.5 1.2-18.8 8.5-20 20-1.2-11.5-8.5-18.8-20-20C11.5 18.8 18.8 11.5 20 0z
Chevron SVG for .join buttons: viewBox "0 0 10 10", fill none, stroke currentColor, stroke-width 1.6, path "M3 1l4 4-4 4".

<div class="loader" id="loader"> star SVG with fill #0d0b1a </div>

<nav class="nav">
  <a class="logo" href="#top" aria-label="Home"> star SVG fill currentColor </a>
  <div class="nav__links"><a href="#about">Inside the class</a><a href="#contact">Ping us</a></div>
  <a class="nav__cta" href="#access">Buzz in!</a>
</nav>

<canvas id="bee"></canvas>

<main>
 <section class="hero" id="top" data-theme="light">
   <h1 data-speed="0.55"><span class="line"><span>Imagine your next site</span></span><span class="line"><span>built just like this</span></span></h1>
   <img class="flower flower--cosmos" data-speed="-0.25" data-rot="8" src="COSMOS">
   <div class="hero__side">
     <p>Master 3D animation in just three days with our newest program</p>
     <a class="join" href="#access"><i>chevron</i>Buzz in!</a>
   </div>
 </section>

 <section class="s1" id="about" data-theme="light">
   <img class="flower flower--hang" data-speed="0.35" data-rot="-6" src="HANGING COSMOS">
   <div class="num reveal">01</div>
   <div class="text">
     <h2 class="title reveal d1">Explore this<br>Universe of<br>3D Motion</h2>
     <p class="copy reveal d2">Every lesson is crafted by studio veterans to equip you with the newest methods and software in 3D animation. Whether you're just starting or already a pro, our program will sharpen your skills fast.</p>
   </div>
 </section>

 <section class="s2" id="access" data-theme="dark">
   <div class="text">
     <div class="num reveal">02</div>
     <h2 class="title reveal d1">Claim Early<br>Invite</h2>
     <p class="copy reveal d2">Get early entry to our all-new 3D animation lessons! Add your name to the waitlist and you'll be first to enroll with VIP pricing.</p>
   </div>
   <img class="flower flower--iris" data-speed="-0.3" data-rot="10" src="IRIS PETAL">
 </section>

 <section class="s3" data-theme="light">
   <img class="flower flower--passion" data-speed="-0.2" data-rot="-10" src="PASSION FLOWER">
   <div class="text">
     <div class="num reveal">03</div>
     <h2 class="title reveal d1">Study and<br>Build with Us!</h2>
     <p class="copy reveal d2">Become part of a lively hive of artists. Ship real work, get notes from expert mentors and see your concepts come alive in vivid 3D depth.</p>
   </div>
 </section>

 <section class="foot" id="contact" data-theme="light">
   <div class="cta"><h2 class="title reveal">Prepared to fly high?</h2><a class="join reveal d1" href="#access"><i>chevron</i>Buzz in!</a></div>
   <div class="brand reveal"><strong>Melli_Motion</strong><span>A 3D motion academy</span></div>
   <div class="cols reveal d1">
     <div><a href="#">YouTube</a><a href="#">LinkedIn</a><a href="#">Instagram</a></div>
     <div><a href="#">Facebook</a><a href="#">Dribbble</a></div>
   </div>
 </section>
</main>

<div class="badge">
  <svg viewBox="0 0 20 20" fill="currentColor"> four circles r=4.2 at (6,6), (14,6, opacity .75), (6,14, opacity .75), (14,14) </svg>
  Made by <b>Melli</b>
</div>

=====================================================================
5. JAVASCRIPT
=====================================================================
Import map:
{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
               "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/" } }
<script type="module"> imports THREE, GLTFLoader (three/addons/loaders/GLTFLoader.js), RoomEnvironment (three/addons/environments/RoomEnvironment.js).

5a. DOM scroll effects
- IntersectionObserver (threshold .3) on every main > section: add class "in" when it intersects (never removed). This triggers the .reveal fade-ups.
- On scroll (passive) and once at start, for every [data-speed] element: sec = closest section; p = -sec.getBoundingClientRect().top / innerHeight;
  el.style.transform = `translate3d(0, p*speed*innerHeightpx,0)rotate({p * rot}deg)` (rot = data-rot or 0). This gives the flowers/headline parallax and slow rotation.
- Nav theme: find the section whose rect spans y = innerHeight*0.06; toggle body.on-dark if its data-theme is "dark" (makes nav + badge white over section 02).

5b. Loader
- setTimeout 2500ms: add "done" to #loader and "loaded" to body (fallback so the page shows while the 19MB GLB streams).
- On GLB load success or error: same (add "done" + "loaded"); on success also add "ready" to canvas.

5c. three.js scene
- WebGLRenderer({ canvas:#bee, antialias:true, alpha:true }); pixelRatio min(devicePixelRatio,2); outputColorSpace SRGB; toneMapping ACESFilmic; exposure 1.15.
- scene.environment = PMREMGenerator.fromScene(new RoomEnvironment(), .04).texture.
- PerspectiveCamera(fov 30, near .1, far 100) at (0,0,10). Resize: renderer.setSize(innerWidth, innerHeight, false), update aspect.
- Lights: HemisphereLight(0xf2eeff, 0x7a62c9, 1.3); DirectionalLight(0xfff1d6, 2.6) at (3,5,6); DirectionalLight(0xc8b8ff, 2.2) at (-5,2,-4).
- Hierarchy: scene > flight (Group: world position, scale, yaw) > beeRoot (Group: roll/pitch) > holder (model) + wing groups. beeRoot frame: +X = head, +Y = up, +Z = bee's right side.

5d. Model load and normalisation
- Load BEE_GLB. For each mesh: frustumCulled=false, material.envMapIntensity=.7.
- holder = new Group; holder.add(model); model.rotation.set(0, Math.PI/2, 0) (turns head from +Z to +X).
- Box3 of holder → scale model by 1/max(size.x,size.y,size.z); recompute box; model.position.sub(box center); recompute box.
- Wing hinge anchor: x = box.min.x + (box.max.x-box.min.x)*0.66, y = box.max.y*0.86, z = (box.max.z-box.min.z)*0.05. Build the right side at that anchor, then the left side at the same anchor with scale.z = -1 (mirror).

5e. Procedural wings (the GLB has no wings)
- Wing texture: load WING_TEX into an Image (crossOrigin "anonymous"), draw into a 1024x576 canvas. For every pixel: l = (r*.3 + g*.59 + b*.11)/255; alpha = clamp((l - .035)*4.2, 0, 1)*255; then brighten r = min(255, r*1.5+30), g = min(255, g*1.5+30), b = min(255, b*1.5+40). putImageData; use it as a THREE.CanvasTexture (SRGB, set needsUpdate after processing).
- Material: MeshBasicMaterial({ map, transparent:true, opacity, side:DoubleSide, depthWrite:false, color:0xffffff, NormalBlending }).
- Geometry(span): PlaneGeometry(span, span*9/16); translate(span/2 - span*.03, 0, 0) (hinge at the root); rotateX(-PI/2) (flat); rotateY(-PI/2) (span points along +Z).
- Per side, two wings: forewing { span .72, sweep -.42, phase 0, lift .02 }, hindwing { span .52, sweep -.95, phase -.5, lift -.01 }.
  For each: sweep Group (rotation.y = sweep, position.y = lift). Inside it, three flap Groups, each with one mesh: [phase offset 0, opacity .95], [+.55, .28], [-.55, .28]. The two faint copies fake motion blur. Store each flap group with phase = wing phase + offset.

5f. Scroll-driven flight path
Keyframes, one per section (x/y in viewport units -1..1, s = size multiplier, yaw degrees where 0 = facing right, 180 = facing left, 90 = facing camera):
DESKTOP:
 hero   { x:-.03, y:-.12, s:1.00, yaw:150, pitch:6,  roll:-4 }
 01     { x:-.30, y:-.04, s:1.00, yaw:125, pitch:10, roll:6 }
 02     { x: .22, y:-.30, s:1.00, yaw:40,  pitch:-6, roll:-8 }
 03     { x:-.22, y: .02, s:0.96, yaw:160, pitch:8,  roll:4 }
 footer { x: .02, y:-.08, s:0.92, yaw:105, pitch:4,  roll:0 }
MOBILE (innerWidth < 760):
 { x:.05, y:-.02, s:.75, yaw:150, pitch:6, roll:-4 }
 { x:.10, y:.12,  s:.8,  yaw:125, pitch:10, roll:6 }
 { x:.15, y:-.20, s:.75, yaw:40,  pitch:-6, roll:-8 }
 { x:.25, y:.20,  s:.72, yaw:160, pitch:8, roll:4 }
 { x:0,   y:.1,   s:.7,  yaw:105, pitch:4, roll:0 }
ease(t) = t<.5 ? 4t³ : 1 - (-2t+2)³/2.  lerpAngle(a,b,t): d = ((b-a+540)%360)-180; return a + d*t.
targetAt(p) where p = scrollY/innerHeight (if not finite, p = 0); clamp p to [0, K.length-1]; i = min(K.length-2, floor(p)); f = p - i;
 t = ease(clamp((f - .12)/.76, 0, 1))   (holds still at each section, flies in between)
 dive = sin(t*PI) * -.22   (the bee drops down mid-transition, then glides back up)
 returns x = lerp, y = lerp + dive, s = lerp * (1 + sin(t*PI)*.12), yaw = lerpAngle, pitch/roll = lerp, moving = sin(t*PI).

5g. Animation loop (requestAnimationFrame)
- dt = min(clock.getDelta(), .05); t = elapsed time.
- Smooth follow: k = 1 - exp(-dt*3.2) for x, y, s, pitch, roll; yaw uses lerpAngle with 1 - exp(-dt*2.6). So the bee lags behind the scroll and flies to its spot.
- Velocity: vx, vy = change in cur.x / cur.y divided by dt.
- Mouse: track pointer in NDC (-1..1, y up); smoothed with 1 - exp(-dt*2).
- halfH = tan(fov/2)*camera.z; halfW = halfH*aspect; hover = sin(t*2.1)*.045 + sin(t*3.7)*.015.
- flight.position = ( cur.x*halfW + sin(t*1.3)*.04 + mouse.sx*.12,  cur.y*halfH + hover*halfH*.5 + mouse.sy*.08,  sin(t*.9)*.15 ).
- flight.scale = halfH*2*.30*cur.s (bee ≈ 30% of viewport height).
- flight.rotation.set(0, -(cur.yaw + mouse.sx*12) in radians, 0).
- pitch = cur.pitch - clamp(vy*22, -28, 28) + sin(t*2.1+1)*3 + mouse.sy*6;  roll = cur.roll + clamp(vx*18, -30, 30) + sin(t*1.7)*4;
  beeRoot.rotation.set(roll rad, 0, pitch rad, "YZX")  (nose down when diving, banks into turns).
- Wing beat: freq = 2π*(17 + moving*5); for each flap group: a = sin(t*freq + phase); rotation.x = -.25 + a*.95; rotation.y = a*.18.
- Render only once the GLB has loaded.

=====================================================================
6. RESULT
=====================================================================
A lavender, full-viewport scroll story: a hero with a giant black Poppins 800 headline that rises in, a dewy purple cosmos in the bottom-left corner, and a small paragraph + "Buzz in!" button on the right. A photoreal 3D bumblebee with flapping glassy wings hovers mid-screen and, as you scroll, dives and flies to a new spot in each section: beside "01 Explore this Universe of 3D Motion" (hanging cosmos top-left), down to the iris petal in the deep-violet "02 Claim Early Invite" section (nav turns white), over to the passion flower in "03 Study and Build with Us!", then front-and-centre in the footer ("Prepared to fly high?", Melli_Motion, social links). Flowers move at different scroll speeds and rotate slightly, section text fades up, the bee leans slightly toward the cursor, and on screens under 760px wide the layout and flight path switch to the mobile values above.




Prompt to recreate this landing page:

Build a single-page dark portfolio landing page using React + Vite + Tailwind CSS + TypeScript + GSAP + Framer Motion + hls.js.

---

## Global Design System

### Fonts
Google Fonts import: Inter (300–700) and Instrument Serif (italic, 400).
- --font-body: 'Inter', sans-serif → Tailwind font-body
- --font-display: 'Instrument Serif', serif → Tailwind font-display

### CSS Custom Properties (HSL, no hsl() wrapper — Tailwind adds it)
--bg: 0 0% 4%;
--surface: 0 0% 8%;
--text: 0 0% 96%;
--muted: 0 0% 53%;
--stroke: 0 0% 12%;
--accent: 0 0% 96%;

### Tailwind Custom Colors
bg: "hsl(var(--bg))",
surface: "hsl(var(--surface))",
"text-primary": "hsl(var(--text))",
muted: "hsl(var(--muted))",
stroke: "hsl(var(--stroke))",

### Accent Gradient
linear-gradient(90deg, #89AACC 0%, #4E85BF 100%) — used on logo ring, hover borders, progress bars. CSS utility class .accent-gradient.

### Custom Animations (in index.css)
- @keyframes scroll-down — translateY(-100%) → translateY(200%), 1.5s ease-in-out infinite
- @keyframes role-fade-in — opacity 0 + translateY(8px) → opacity 1 + translateY(0), 0.4s ease-out
- @keyframes gradient-shift — background-position 0% 50% → 100% 50% → 0% 50%, 6s ease infinite (for animated gradient borders)

### Forced dark theme — no light mode toggle. body gets bg-bg text-text-primary.

---

## Page Structure (Index.tsx)

{isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

---

## Section 1: Loading Screen

Full-screen overlay (fixed inset-0 z-[9999] bg-bg). Uses requestAnimationFrame counter from 000→100 over 2700ms.

- Top-left: "Portfolio" label — text-xs text-muted uppercase tracking-[0.3em]. Animates y:-20→0, opacity 0→1.
- Center: Rotating words ["Design", "Create", "Inspire"] cycling every 900ms. AnimatePresence mode="wait" with y:20→0→-20 transitions. text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/80.
- Bottom-right: Counter display — text-6xl md:text-8xl lg:text-9xl font-display text-text-primary tabular-nums. Shows String(count).padStart(3, "0").
- Bottom progress bar: h-[3px] bg-stroke/50, inner div with .accent-gradient, scaleX(count/100) transform, box-shadow: 0 0 8px rgba(137, 170, 204, 0.35).
- On complete (count reaches 100): 400ms delay then calls onComplete.

---

## Section 2: Hero

Full-viewport section with background HLS video and centered content.

### Background Video
- HLS source: https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8
- Uses hls.js — if Hls.isSupported(), create HLS instance; else if native HLS support, set video.src directly.
- Video: autoPlay muted loop playsInline, absolutely positioned and centered with min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2.
- Dark overlay: bg-black/20
- Bottom fade: h-48 bg-gradient-to-t from-bg to-transparent

### Navbar (fixed, floats at top center)
fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4.

Inner pill: inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2. Gets shadow-md shadow-black/10 when scrollY > 100.

Contents (left to right):
1. Logo: 9×9 circle with accent gradient border (reverses direction on hover). Inner bg-bg circle with "JA" in font-display italic text-[13px]. Scales 110% on hover.
2. Divider: w-px h-5 bg-stroke mx-1 (hidden on mobile)
3. Nav links: ["Home", "Work", "Resume"] — text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2. Active: text-text-primary bg-stroke/50. Inactive: text-muted hover:text-text-primary hover:bg-stroke/50.
4. Divider
5. "Say hi" button: Same size as nav links. On hover, shows accent gradient border behind (using absolute span with inset: -2px). Inner content wrapped in bg-surface rounded-full backdrop-blur-md. Includes "↗" arrow.

### Hero Content (centered, z-10)
- Eyebrow: text-xs text-muted uppercase tracking-[0.3em] mb-8 — "COLLECTION '26". Class blur-in.
- Name: text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6 — "Michael Smith". Class name-reveal.
- Role line: "A {role} lives in Chicago." — roles cycle every 2s through ["Creative", "Fullstack", "Founder", "Scholar"]. Role word uses font-display italic text-text-primary animate-role-fade-in inline-block with key={roleIndex} for re-triggering animation.
- Description: text-sm md:text-base text-muted max-w-md mb-12 — "Designing seamless digital interactions by focusing on the unique nuances which bring systems to life."
- CTA Buttons (inline-flex gap-4):
  - "See Works": Solid button. Default: bg-text-primary text-bg. Hover: bg-bg text-text-primary with accent gradient border ring.
  - "Reach out...": Outlined button. Default: border-2 border-stroke bg-bg text-text-primary. Hover: border-transparent with accent gradient border ring.
  - Both: rounded-full text-sm px-7 py-3.5 hover:scale-105.

### GSAP Entrance
Timeline with ease: "power3.out":
- .name-reveal: opacity 0→1, y 50→0, duration 1.2s, delay 0.1s
- .blur-in: opacity 0→1, filter blur(10px)→blur(0px), y 20→0, duration 1s, stagger 0.1, delay 0.3s

### Scroll Indicator
Bottom-center, text-xs text-muted uppercase tracking-[0.2em] "SCROLL" label above a w-px h-10 bg-stroke line with animated highlight using .animate-scroll-down.

---

## Section 3: Selected Works

bg-bg py-12 md:py-16. Inner: max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16.

### Header
Framer Motion whileInView — opacity 0→1, y 30→0, duration 1s, ease [0.25,0.1,0.25,1], viewport once margin "-100px".
- Eyebrow: w-8 h-px bg-stroke + "Selected Work" text-xs text-muted uppercase tracking-[0.3em]
- Heading: "Featured *projects*" — italic word in font-display italic
- Subtext: "A selection of projects I've worked on, from concept to launch."
- "View all work" button (desktop only, hidden md:inline-flex) — rounded-full with gradient hover border ring + right arrow

### Bento Grid
grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6. Column spans alternate: 7/5/5/7.

4 project cards with titles: Automotive Motion, Urban Architecture, Human Perspective, Brand Identity.

Each card: bg-surface border border-stroke rounded-3xl with aspect ratios. Contains:
- Background image with object-cover group-hover:scale-105
- Halftone overlay: radial-gradient(circle, #000 1px, transparent 1px) at 4×4px, opacity-20 mix-blend-multiply
- Hover: bg-bg/70 opacity-0→1 + backdrop-blur-lg
- Hover label: pill with animated gradient border, white bg, "View — *Title*" (title in font-display italic)

---

## Section 4: Journal

bg-bg py-16 md:py-24. Same header pattern (eyebrow + "Recent *thoughts*" + subtext + "View all" button).

4 journal entries displayed as horizontal pills (rounded-[40px] sm:rounded-full) with titles, images, read times, and dates.

Each entry: flex items-center gap-6 p-4 bg-surface/30 hover:bg-surface border border-stroke.

---

## Section 5: Explorations (Parallax Gallery)

min-h-[300vh] section for scroll-driven parallax.

### Layer 1: Pinned Center (z-10)
h-screen div pinned with GSAP ScrollTrigger.create({ pin: contentRef, pinSpacing: false }).
- Eyebrow: "Explorations"
- Heading: "Visual *playground*"
- Subtext + Dribbble button

### Layer 2: Parallax Columns (z-20, absolute)
grid grid-cols-2 gap-12 md:gap-40 inside max-w-[1400px].

6 items split into 2 columns with GSAP scroll-driven parallax movement.
Cards: aspect-square max-w-[320px], with rotation and lightbox on click.

---

## Section 6: Stats

bg-bg py-16 md:py-24. 3-column grid with stats: 20+ Years Experience, 95+ Projects Done, 200% Satisfied Clients.

---

## Section 7: Contact / Footer

bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden.

### Background Video
Same HLS source as hero, but flipped vertically (scale-y-[-1]). Heavier overlay: bg-black/60.

### GSAP Marquee
"BUILDING THE FUTURE • " repeated 10×. GSAP xPercent: -50, duration 40, ease "none", repeat -1.

### CTA
Email button: mailto:hello@michaelsmith.com with gradient hover border ring.

### Footer Bar
Social links [Twitter, LinkedIn, Dribbble, GitHub] + Green pulsing dot + "Available for projects"

---

## Dependencies
gsap, framer-motion, hls.js, react-router-dom, tailwindcss-animate

Add smooth scroll nav and page transitions.






# Myth Atlas ‚Äî Interactive 3D Creature Field Guide (exact recreation prompt)

Build a single-file, full-viewport web app called **Myth Atlas**: an interactive 3D field guide to creatures that never existed. It looks like a museum specimen plate on warm sandstone paper. A phoenix and a kraken sit in the centre as real textured 3D models you can drag, zoom and spin. A left sidebar, two specimen tabs, and a right catalogue card surround them. Clicking a tab flies one model out and springs the other in, while the card's copy swaps with a staggered rise. A sun button flips the whole page and the 3D lighting to a dark dusk mode.

Vanilla HTML, CSS and JS in one file, using Three.js r170 from a CDN import map. No frameworks and no build step. Reproduce every value, string, icon, URL and timing below exactly.

---

## 1. Head and external resources

- `<!DOCTYPE html>`, `lang="en"`, charset utf-8, viewport `width=device-width, initial-scale=1, viewport-fit=cover`.
- Title: `Myth Atlas ‚Äî Featured creatures`
- Meta description: `Turn a phoenix and a kraken in your hands. An interactive 3D field guide to creatures that never existed.`
- Preconnect to `https://fonts.googleapis.com` and `https://fonts.gstatic.com` (crossorigin).
- Fonts stylesheet, exactly:
  `https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,300;1,9..144,400&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- Import map:
  ```json
  { "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"
  } }
  ```
- Script is `type="module"` and imports: `THREE`; `GLTFLoader` from `three/addons/loaders/GLTFLoader.js`; `DRACOLoader` from `three/addons/loaders/DRACOLoader.js`; `MeshoptDecoder` from `three/addons/libs/meshopt_decoder.module.js`; `RoomEnvironment` from `three/addons/environments/RoomEnvironment.js`.
- Draco decoder path: `https://www.gstatic.com/draco/versioned/decoders/1.5.7/`

## 2. Assets (use exactly these URLs)

| Asset | URL |
|---|---|
| Phoenix image (thumbnail, featured card, close-up lens, fallback) | `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261031_020340_4815bb8d-68c3-48c4-ad05-6307d085e896.png&w=900&q=85` |
| Phoenix 3D model (GLB, ‚âà72 MB) | `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261031_015714_12c0e407-828a-4b1f-957c-2efe1fe83be1.glb` |
| Kraken image (same uses) | `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261031_020342_3e375b40-2c06-4189-995a-acbc21f06142.png&w=900&q=85` |
| Kraken 3D model (GLB, ‚âà60 MB) | `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261031_013537_0dc2c71f-4f11-4a86-ab93-91a59535d5b7.glb` |

No other images or media. All icons are inline SVG (section 9).

## 3. Design tokens

```css
:root {
  --bg:#ebe1cd; --panel:#f8f2e6; --line:#d6c9ae; --ink:#241c14; --muted:#7a6b58;
  --accent:#b4532a; --accent-ink:#ffffff; --accent-tint:#f3dfcd; --chip:#e4d8c2;
  --shadow:70,48,24;
  --serif:"Fraunces","Iowan Old Style",Georgia,serif;
  --sans:"Instrument Sans","Segoe UI",system-ui,sans-serif;
  --mono:"JetBrains Mono",ui-monospace,Menlo,monospace;
  --ease:cubic-bezier(.22,.8,.24,1);
}
.hero[data-light="dusk"] {
  --bg:#17120d; --panel:#211a13; --line:#3d3225; --ink:#f1e7d6; --muted:#a89880;
  --accent:#e08a4f; --accent-ink:#17120d; --accent-tint:#3b2415; --chip:#2d251b;
  --shadow:0,0,0;
}
```

Base: `*{box-sizing:border-box;margin:0}`. `html,body{height:100%}`. Body uses `--bg`, `--sans`, `--ink`, `overflow:hidden`, antialiased. Buttons reset (`font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0`). `:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:3px}`. `svg{display:block}`. Icon class `.ico`: 20√ó20, `fill:none; stroke:currentColor; stroke-width:1.5; stroke-linecap:round; stroke-linejoin:round; flex:none`.

Radii are small and archival: 3px almost everywhere.

## 4. Layout

`main.hero#hero[data-light="day"]`: `position:relative; height:100vh; height:100dvh; display:grid; grid-template-columns:196px minmax(0,1fr) clamp(300px,27vw,356px); overflow:hidden; background:var(--bg); transition: background-color .6s var(--ease), color .6s var(--ease)`.

`canvas#gl` is the first child: `position:absolute; inset:0; width/height:100%; z-index:5; pointer-events:none`. The canvas spans the **whole hero**, so a model flying out is never cropped by a column.

### 4.1 Sidebar `aside.side` (aria-label "Atlas sections")
- Flex column, padding `22px 12px 18px 24px`, `border-right:1px solid var(--line)`.
- `.brand`: "Myth Atlas" in serif 27px weight 400, letter-spacing ‚àí.02em, `font-variation-settings:"opsz" 48`, nowrap. Inside, a `small` block: "Cryptozoology ¬∑ Vol. I", mono 9.5px, letter-spacing .18em, uppercase, muted, margin-top 4px.
- `ul.nav`: `margin:20px 0 12px; display:grid; gap:2px; overflow:hidden`. Each button is full width, flex, gap 16px, padding 7px 10px, radius 3px, font-size 14px, line-height 1.15, `box-shadow:inset 2px 0 0 transparent`. Hover background `--chip`. `aria-current="page"` gets background `--accent-tint` and `box-shadow:inset 2px 0 0 var(--accent)`. Sub-labels are `small`: mono 10.5px, muted, margin-top 3px.
- Items in order (icon, label, sub-label): i-home Home ¬∑ i-star **Featured** (current) ¬∑ i-flame Fire birds "6 legends" ¬∑ i-wave Sea monsters "14 legends" ¬∑ i-claw Dragons "22 legends" ¬∑ i-skull Chimeras "9 legends" ¬∑ i-peak Giants "11 legends" ¬∑ i-mask Tricksters "8 legends".
- `.feature` card pinned to the bottom (`margin-top:auto`): background `--panel`, 1px line border, `border-left:3px solid var(--accent)`, radius 3px, padding `14px 14px 16px`. Contents:
  - `.eyebrow` "Featured creature": mono 9.5px, .2em tracking, uppercase, muted, weight 500.
  - `img#featImg`: 92√ó76, `object-fit:contain`, `margin:4px auto 2px`.
  - `h3#featTitle`: serif 18px weight 400, line-height 1.15, ‚àí.01em.
  - `p#featText`: 12px, line-height 1.4, muted, margin-top 6px.
  - `a[href="#detail"]` "Learn more" + i-arrow (14px): inline-flex, gap 6px, margin-top 10px, 12px, ink, underline offset 3px.

### 4.2 Centre `section.main`
Grid rows `auto minmax(0,1fr)`, padding `48px 18px 14px 26px`.

**Tabs** `.tabs#tabs` (role tablist, aria-label "Featured creatures"): flex, gap 10px. Generated from data. Each `.tab` (role tab, `id="tab-{id}"`, `data-no="01"`): width 130px, padding `8px 8px 11px`, grid centred, panel background, 1px line border, radius 3px, relative.
- `::before`: the `data-no` number at top-left (left 8px, top 6px), mono 9.5px, muted, .1em.
- `::after`: 2px accent bar along the bottom, `scaleX(0)` ‚Üí `scaleX(1)` when selected, .35s ease.
- `img` 58√ó52 contain. `b` name: serif 15.5px, margin-top 2px, ‚àí.01em. `i` latin: serif italic 12px, muted.
- Hover: `translateY(-2px)`, border `--muted`. Selected: border `--ink`.
- ArrowLeft/ArrowRight move focus and select, wrapping. Roving tabindex.

**Stage** `.stage#stage` (`tabindex="0"`, aria-label "3D creature model. Drag to rotate, scroll or pinch to zoom, double-click to reset."): relative, `touch-action:none; cursor:grab; user-select:none`, radius 3px. `.dragging` ‚Üí `cursor:grabbing`. Children in order:
- `.plate`: `position:absolute; inset:10px 0 24px; z-index:1`, containing four 14√ó14 `i` corner brackets drawn with 1px `--line` borders. They frame the stage like a plate in a book.
- `.ground`: contact shadow. `left:50%; bottom:15%; width:min(62%,460px); height:44px; translateX(-50%)`, `radial-gradient(closest-side, rgba(var(--shadow),.22), rgba(var(--shadow),0))`, transitions opacity .5s, transform .7s var(--ease). While `.stage.switching`: opacity 0, `translateX(-50%) scaleX(.4)`.
- `.fallback#fallback`: `inset:6% 10% 16%`, hidden, `background:center/contain no-repeat`. Shown with `.stage.failed`.
- `.loader#loader`: "Preparing the specimen‚Ä¶", centred mono 11px, .08em, uppercase, muted. `::before` is a 30px ring with 1px `--line` border and `--accent` top, spinning 1s linear. Fades by `.show`, .35s.
- `.hint`: top-right (right 4px, top 8px), z-index 6, i-hand 15px + "Drag to turn ¬∑ scroll to zoom", mono 10.5px, muted. Fades out on `.hero.touched` (.6s).
- `.rail` (toolbar, aria-label "Viewer tools"): left 0, vertically centred, grid gap 9px, z-index 6. 38√ó38 buttons, panel bg, line border, radius 3px, icons 17px. Hover border accent, active `scale(.92)`. `.on` = accent bg, accent-ink, accent border. Buttons: `#zoomIn` i-plus (starts `.on`), `#zoomOut` i-search, `#expand` i-expand, `#light` i-sun. Aria labels: "Zoom in", "Zoom out", "Expand viewer", "Switch to dusk lighting".
- `.turn`: `left:50%; bottom:46px`, centred, z-index 6, flex gap 2px, panel bg, line border, radius 3px, padding 3px 4px, mono 12px. Buttons 28px tall, min-width 32px, hover chip. `#turnL` i-ccw, `#turnFull` text "360¬∞", `#turnR` i-cw.
- `.scale#scale`: left 0, bottom 30px, mono 10px, muted, .08em. `::before` is a 72√ó6px scale bar with 1px muted borders and no top border, margin-bottom 4px. Text comes from data.
- `p.caption#caption`: absolute bottom 0, full width, centred, serif italic weight 300, `font-size:clamp(17px,1.65vw,22px)`, ‚àí.01em.

### 4.3 Right `section.info`
Grid rows `auto minmax(0,1fr)`, gap 16px, padding `13px 26px 14px 0`.

**Top bar** `.top`: flex, gap 10px.
- `label.search`: flex 1, height 32px, padding 0 12px, panel bg, line border, radius 3px, muted, gap 9px. i-search 15px, then a search input with placeholder "Search creatures, legends, or regions‚Ä¶", 11.5px. `:focus-within` border accent.
- `.iconbtn` (32px circle, hover chip): i-bell "Notifications". Then "Account" with `.avatar`: a 24px ink circle holding i-user 15px, stroke 1.8.

**Card** `.card`: panel bg, 1px line border, radius 3px, `box-shadow: inset 0 0 0 4px var(--panel), inset 0 0 0 5px var(--line)` (a double museum-plate rule), padding `26px 24px 20px`, `overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin`.

Inside, `article.detail#detail[aria-live="polite"]`, flex column, min-height 100%. Rows rendered from data, in this order, each with `style="--i:n"`:
0. `.eyebrow`: `{family} ¬∑ Specimen {no}`
1. `h1`: name in serif weight 300, `clamp(42px,4.4vw,58px)`, line-height .96, ‚àí.035em, margin-top 8px, `"opsz" 144`. Inside it `em`: latin, italic 300, block, `.36em`, letter-spacing 0, muted, margin-top 8px.
2. `.tags`: flex wrap, gap 8px, margin-top 16px. Each `span`: mono 10.5px, .04em, padding 5px 9px, radius 2px, 1px line border.
3. `p.lede`: 13.5px, line-height 1.55, margin-top 16px, `text-wrap:pretty`.
4. Era timeline `.era` (margin-top 14px, see 4.4).
5. `h2` "Field notes": mono 500 10px, .2em, uppercase, muted, margin-top 18px, padding-top 14px, border-top 1px line.
6. `dl.traits`: margin-top 10px, grid gap 9px. Each row is a flex baseline with gap 10px, 13px text: icon (18px, muted), `dt` muted with a dotted leader (`::after` flex 1, `border-bottom:1px dotted var(--line)`, margin 0 8px, translateY ‚àí3px), `dd` right-aligned weight 500.
7. `h2` "Haunts".
8. `.habitat`: flex, gap 16px, margin-top 12px, 13px: t-reed icon + habitat text.
9. `.closeup-wrap` (`margin-top:auto; padding-top:16px`) with `button.closeup#closeup` (`aria-pressed`): grid `76px 1fr 18px`, gap 14px, padding 10px, line border, radius 3px. `.lens` is 76√ó76, radius 2px, chip bg, the creature image as `background-size:520%`, `background-position` = data `lens`. Then `b` "Close-up Detail" (serif 18px) with `small` closeup text (11.5px, muted). Then i-chev 18px, rotated 180¬∞ when pressed (.3s). Hover or pressed: border accent, bg accent-tint.

Row animation: `.detail > *{animation:rise .6s var(--ease) both; animation-delay:calc(var(--i,0)*45ms)}` with `@keyframes rise{from{opacity:0;transform:translateY(12px)}}`. Leaving: `.detail.leaving > *{animation:sink .2s ease-in both;animation-delay:0s}` with `@keyframes sink{to{opacity:0;transform:translateY(-6px)}}`.

### 4.4 Era timeline
Span = ‚àí800 to 1900. `.bar`: relative grid `1300fr 1000fr 400fr`, height 6px, radius 2px. Three `b` segments in `--chip` with a 1px panel divider (outer corners rounded 2px). `u` marker: absolute, top ‚àí3px, height 12px, min-width 3px, accent, radius 1px, `left = pct(from)`, `width = max(.6, pct(to)‚àípct(from))` percent, `data-l` = eraLabel. `u::after` shows the label: absolute, right 0, top 15px, mono 9.5px, accent, nowrap, .04em. If `pct(from) < 50`, add class `l` so the label anchors left instead (`right:auto;left:0`). `.lab` below uses the same grid, margin-top 20px, mono 9px, .12em, uppercase, muted: Antiquity ¬∑ Medieval ¬∑ Modern.

### 4.5 Focus view
`.hero.focus`: `.side` fades and moves ‚àí24px X, `.info` fades and moves +24px X, `.tabs` fades and moves ‚àí16px Y, each `pointer-events:none`, all `.5s var(--ease)`. The stage measure becomes the entire hero, so the model glides to centre and grows. Escape closes it.

### 4.6 Responsive
- `max-width:1100px`: columns `minmax(0,1fr) clamp(280px,36vw,340px)`, `.side` hidden, `.main` padding-left 20px.
- `max-width:760px`: `.hero` flex column, `.info{display:contents}`. `.top` order 1, padding `10px 14px 0`, with `::before` "Myth Atlas" serif 21px, margin-right auto. `.search` collapses to a 32px circle, input hidden. `.main` order 2, flex 1, padding `10px 14px 6px`. Tabs gap 8px, `.tab` flex 1, grid `44px 1fr` with image spanning two rows (44√ó40), padding 6px 10px, b 15px, i 12px. Rail buttons 34px, gap 7px. `.turn` bottom 30px. Caption 15px. Hint hidden. Ground `bottom:17%; height:30px`. `.card` order 3, relative, z-index 7, `flex:0 0 auto; max-height:40dvh`, radius `10px 10px 0 0`, border-top only, no shadow, padding `14px 16px calc(14px + env(safe-area-inset-bottom))`, `transition: transform .5s var(--ease), background-color .6s`. `h1` 34px, margin-top 4px. Tags margin-top 10px. Lede margin-top 10px, 13px. h2 margin-top 12px, padding-top 10px. In focus: card absolute at the bottom, `translateY(105%)`; `.top` hidden.
- `max-height:620px and min-width:761px`: `.main` padding-top 16px, `.side` padding-top 14px, nav margin-top 12px, featured image and paragraph hidden.
- `prefers-reduced-motion`: all animation and transition durations .01s, delays 0. Idle motion off, `DUR = 1`, info swap instant.

## 5. Data (use verbatim; array is named `DINOS`)

```js
const DINOS = [
  {
    id: 'phoenix', no: 'MA-001', era: [-800, -430], eraLabel: 'Herodotus, 430 BC', scale: '1 m',
    name: 'Phoenix', latin: 'Phoenix ignis', family: 'Fire birds',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261031_020340_4815bb8d-68c3-48c4-ad05-6307d085e896.png&w=900&q=85',
    model: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261031_015714_12c0e407-828a-4b1f-957c-2efe1fe83be1.glb',
    yaw: 3.9, pitch: 0.1,
    tags: ['Immortal', 'Solitary', 'Fire-born'],
    lede: 'A bird the size of an eagle in crimson and gold, said to live five hundred years before building a nest of frankincense and myrrh, setting it alight and rising again from the ash. Herodotus heard the story in Egypt and admitted he did not quite believe it. Every age since has told it anyway.',
    traits: [
      ['t-wing', 'Wingspan', '4 m'],
      ['t-time', 'Lifespan', '500 years, then again'],
      ['t-diet', 'Diet', 'Frankincense and myrrh'],
      ['t-range', 'Reported', 'Heliopolis, Egypt'],
    ],
    habitat: 'Temple roofs, desert dawns and the pages of Herodotus.',
    caption: 'Burns once a lifetime. Never twice the same.',
    closeup: 'Each tail plume ends in a pale gold tip, the only part said to survive the fire.',
    lens: '55% 25%',
    feature: ['A fire you can outlive.', 'Crimson, gold and patient. The bird that refuses to end.'],
  },
  {
    id: 'kraken', no: 'MA-002', era: [1180, 1752], eraLabel: 'Pontoppidan, 1752', scale: '10 m',
    name: 'Kraken', latin: 'Architeuthis mythos', family: 'Sea monsters',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261031_020342_3e375b40-2c06-4189-995a-acbc21f06142.png&w=900&q=85',
    model: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261031_013537_0dc2c71f-4f11-4a86-ab93-91a59535d5b7.glb',
    yaw: 0.75, pitch: 0.12,
    tags: ['Abyssal', 'Ship-taker', 'Norse'],
    lede: 'Norwegian sailors described an island that was not there the day before, then the whirlpool it left when it sank. Bishop Pontoppidan wrote it up in 1752 as the largest creature in the world. The giant squid, hauled up a century later, turned out to be the smaller, truer version of the same story.',
    traits: [
      ['t-ruler', 'Length', 'A mile across, by oath'],
      ['t-depth', 'Depth', 'Norwegian Sea floor'],
      ['t-diet', 'Diet', 'Fish, whales and ships'],
      ['t-range', 'Reported', 'Off Bergen, Norway'],
    ],
    habitat: 'Cold deep water between Norway and Iceland.',
    caption: 'The island breathed, and the crew stopped rowing.',
    closeup: 'Suckers the width of a barrel lid, each ringed with a horn like a saw.',
    lens: '30% 45%',
    feature: ['An island with an appetite.', 'Eight arms, two tentacles and a thousand years of sailors‚Äô tales.'],
  },
];
```

## 6. Three.js scene

- Renderer: `{canvas, alpha:true, antialias:true, powerPreference:'high-performance'}`, pixel ratio `min(devicePixelRatio,2)`, `SRGBColorSpace`, `NeutralToneMapping`, exposure 1.05.
- `scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture`, `environmentIntensity = .95`.
- `PerspectiveCamera(26, 1, .1, 100)`.
- `key = DirectionalLight(0xfff4e2, 1.6)` at (2.5, 4, 5). `rim = DirectionalLight(0xbfd8ff, .5)` at (‚àí4, 2, ‚àí3).
- Light presets:
  ```js
  day:  { env:.95, key:1.6, rim:.5, keyColor:0xfff4e2, exposure:1.05 }
  dusk: { env:.28, key:2.6, rim:1.9, keyColor:0xffc98a, exposure:1.0 }
  ```
- One rig per creature: `pivot` (slide, scale, sway) > `spin` (free rotation from the hand) > `holder` > `model`. `home` quaternion = `Euler(pitch, yaw, 0, 'YXZ')`, applied to `spin`.
- Loading: `GLTFLoader` with `DRACOLoader` and `MeshoptDecoder`. Compute the bounding sphere, subtract its centre from `model.position`, wrap in `holder` scaled `1/radius` so every model has radius 1. Each mesh: `frustumCulled=false`, `map.anisotropy = max`, `envMapIntensity = 1`. On failure log, set `rig.failed` and show `.fallback`. Each model loads once (cache the promise).

### Camera placement (critical)
The canvas spans the hero while the model is centred on the stage. Do this with a shifted principal point, not by moving the canvas:
```js
// measure(): s = focus ? heroRect : stageRect
goal.cx = s.left - h.left + s.width/2;
goal.cy = s.top - h.top + s.height * (focus ? .5 : .44);
goal.px = Math.min(s.width*.5, s.height*.6) * 1.16;   // pixels per world unit
goal.sw = s.width;
renderer.setSize(W, H, false); camera.aspect = W/H;
// every frame:
camera.position.z = H / (2*Math.tan(degToRad(26/2)) * view.px * zoom);
camera.setViewOffset(W, H, W/2 - view.cx, H/2 - view.cy, W, H);
```
`view` eases toward `goal` at rate 7. First measure snaps. ResizeObservers on hero and stage, plus `orientationchange`.

## 7. Interaction

All easing below uses `f(rate) = 1 - exp(-dt*rate)`, with `dt` capped at .05s.

- **Drag:** pointer capture on stage (ignore buttons). `k = PI / max(260, view.px*1.6)`, about half a turn per model width. `vel = delta*k`. `turnBy` premultiplies `spin.quaternion` by a Y-axis rotation then an X-axis rotation (world axes). Adds `.dragging`, clears `yawQueue`.
- **Inertia:** when released, keep applying `vel`, decaying by `exp(-dt*4.5)`.
- **Zoom:** `zoom` eases to `zoomGoal` at rate 6, clamped .55‚Äì3.4. Wheel: `zoomGoal*exp(-deltaY*(ctrlKey ? .01 : .0016))`, non-passive `preventDefault`. Two-finger pinch scales by the distance ratio. Rail buttons multiply or divide by 1.35. `#zoomIn.on` when `zoomGoal>=1`, `#zoomOut.on` otherwise. `#closeup` `aria-pressed` = `zoomGoal>2.2`.
- **Turn buttons:** `yawQueue` ¬±œÄ/2, 360¬∞ adds 2œÄ. Consumed with `step = yawQueue*f(4.2)`.
- **Double-click / key 0:** reset. `homing` slerps `spin` to `home` at rate 6 until within .002 rad; `setZoom(1)`.
- **Keyboard on stage:** arrows turn ¬±.18 rad; `+`/`=` zoom √ó1.2; `-` zoom √∑1.2.
- **Close-up button:** toggles zoom 2.6 ‚Üî 1.
- **Expand:** toggles `.focus`, `.on`, aria-pressed and aria-label ("Close expanded viewer" / "Expand viewer"), then calls `measure()`.
- **Light button:** toggles `data-light` day/dusk, `document.body.style.background = dusk ? '#14170f' : ''`, `.on`, aria-pressed and aria-label ("Switch to daylight" / "Switch to dusk lighting"). All light values ease at rate 4, key colour via `lerp`.
- Any interaction calls `touched()`: records `lastTouch`, cancels homing, adds `.hero.touched`.

## 8. Tab switch and idle life

`select(i)`:
1. Ignore if already active. `dir = sign(i - from)`. Update `aria-selected` and tabindex.
2. `paintInfo(i)`: add `.leaving`, then after 200ms fill the card, caption, scale text, featured card and fallback image, and reset card scroll.
3. Add `.stage.switching`, clear velocity and queue, `setZoom(1)`.
4. `anim = {from, to:-1, dir, t0:now}`: the old model leaves at once. If the new one isn't loaded, show the loader and await it. Bail if the user moved on.
5. Reset `spin` to `home`, set `anim.to = i` and `t1 = now`, remove `.switching`.

Timing with `DUR = 780`ms; `inCubic(t)=t¬≥`, `outCubic(t)=1-(1-t)¬≥`, `outBack(t)=1+2.2(t-1)¬≥+1.2(t-1)¬≤`, `slide = goal.sw*.95/view.px` world units:
- **Outgoing** over `DUR*.6`, `e=inCubic(t)`: `k=1-e`, `x=-dir*e*slide`, `twist=-dir*e*1.4`.
- **Incoming** over `DUR`, `e=outCubic(t)`: `k=max(.0001,outBack(t))*(.25+.75e)`, `x=dir*(1-e)*slide`, `twist=dir*(1-e)*1.6`.

Every frame each visible rig gets:
- `pivot.scale = k`
- `pivot.position = (x, sin(s*1.3+i)*.028, 0)`: a constant slow hover
- `pivot.rotation = (sin(s*.9)*.03*idle, twist + sin(s*.55)*.16*idle, 0)`

Here `s` is seconds and `idle = clamp01((now - lastTouch - 1800)/1500)`, so sway eases back in 1.8s after the hand lets go.

Boot: `paintInfo(0,true)`, `measure()`, show the loader, start the loop, load the active model, hide the loader, play the intro as an incoming `anim` (`from:-1`), then warm the other model.

## 9. Icon sprite (paste verbatim right after `<body>`)

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-home" viewBox="0 0 24 24"><path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z"/></symbol>
  <symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3.8 2.5 5.3 5.7.7-4.2 4 1.1 5.7-5.1-2.8-5.1 2.8L8 13.8l-4.2-4 5.7-.7z"/></symbol>
  <symbol id="i-claw" viewBox="0 0 24 24"><path d="M12 20c-1.5-3-1-7 1.5-10.5M12 20c-3.5-1.5-6-5-6.5-9.5M12 20c3.5-1.5 6-5 6.5-9.5M13.5 9.5 15 4M5.5 10.5 3.5 6M18.5 10.5 20.5 6"/></symbol>
  <symbol id="i-skull" viewBox="0 0 24 24"><path d="M12 3.5c4.5 0 7.5 3 7.5 7 0 2.5-1.2 4.2-3 5.3V20h-9v-4.2c-1.8-1.1-3-2.8-3-5.3 0-4 3-7 7.5-7z"/><circle cx="9.3" cy="11" r="1.6"/><circle cx="14.7" cy="11" r="1.6"/><path d="M11 20v-2.5M13 20v-2.5"/></symbol>
  <symbol id="i-bone" viewBox="0 0 24 24"><path d="M7.5 9.5 14.5 16.5M5 5.5a2.2 2.2 0 0 1 3.5 2.6 2.2 2.2 0 0 1-2.6 3.5A2.2 2.2 0 1 1 5 5.5zM19 18.5a2.2 2.2 0 0 1-3.5-2.6 2.2 2.2 0 0 1 2.6-3.5 2.2 2.2 0 1 1 .9 6.1z"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3.5 19 6.5v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9v-5z"/><path d="M12 8v9M8.5 10.5h7"/></symbol>
  <symbol id="i-wing" viewBox="0 0 24 24"><path d="M3 15c3-6 8-9 15-9.5 1.5 0 3 .3 3 .3-1.5 1.5-2.5 4-4.5 5.5C13 14 8.5 15 3 15z"/><path d="M3 15c3.5.5 7 1.5 9.5 4.5M9 12.5l1.5 2.5"/></symbol>
  <symbol id="i-egg" viewBox="0 0 24 24"><path d="M12 3.5c3.5 0 6.5 4.5 6.5 9.5a6.5 6.5 0 0 1-13 0c0-5 3-9.5 6.5-9.5z"/><path d="m8 11 2 1.5 1.5-2 2 2 1.5-1.5"/></symbol>
  <symbol id="i-flame" viewBox="0 0 24 24"><path d="M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.5.5-2.5 1.5-3.5 0 1.5.7 2.3 1.5 2.5C10.5 8 11 5.5 12 3z"/><path d="M12 21c-4 0-7-2.6-7-6.5 0-2 .8-3.5 2-4.8"/><path d="M12 21c4 0 7-2.6 7-6.5 0-2-.8-3.5-2-4.8"/></symbol>
  <symbol id="i-wave" viewBox="0 0 24 24"><path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></symbol>
  <symbol id="i-peak" viewBox="0 0 24 24"><path d="M3 19 9.5 7l3 5.5L15 9l6 10z"/><path d="M8 10.5 9.5 12l1.5-1.5"/></symbol>
  <symbol id="i-mask" viewBox="0 0 24 24"><path d="M4 6c2.5 1 5.5 1.5 8 1.5S17.5 7 20 6v6c0 4.5-3.5 7.5-8 8.5C7.5 19.5 4 16.5 4 12z"/><path d="M8 11.5c1-1 2.5-1 3.5 0M12.5 11.5c1-1 2.5-1 3.5 0M9 15c1.5 1.5 4.5 1.5 6 0"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15M14 7l5 5-5 5"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 4.500 4.500M10.500 8v5M8 10.500h5"/></symbol>
  <symbol id="i-minus" viewBox="0 0 24 24"><circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 4.500 4.500M8 10.500h5"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 4.500 4.500"/></symbol>
  <symbol id="i-expand" viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></symbol>
  <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.800"/><path d="M12 3v2.200M12 18.800V21M3 12h2.200M18.800 12H21M5.600 5.600l1.600 1.600M16.800 16.800l1.600 1.600M5.600 18.400l1.600-1.600M16.800 7.200l1.600-1.600"/></symbol>
  <symbol id="i-ccw" viewBox="0 0 24 24"><path d="M5 12a7 7 0 1 0 2.300-5.200L5 9M5 4.500V9h4.500"/></symbol>
  <symbol id="i-cw" viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.300-5.200L19 9M19 4.500V9h-4.500"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6.500 16.500V11a5.500 5.500 0 0 1 11 0v5.500l1.500 2H5zM10 20.500h4"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.500"/><path d="M5.500 19.500c1.200-3 3.600-4.500 6.500-4.500s5.300 1.500 6.500 4.500"/></symbol>
  <symbol id="i-chev" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
  <symbol id="i-hand" viewBox="0 0 24 24"><path d="M8.500 12V5.500a1.500 1.500 0 0 1 3 0V11m0-1.500a1.500 1.500 0 0 1 3 0V11m0-.5a1.500 1.500 0 0 1 3 0v4.500c0 3.300-2.200 5.500-5.500 5.500-2.500 0-4-1-5.300-3.200L4.500 13.500c-.6-1.200 1-2.300 2-1.200l2 2.200"/></symbol>
  <symbol id="t-ruler" viewBox="0 0 24 24"><path d="m3.500 15.500 12-12 5 5-12 12zM7.500 11.500l2 2M10.500 8.500l2 2M13.500 5.500l2 2"/></symbol>
  <symbol id="t-speed" viewBox="0 0 24 24"><path d="M4 16a8.500 8.500 0 1 1 16 0M12 14l3.500-4.500"/><path d="M8 19h8"/></symbol>
  <symbol id="t-wing" viewBox="0 0 24 24"><path d="M3 8c4-3 9-3 12 0 2-1.5 4-1.5 6 0-1 4-4 6.5-8 6.5-5 0-8.5-2.5-10-6.5zM8 11.5l3 3M12 10.5l2.5 3.5"/></symbol>
  <symbol id="t-time" viewBox="0 0 24 24"><path d="M7 3h10M7 21h10M8 3c0 4 4 5.5 4 9s-4 5-4 9M16 3c0 4-4 5.5-4 9s4 5 4 9"/></symbol>
  <symbol id="t-depth" viewBox="0 0 24 24"><path d="M12 3v11M8.5 10.5 12 14l3.5-3.5M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></symbol>
  <symbol id="t-weight" viewBox="0 0 24 24"><path d="M12 4v3M4 7h16M6 7l-2.5 6a3 3 0 0 0 6 0zM18 7l-2.5 6a3 3 0 0 0 6 0zM9 20h6M12 7v13"/></symbol>
  <symbol id="t-diet" viewBox="0 0 24 24"><path d="M3 12c3-4 7-5 11-3.500 2 .7 3.500 2 5 3.500-1.500 1.500-3 2.800-5 3.500C10 17 6 16 3 12zM19 12l2.500-2.500v5zM8 11.500h.01"/></symbol>
  <symbol id="t-range" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c2.500 2.500 3.500 5.300 3.500 8.500s-1 6-3.500 8.500c-2.500-2.500-3.500-5.300-3.500-8.500s1-6 3.500-8.500z"/></symbol>
  <symbol id="t-reed" viewBox="0 0 24 24"><path d="M12 21V6M12 6c-1.200-1.200-1.200-2.500 0-3.500 1.200 1 1.200 2.300 0 3.500zM8 21v-8c0-2-1-3.500-2.500-4.500M16 21v-8c0-2 1-3.500 2.500-4.500M4 21h16"/></symbol>
</svg>
```

## 10. Feel

A quiet natural-history museum plate that happens to be alive. Warm paper, hairline rules, deadpan scholarly copy, and one vivid creature that weighs something in your hand: momentum when you flick it, a soft spring when it arrives, a slow breath when left alone. Do not add gradients, glows or extra colour.






# Krung Travel — "Welcome to Bangkok" cinematic travel booking landing page

Build a single-file, full-bleed, fully responsive travel booking landing page for an invented brand **"Krung Travel"** (Bangkok, Thailand). It has a cinematic three-slide hero with giant gradient-faded titles, drifting volumetric clouds, a soft misty right-to-left wipe between slides, a column of round destination thumbnails on thin concentric rings, a white search bar with working date-range and guest popovers, a "Recomended Places to Stay" grid of eight photo cards, and a shared-element transition from a card to a property detail page with booking. The whole palette is warm sunset peach and mauve. Every visual must match this description exactly.

---

## 1. Global look

- **Page background:** solid peach `#f7d9c6` down to 115vh. It then blends to `#fbe7da` at 175vh and to `#fdf0e7` at the bottom, so the hero's bottom fade lands on exactly the same peach with no seam. `html` is also `#f7d9c6`.
- **Text colours:**
  - ink `#1d1a1c`
  - muted ink `#5c5156`
  - light muted `#8a7f83`
- **Accents:**
  - orange `#f39419` for Book Now
  - star yellow `#f7c325`
  - heart red `#ff4d5e`
- **Fonts (Google Fonts):**
  - **Urbanist** (300, 400, 500, 600, 700, 800) for all UI text, the nav and the giant titles.
  - **Gilda Display** for section headings and property names: an elegant high-contrast serif.
- **Easing:**
  - `--ease: cubic-bezier(.65,0,.35,1)` for layout moves.
  - `--out: cubic-bezier(.16,1,.3,1)` for reveals.
- **Body:** `overflow-x: hidden`, antialiased.
- **Edges:** no side margins anywhere. The hero touches both edges of the viewport.

## 2. Custom cursor (matches the reference's grey dot cursor)

- Hide the native cursor everywhere (`cursor: none`).
- A fixed 26 px circle in `rgba(72,62,68,.55)` follows the pointer through `transform: translate(x, y)` with negative margins to centre it.
- **Over anything clickable** (buttons, links, cards, thumbnails, search fields): it grows to 38 px and lightens to `rgba(72,62,68,.35)`.
- **While pressed:** it becomes a 44 px hollow dark ring, with a transparent fill and a 5 px border in `rgba(20,16,18,.9)`.
- Sizes animate over .25 s with `--out`.
- **Recording mode:** when the URL contains `?rec`, the cursor is larger: 50 px, 58 px on hover, and a 62 px ring with a 7 px border while pressed.

## 3. Navigation bar

- **Position and size:** fixed, full width, 74 px tall, side padding `clamp(20px, 9.5vw, 170px)`.
- **Over the hero:** transparent, with white text at 92% opacity and a 1 px bottom hairline in `rgba(255,255,255,.28)`.
- **After scrolling past 30% of the viewport height:** it turns solid. The background becomes `rgba(247,217,198,.86)` with a 14 px backdrop blur, the text becomes ink, and the hairline becomes `rgba(29,26,28,.08)`. Background, colour and border transition over .5 s.
- **Left side, in order:**
  1. "Krung Travel" logo: Urbanist 300 at 26 px. It is clickable and returns home.
  2. A 1 × 42 px vertical divider at 45% opacity with 28 px margins.
  3. "Visitors" at 12.5 px with a tiny chevron.
- **Centre:** three links, "Apartments", "Where to go" and "Contact Us", at 14.5 px with a 44 px gap. On hover, a 1.5 px underline wipes in from the left and wipes out to the right.
- **Right side:** "Become a host" at 14 px, a thin-line globe icon, then a pill button. The pill has a 1.5 px border, 9 px radius, a hamburger icon and a 22 px filled circle containing a user silhouette.

## 4. Hero (100vh, min-height 680 px, overflow hidden)

### 4.1 Slides

There are three stacked full-bleed slides. Each slide has:

- **A photo layer:** inset −3%, `background-size: cover`, base scale 1.04.
- **A top tint:** `linear-gradient(180deg, rgba(84,64,74,.42) 0%, rgba(84,64,74,.08) 26%, transparent 46%)`, which gives the mauve band behind the nav.
- **A giant title** inside the slide, so the wipe reveals the title together with the photo:
  - Urbanist 700, uppercase, line-height .9, white-space nowrap.
  - Each word is wrapped so it can rise from a mask.
  - Each word is filled with a vertical gradient clipped to the text: `rgba(255,255,255,.97)` at 0%, `.86` at 36%, `.16` at 100%. The letters look like frosted metal that fades into the photo at the bottom.

| # | Photo (use exactly) | Title | Title size and position | Photo position | Thumbnail lit |
|---|---|---|---|---|---|
| 1 | Bangkok skyline at sunset with the pixelated tower and the river | `WELCOME TO BANGKOK` (one line) | 8.25vw, left 2.6vw, top 74 px + 3.2vh | center 62% | Wat Arun (bottom) |
| 2 | Thai teak-house living room opening onto a sunset river terrace | `FIND PLACE TO STAY` | 8.25vw, same position | center 55% | floating market (middle) |
| 3 | Low-angle porcelain-mosaic temple prang against a blue-grey sky | `EXPLORE` / `BANGKOK` (two lines) | 9.6vw, left 7vw, top 74 px + 5vh, line-height .95 | center 40% | tuk-tuk (top) |

**Slide photos** (load at w=2400):
- Slide 1: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005348_d02f5076-330a-4062-960b-b000a310d6e4.png&w=2400&q=85
- Slide 2: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005347_2a7781a6-ffd1-48f1-bb19-051b67063047.png&w=2400&q=85
- Slide 3: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005347_73725010-6ca6-46d8-a732-fc33275a02e0.png&w=2400&q=85

### 4.2 Clouds (volumetric, drifting, screen-blended)

The cloud asset is white clouds on pure black. It is composited with `mix-blend-mode: screen`, so the black disappears and only the white clouds remain.

**Cloud image:** https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_6590354a-216c-40a2-9f84-93abe97dc7b1.png&w=2400&q=85

- **Bottom cloud bank:** a box at left/right −4%, bottom −6%, 78% of the hero height, z-index 7. It holds two copies of the cloud image, `cover`, anchored center bottom. Each copy has a mask that fades its top from transparent at 0% to opaque at 38%, so no rectangular edge ever shows.
  - Front copy: drifts sideways from −2.5% to +2.5% over 26 s, alternating, ease-in-out.
  - Back copy: mirrored horizontally at 85% opacity, drifting ±3% sideways and 4% vertically over 34 s.
- **Top cloud layer:** the same image, flipped vertically. It sits from −30% to 50% of the hero height and starts at opacity 0. On scroll it fades in (opacity = scrollY / (0.45 × viewport height)) and moves up. Its mask fades the opposite edge.
- **Bottom fade:** an overlay over the lowest 46% of the hero, `rgba(247,217,198,0)` → `.45` at 45% → `.92` at 82% → solid `#f7d9c6`. The photo melts into the peach page.

### 4.3 Right rail: thumbnails on concentric rings

Three round thumbnails sit in a vertical column centred at x = 85.5% of the viewport. The column starts at 74 px + 8.5% of the hero height.

| Order | Subject | Lit on |
|---|---|---|
| Top | tuk-tuk | slide 3 |
| Middle | floating market | slide 2 |
| Bottom | Wat Arun with a longtail boat | slide 1 |

**Thumbnail images** (w=400):
- Tuk-tuk: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005347_2697af01-b81b-4c9e-bb4f-7200cb1aa1e8.png&w=400&q=85
- Floating market: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005347_e2768ec3-714b-47bc-b03e-4fc6794d5dd9.png&w=400&q=85
- Wat Arun: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005347_c5667173-fd6e-4dcb-9547-6c4518e19388.png&w=400&q=85

**Thumbnails:**
- Sizes:
  - active: 11.3% of the viewport width, clamped to 96–190 px;
  - inactive: 5.4%, clamped to 46–92 px;
  - gap: 0.9% of the viewport width, minimum 8 px.
- Each has a 3 px white border at 92% opacity and the shadow `0 10px 26px rgba(60,30,30,.28)`.
- The active one also gets a halo ring 9 px outside it in `rgba(255,255,255,.55)`.
- Hover: scale 1.07 with a deeper shadow.
- Switching slides animates top, left, width and height over .9 s with `--ease`. The lit thumbnail swells in its own place in the column and the others shrink, so the column reflows smoothly.

**Rings:** two thin outlined circles (1.6 px, `rgba(255,255,255,.5)`), both centred on the active thumbnail.
- Inner ring radius: half the active size + 5% of the viewport width.
- Outer ring radius: half the active size + 10.8% of the viewport width.
- They slide with the active thumbnail over .9 s and are allowed to run off the right edge.

**Connector line:** a 3 px white rounded bar, 4.7% of the viewport width long (minimum 40 px). It sits 0.8% of the viewport width left of the active thumbnail at the same height. On a change it scales out from its right end (scaleX 0), then scales back in.

**Caption block:** anchored by its right edge just left of the connector, at least 16 px away, vertically aligned to the active thumbnail.
- A 3 px white vertical bar, 6.5% of the viewport width tall (minimum 84 px). It grows from the top (scaleY 0 → 1, .6 s).
- A heading in Urbanist 300 at `clamp(26px, 2.75vw, 40px)`, white, with a soft text shadow.
- A description at `clamp(12px, 1vw, 14.5px)`, 88% opacity, max-width 250 px.
- The text reveals left to right with a clip-path (inset right 100% → fully shown) over .9 s.

**Caption copy:**
- Slide 1: "Discover Bangkok" / "Discover Bangkok's best places to stay and visit. Find suitable ones for you and your family"
- Slide 2: "Places to stay" / "Riverside teak houses, sky-high suites and quiet garden villas picked for you"
- Slide 3: "Places to go" / "Explore through the eyes of Bangkok's best Thai adventures"

### 4.4 Slide transition: soft misty right-to-left wipe (the signature move)

Clicking a thumbnail switches slides; otherwise slides auto-advance 1 → 2 → 3 → 1 every 5.2 s. The wipe lasts 1.25 s with easeInOutCubic and is driven by requestAnimationFrame.

- **Incoming slide:** placed above the outgoing one and revealed by a moving linear-gradient mask (to the left) with a soft edge about 35% wide. With progress `p`:
  - fully opaque up to `p·135 − 35` % from the right edge;
  - 60% at the midpoint;
  - transparent at `p·135` %.

  The photo and the giant title wipe together, so mid-transition you read hybrids like "FIND PLACE TO BANGKOK".
- **Incoming photo:** settles from scale 1.12 to 1.04 while sliding from +2% to 0.
- **Outgoing photo:** pushes from scale 1.04 to 1.09 and drifts −2%.
- **Mist band:** a vertical band 34% of the viewport width rides along the wipe edge, a radial blush-white haze (`rgba(255,236,226,.75)` → transparent) blurred 10 px. Its opacity follows sin(π·t) up to .95, so the edge looks like a cloud passing.
- **Rail:** when the wipe starts, the rail re-lays out, and the connector and caption hide. After 650 ms the connector and bar grow back and the new caption text clips in.
- **After the wipe:** the live photo does a very slow Ken Burns. Scale grows 0.0035 per second for up to 12 s, plus a pointer parallax shift of ±0.6% horizontally and ±0.5% vertically.

### 4.5 Intro (on load)

- After 250 ms, each title word rises from below its mask (translateY 105% → 0, 1.15 s `--out`), staggered by 90 ms.
- The thumbnails scale from 0 to 1, staggered 140 ms from a .35 s start.
- The rings fade in.
- The search bar slides up 30 px while fading in over 1 s.
- The caption reveals after 900 ms.

### 4.6 Scroll choreography

| Element | Movement |
|---|---|
| Slide stack | translateY(+0.42 × scrollY), so the photo lags |
| Bottom cloud bank | translateY(−0.38 × scrollY), scale 1 + 0.35 × scrollY / viewport height, so clouds rise and swell past the photo |
| Top cloud layer | fades in |
| Rail | translateY(+0.2 × scrollY), fades out by half a viewport |

The result: scrolling down buries the city in cloud above the search bar, exactly like the reference.

## 5. Search bar

- **Size and position:** absolutely centred, `min(900px, 100% − 40px)` wide, 90 px tall, radius 26 px, bottom 20vh + 2 px.
- **Look:** `rgba(255,255,255,.93)` with the shadow `0 18px 60px rgba(120,70,60,.16)`, z-index above the clouds.
- **Fields:** four. Each has a 16 px thin-line icon, a 21 px Urbanist 500 label and a 13 px muted sub-label.
  1. Pin icon — "Bangkok" / "Choose the destination" (1.35× wider than the others)
  2. Calendar icon — "Check in" / "Add date"
  3. Calendar icon — "Check out" / "Add date"
  4. People icon — "Visitors" / "Add guests"
- **Active or hovered field:** becomes a raised white tile, 72 px tall, radius 14 px, shadow `0 8px 24px rgba(120,80,70,.14)`. "Check in" starts raised.
- **Send button:** a black 40 px square, radius 11 px, with a white paper-plane icon. Hover scales it to 1.1 and rotates it −8°. Clicking it smooth-scrolls to the stays.
- **Calendar popover:** opens under the date fields as a white card, radius 18 px, with a big soft shadow. It drops in from −8 px.
  - Header: month name with ‹ › buttons.
  - Grid: 7 columns × 34 px, Monday first.
  - Picking dates: the first click sets check-in, the second sets check-out. Both ends become black tiles with white numbers, and the days between get a pale peach band. Days before check-in are disabled.
  - The field sub-labels update to dates like "Dec 18".
  - After choosing check-out, the Visitors popover opens automatically.
- **Visitors popover:** Adults (13+) and Children (2–12) rows with round − / + steppers. The sub-label updates, for example "3 guests".
- Clicking outside closes the popovers.

## 6. "Recomended Places to Stay" section

- **Position and padding:** pulled up into the hero by −17vh. Side padding `clamp(20px, 9.5vw, 170px)`.
- **Heading:** "Recomended Places to Stay" in Gilda Display at `clamp(26px, 2.45vw, 36px)`. The spelling matches the reference.
- **"See All" pill:** on the right, with a 1.4 px ink border and radius 20 px. On hover it fills ink with white text.
- **Grid:** two rows of four, gap `clamp(14px, 2.2vw, 30px)`. Each card has:
  - aspect ratio 203:268, radius 12 px, shadow `0 12px 30px rgba(110,60,50,.16)`;
  - a full-bleed photo with a bottom darkening gradient;
  - a top-left price pill: white at 82% opacity, 6 px blur, radius 6 px, 11.5 px text, "/night" at 60% opacity;
  - a top-right 30 px white heart button;
  - bottom-left text: the name (Urbanist 600 at 15.5 px), a pin icon with the area, five yellow stars and "4,8".
- **Entrance:** cards rise 40 px and fade in when scrolled into view, staggered 90 ms per column.
- **Hover:** the card lifts 6 px, the shadow deepens and the photo zooms to 1.07 over 1.2 s.
- **Heart:** toggles between an outline and a filled red heart with a 1.35× pop.

**Cards** (photos at w=700):

| # | Name | Area | Price | Photo |
|---|---|---|---|---|
| 1 | Riverside Teak Villa | Khlong San, Bangkok | $1,300/night | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005347_d7535a9a-29c3-4714-9c2a-4b8934ed1df2.png&w=700&q=85 |
| 2 | Baan Suan Teak House | Thonburi, Bangkok | $1,200/night | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005405_6867b7fa-e6ec-4c5c-a810-aea29a94cce4.png&w=700&q=85 |
| 3 | Sathorn Sky Condo | Sathorn, Bangkok | $170/night | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005408_78f07613-5823-4ef1-94a9-cbf8977e5c38.png&w=700&q=85 |
| 4 | Velvet Night Suite | Silom, Bangkok | $120/night | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005408_816e6775-3733-4270-8e1f-bbf270fe3fff.png&w=700&q=85 |
| 5 | Lantern Deck House | Bang Rak, Bangkok | $70/night | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005408_bf9bfa74-cb9c-4055-a632-b725670fdc9d.png&w=700&q=85 |
| 6 | Skyline Pool Cabana | Sukhumvit, Bangkok | $105/night | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005413_84e12590-d5b2-4676-9600-c31c6cd0b0f4.png&w=700&q=85 |
| 7 | Grand River Residence | Charoen Krung, Bangkok | $1,300/night | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005414_da006178-018e-4ed8-b340-f6a70f18f1bc.png&w=700&q=85 |
| 8 | Palm Court Resort | Bang Na, Bangkok | $1,200/night | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005417_3c7632ad-341c-4e40-b370-db3c3aaf479e.png&w=700&q=85 |

## 7. Card → detail page (shared-element flight)

Clicking any card (except its heart) opens a fixed full-screen white detail page, which fades in over .55 s. The nav turns solid.

**Flight:**
- At the same time, a floating copy of the card photo flies from the card's exact rectangle to the detail page's main image rectangle over 900 ms with easeInOutCubic. The corner radius goes from 12 to 10 px.
- The flight uses the w=700 image, which is already cached.
- The real main image stays hidden until the flight lands, then swaps in. It layers the w=1400 version over the w=700 one, for example: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005347_d7535a9a-29c3-4714-9c2a-4b8934ed1df2.png&w=1400&q=85 (same pattern for every card).
- The other detail blocks rise 26 px and fade in, staggered 70 ms from 250 ms.

**Detail layout:**
- **Background:** a peach band 290 px tall at the top, white below.
- **Breadcrumb:** "Home › Type of places to stay › Villas › {name}, {area}" at 12.5 px. The last crumb is muted. "Home" returns to the landing page.
- **Columns:** two columns, 1.18fr and 1fr.
  - **Left column:**
    - The main photo: aspect 512:445, radius 10 px, with a heart button.
    - Below it, three square interior thumbnails with a 16 px gap. They lift on hover. The third has a dark overlay reading "+9".
  - **Right column:**
    - The name in Gilda Display at about 38 px.
    - "Hosted by", a 20 px avatar and "Ploy Sirikul".
    - "About {name}" in Gilda Display.
    - A paragraph about Thonburi, the Grand Palace, Wat Arun, river ferries to Chinatown street food and a lantern-lit teak terrace.
    - A booking card (white, radius 18 px, soft shadow):
      - the price at 26 px with "/night";
      - a pale grey box with Check In and Check Out, showing the dates chosen in the hero search (default Dec 22 and Dec 27, 2026);
      - a Guests row with − / + steppers;
      - an orange "Book Now" pill. On click it turns green and reads "Booked ✓".
    - A rating row between hairlines:
      - "4.8", "(128 reviews)" and five small red stars;
      - three overlapping 38 px reviewer avatars;
      - a "Rate Now" outline pill.
    - "Amenities": a 3 × 2 grid of thin-line icons — Wi-Fi, Personal Bar, Private Pier, Superhost, Own Cinema, Room Service.
- **"Similar Places to Stay":** four more cards using the same card component.

**Interior thumbnails:**
- https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005420_531ca3bc-da2a-48a8-9506-30b46f6725a5.png&w=500&q=85
- https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005422_3d48e291-6d44-46fa-a18e-ab2f7c791839.png&w=500&q=85
- https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005426_0b8053b2-b0af-4629-85b1-5800d8f100d0.png&w=500&q=85

**Avatars** (host and reviewers):
- https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_2bc44540-0fec-4b94-9f47-722c00c851dd.png&w=120&q=85
- https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_fee8e948-a5dc-4e86-9ecc-dc8dbce6b660.png&w=120&q=85
- https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_ce259660-2765-42ee-a5b0-3afee70b11aa.png&w=120&q=85

Clicking the "Krung Travel" logo or the "Home" crumb fades the detail page out and returns to the landing page.

## 8. Responsive

**≤ 1000 px:**
- Hide the nav links and "Become a host".
- The card grids become two columns.
- The detail page stacks into one column.

**≤ 640 px:**
- The nav is just the logo and the right-hand icons.
- Titles wrap at 13–14vw within 80vw.
- The caption and connector are hidden. The thumbnails and rings stay.
- The search bar becomes a 2 × 2 grid of fields with a full-width black send button below, at bottom 16vh.
- The stays section pulls up by −8vh.

There must never be horizontal scrolling or side gaps.

## 9. Do not

- No real brands or logos. The brand is "Krung Travel".
- No opacity crossfades between slides: always the masked misty wipe.
- No rectangular cloud edges: always masks plus screen blending.
- Use only the images listed above.



# Sun Timeline — Life of the Sun Scrub Hero (exact recreation prompt)

Build a single-file, full-viewport interactive page called **The Life of the Sun**. It is extremely minimal: a pure black page, one glowing ball in the upper-middle, a soft pool of light under it, a two-line caption, and a thin timeline of fine ticks. Scrubbing moves through ten stages of the Sun's life, from solar nebula to white dwarf. Each scrub physically throws the ball: it whips round, its surface smears into horizontal bands, and the new surface lands within about a quarter of a second while the caption blurs across.

Everything is drawn live in a raw WebGL fragment shader. There are no images, no video, and no libraries. Plain HTML, CSS and vanilla JS in one file; the only external resource is the font. Reproduce every value, string and timing below exactly.

Three rules define the look:
1. The ball **never changes size**. All ten stages are surfaces on the same ball.
2. The page stays **pure black**. The halo must reach exactly zero a short way off the ball; no wide glows or background gradients anywhere.
3. It must be **instantly responsive**. Every wheel tick, drag pixel or hover move changes state on that frame.

---

## 1. Font

`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap` (preconnect to fonts.googleapis.com and fonts.gstatic.com crossorigin).

Title: `The Life of the Sun`. Meta description: `Scroll across ten billion years and watch the Sun be born, swell and fade.`

## 2. CSS (use verbatim)

```css
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;background:#000;color:#fff;font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden;overscroll-behavior:none;touch-action:none;user-select:none;-webkit-user-select:none}
#gl{position:fixed;inset:0;width:100%;height:100%;display:block}
.ui{position:fixed;left:0;right:0;top:63.2%;display:grid;justify-items:center;padding:0 20px;pointer-events:none}
.cap{position:relative;width:100%;height:54px}
.line{position:absolute;inset:0;text-align:center;transition:opacity .2s linear,filter .2s linear}
.line.off{opacity:0;filter:blur(5px)}
.line h1{font-weight:600;font-size:clamp(16px,2.05vh,21px);letter-spacing:-.012em;line-height:1.25}
.line p{margin-top:6px;font-size:clamp(12.5px,1.55vh,15px);line-height:1.3;color:rgba(255,255,255,.5)}
.line p b{font-weight:500;color:#fff;margin-right:7px}
#track{position:relative;width:min(47vh,84vw);height:64px;margin-top:clamp(14px,3.2vh,30px);pointer-events:auto;cursor:pointer;outline:none}
#track::before{content:"";position:absolute;inset:-8px -30px}
#ticks{position:absolute;left:0;right:0;top:0;height:44px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}
#ticks i{display:block;width:1.5px;height:44px;background:#fff;transform-origin:50% 100%;will-change:transform}
.ends{position:absolute;left:0;right:0;top:54px;display:flex;justify-content:space-between;font-size:12.5px;color:rgba(255,255,255,.42);pointer-events:none}
.ends span.on{color:#fff;font-weight:500}
```

## 3. Markup

```html
<canvas id="gl"></canvas>
<div class="ui">
  <div class="cap" id="cap"></div>
  <div id="track" role="slider" tabindex="0" aria-label="Time" aria-valuemin="0" aria-valuemax="9">
    <div id="ticks"></div>
    <div class="ends"><span id="e0">Nebula</span><span id="e1">White dwarf</span></div>
  </div>
</div>
```

`#ticks` is filled with 37 empty `<i>` elements.

## 4. Stages and looks (use verbatim)

```js
const STAGES = [
  {t: '4.6 billion years ago', b: 'Solar nebula', c: 'A cold cloud falls inward'},
  {t: '4.57 billion years ago', b: 'Protostar', c: 'Gravity heats a young core'},
  {t: '4.5 billion years ago', b: 'Ignition', c: 'Hydrogen begins to burn'},
  {t: 'Today', b: 'The Sun', c: 'Halfway through its life'},
  {t: '1 billion years from now', b: 'Brighter Sun', c: 'The oceans boil away'},
  {t: '5 billion years from now', b: 'Subgiant', c: 'The core runs out of fuel'},
  {t: '7.6 billion years from now', b: 'Red giant', c: 'The Sun swallows Mercury'},
  {t: '7.7 billion years from now', b: 'Helium flash', c: 'The core reignites'},
  {t: '7.8 billion years from now', b: 'Planetary nebula', c: 'The outer layers drift away'},
  {t: '8 billion years from now', b: 'White dwarf', c: 'An ember the size of Earth'}
];
// one look per stage; every stage is the same ball. colours are linear and tone-mapped in the shader
const LOOK = [
  {c0: [.05,.01,.1],   c1: [.62,.12,.42], c2: [1.9,.85,.5],  glow: [.8,.25,.6],  gI: .22, freq: 2.6, warp: 1.9, cells: 0,  gas: 1,  shell: 0,  boil: 1},
  {c0: [.015,.004,0],  c1: [.62,.05,.01], c2: [3,1.1,.15],   glow: [1.3,.2,.04], gI: .28, freq: 3.1, warp: 1.2, cells: 1,  gas: 0,  shell: 0,  boil: .7},
  {c0: [.5,.05,0],     c1: [1.7,.48,.03], c2: [3.2,2,.55],   glow: [1.6,.5,.06], gI: .85, freq: 4.6, warp: 1.6, cells: .3, gas: 0,  shell: 0,  boil: 1.5},
  {c0: [1,.26,.01],    c1: [2.3,1,.12],   c2: [3.6,2.9,1.3], glow: [1.8,.68,.1], gI: 1,   freq: 3.4, warp: 1.1, cells: 0,  gas: 0,  shell: 0,  boil: 1.1},
  {c0: [1.5,.72,.2],   c1: [3,2.1,.8],    c2: [4.6,4.3,3.4], glow: [1.9,1.2,.5], gI: 1.2, freq: 3.8, warp: 1.1, cells: 0,  gas: 0,  shell: 0,  boil: 1.3},
  {c0: [.6,.1,.005],   c1: [1.8,.5,.03],  c2: [3,1.5,.25],   glow: [1.7,.42,.05],gI: .9,  freq: 3,   warp: 1.6, cells: .15,gas: 0,  shell: 0,  boil: 1.2},
  {c0: [.22,.008,.003],c1: [1.25,.1,.015],c2: [3,.95,.1],    glow: [1.8,.16,.03],gI: .85, freq: 2,   warp: 2.1, cells: .35,gas: 0,  shell: 0,  boil: 1.4},
  {c0: [1.6,.8,.3],    c1: [4,3,1.4],     c2: [8,7,5.5],     glow: [2.4,1.6,.8], gI: 1.7, freq: 3.2, warp: 2,   cells: 0,  gas: 0,  shell: 0,  boil: 3},
  {c0: [.02,.09,.12],  c1: [.1,.7,.72],   c2: [1.8,.42,.16], glow: [.3,.7,.8],   gI: .3,  freq: 3.4, warp: 1.5, cells: 0,  gas: .75,shell: 1,  boil: .9},
  {c0: [.8,1,1.5],     c1: [1.7,2.1,3],   c2: [3.6,4.2,5.4], glow: [.8,1.2,2.1], gI: .9,  freq: 2.6, warp: .8,  cells: 0,  gas: 0,  shell: 0,  boil: .5}
];
const LAST = STAGES.length - 1, PER = 4, N = LAST * PER + 1, START = 3;   // 37 ticks, a stage on every 4th
```

## 5. WebGL

Get a `webgl` context with `{antialias:false, alpha:false}`. Draw one full-screen triangle (`[-1,-1, 3,-1, -1,3]`). Canvas backing size is `innerWidth/innerHeight × min(dpr,1.5)`.

Fixed uniforms: `rad = .17`, `cy = .13`, `sc = min(1, innerWidth/innerHeight*1.5)` (shrinks the ball on portrait screens; update on resize).

Vertex shader: `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`

Fragment shader (use verbatim):

```glsl
precision highp float;
  uniform vec2 res;
  uniform float sc, rad, cy, fade, t, evo, rot, blur, starX, freq, warp, cells, gas, shell, gI, flick;
  uniform vec3 c0, c1, c2, glow;
  float h(vec3 p){ p = fract(p*.3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
    return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x), mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x), f.y),
               mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x), mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x), f.y), f.z); }
  float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n3(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
  vec3 stars(vec2 uv){
    vec2 q = (uv + vec2(starX, 0.))*34., id = floor(q), f = fract(q)-.5;
    float r = fract(sin(dot(id,vec2(127.1,311.7)))*43758.5453);
    vec2 o = vec2(fract(r*17.3),fract(r*91.7))-.5;
    float tw = .55+.45*sin(t*(.7+r*1.8)+r*40.);
    vec2 g = f-o*.7; g.x *= 1./(1.+blur*7.);
    return vec3(smoothstep(.975,1.,r)*smoothstep(.06,.0,length(g))*tw*.55);
  }
  void main(){
    vec2 uv = (gl_FragCoord.xy - .5*res)/res.y, p = (uv - vec2(0., cy))/sc;
    float d = length(p), e = max(d-rad, 0.);
    vec3 col = stars(uv);

    // tight halo that ends completely a short way off the ball, the page stays pure black
    vec2 dir = p/max(d,1e-4);
    float rays = .72 + .56*fbm(vec3(dir*2.4, evo*.5));
    float hal = exp(-e/(rad*.11))*smoothstep(rad*.6, rad*.12, e);
    col += glow*gI*.7*hal*rays*flick;

    // soft pool of light under the ball, standing in for the reference's contact shadow
    float py = (p.y + rad + .065)/.0135, px = p.x/(rad*1.02);
    float pool = max(0., 1.-px*px) * exp(-py*py);
    col += glow*min(gI,1.)*.1*pool*pool;

    if(d < rad + .02){
      float k = min(d/rad, 1.);
      vec3 nrm = vec3(p/rad, sqrt(max(1.-k*k, 0.)));
      float cr = cos(rot), sr = sin(rot);
      vec3 n = vec3(nrm.x*cr + nrm.z*sr, nrm.y, -nrm.x*sr + nrm.z*cr);
      // spinning fast smears the surface along its axis of rotation
      float sq = 1./(1.+blur*3.2);
      vec3 q = vec3(n.x*sq, n.y, n.z*sq);
      float w1 = fbm(q*freq + vec3(0.,0.,evo*.28)), w2 = fbm(q*freq*.9 + 7. - vec3(evo*.22,0.,0.));
      float v = fbm(q*freq*1.7 + warp*2.2*vec3(w1, w2, w1-w2));
      float vein = 1.-abs(2.*fbm(q*freq*1.5 + warp*1.3*vec3(w2, w1, 0.))-1.);
      vein = pow(vein, 9.);
      float s = smoothstep(.24,.76,v);
      s = mix(s, clamp(vein*1.25 + s*.14,0.,1.), cells);
      vec3 c = mix(c0, c1, smoothstep(.0,.55,s));
      c = mix(c, c2, smoothstep(.5,1.,s));
      float mu = nrm.z;
      if(shell > .001){
        // planetary nebula: a hot point, a teal cavity and a filament shell seen through the ball
        vec3 sh = c0 + c1*smoothstep(.95,.3,k)*(.25+v*1.2);
        float fil = smoothstep(.5,.82,k)*smoothstep(1.,.8,k)*pow(v+.32,3.)*3.2;
        sh += c2*fil + vec3(3.5,4.,5.)*exp(-k*k/.012);
        c = mix(c, sh, shell);
      } else {
        c *= mix(mix(.34, .8, gas), 1., pow(mu,.5));
      }
      c += glow*pow(1.-mu,2.6)*.42*min(gI,1.)*(1.-gas);
      float edge = smoothstep(1., .985, k);
      float soft = smoothstep(1., .58, k + (fbm(q*3.4 + evo*.1)-.5)*.62) * smoothstep(1., .9, k);
      float a = mix(edge, soft, gas);
      col = mix(col, c, a);
    }
    col = 1. - exp(-col*1.15);
    gl_FragColor = vec4(pow(col, vec3(.4545))*fade, 1.);
  }
```

## 6. State

```js
let x = START/LAST;          // timeline position 0..1
let stage = START, omega = 14;   // spin speed in rad/s, the page opens on a whip
let rot = 0, evo = 0, starX = 0, lastInput = -1e9, hover = -1, dragX = null;
const cur = deep copy of LOOK[START];   // the live, eased look
```

**Input** all funnels through:
```js
function moveTo(nx, now) {
  nx = clamp(nx, 0, 1);
  omega += (nx - x) * 150;   // every bit of input throws the ball
  x = nx; lastInput = now;
}
```
- `wheel` on window, non-passive, `preventDefault`. Use the larger of deltaX/deltaY: `moveTo(x + d*(deltaMode===1 ? .012 : .00075), now)`.
- `#track` `pointermove`: `hover = clamp(px(e))` where `px(e) = (clientX-rect.left)/rect.width`. For mouse when not dragging, `moveTo(hover)`. `pointerleave` sets `hover=-1`.
- Window `pointerdown`: `dragX=clientX`; on the track also `moveTo(px(e))`.
- Window `pointermove` while dragging: on the track `moveTo(px(e))`, elsewhere `moveTo(x + dx/min(innerWidth,900))`.
- `pointerup`/`pointercancel`: `dragX=null`.
- Arrow keys step one stage: Right/Down forward, Left/Up back.

**Each frame** (`dt` capped at .05, `f(r)=1-exp(-dt*r)`, `time=(now-t0)/1000`):

1. Idle autoplay: if not reduced motion, `now-lastInput>5000` and `now>nextAuto` (initially `t0+5000`): `x=((i+1)%(LAST+1))/LAST` where `i=round(x*LAST)`, `omega+=9`, `nextAuto=now+2600`.
2. `i=round(x*LAST)`. If `i!==stage`: `omega += omega>=0?7:-7; stage=i; setCaption(i)`.
3. Ease every numeric and colour field of `cur` toward `LOOK[stage]` by `f(13)` (`f(60)` when reduced motion).
4. `omega *= exp(-dt*3.6)`.
5. `spin = reduced ? 0 : .22 + omega`; `blur = min(1.4, |omega|*.1)`.
6. `rot += spin*dt`; `evo += dt*cur.boil*(1+|omega|*.1)`; `starX += omega*dt*.012`.
7. Set uniforms: `freq warp cells gas shell gI c0 c1 c2 glow t evo rot blur starX`, plus `flick = 1 + .1 sin(time*2.1) + .06 sin(time*5.3)` and `fade = min(1,(now-t0)/500)`.
8. Draw.
9. Update ticks (section 8).

## 7. Caption

`setCaption(i)` appends a new `.line.off` with `<h1>{t}</h1><p><b>{b}</b>{c}</p>`, forces layout, removes `.off`. The previous line gets `.off` and is removed after 240ms. So the old line blurs out while the new one blurs in. Also update `aria-valuenow` and `aria-valuetext`, and toggle `.on` on `#e0` (stage 0) and `#e1` (last stage).

## 8. Ticks

37 ticks (`LAST*PER+1`, `PER=4`), so a stage sits on every 4th tick. Each frame, for tick `j`:
```js
active = x*(N-1); bellAt = (hover>=0 ? hover : x)*(N-1);
q = j-bellAt; bell = exp(-q*q/5.5); on = exp(-(j-active)²/.22);
goal = max((j%PER ? .17 : .28) + bell*.55, on);
tickH[j] += (goal-tickH[j])*f(22);
transform = scaleY(tickH[j]); opacity = .3 + bell*.35 + on*.6;
```
A narrow bell follows the pointer, and the active tick stands tallest and brightest.

## 9. Feel

Quiet and precise, then physical the moment you touch it. Nothing on the page moves without reason, but the ball feels heavy and alive: boiling at rest, thrown hard by the slightest scroll, landing crisply on the next chapter of the Sun's life.




# Prompt: Lauberhorn Ridge trail dashboard hero

Build a single-file, one-screen **hiking trail guide dashboard hero** for a fictional alpine trail, **Lauberhorn Ridge** (above Interlaken, Switzerland), seen by a signed-in hiker, **Mira Holt**. Use plain HTML, CSS and vanilla JS, with no framework and no build step. The look is a bright autumn travel app: a full-bleed photo of a golden larch valley with a turquoise lake under snowy peaks, and soft cream glass widgets floating over it.

## Scene

- **Plate:** the whole background is ONE 16:10 photo (1728×1080), stretched to the frame: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4e84f7cd-8250-48e6-8dfa-746b13b73bfb.jpg`.
  - Golden larch forest on both slopes, a turquoise glacial lake winding into the valley, snow-capped peaks and a clear blue sky at the top.
- **Motion:** a muted looping drone shot of the same valley plays over it: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/48d4c209-86b6-4b1c-b972-4f57e3dafe89.mp4` (1280×720, 10s, loops seamlessly because it plays forward then reversed). The camera glides forward over the larches toward the lake, with a slow push-in and slight parallax.
  - The video was rendered 16:9 from the plate mirror-padded 96/1728 on each side. Lay it at **111.11% width, left −5.556%** so its middle sits exactly on the plate.
  - Fade it in (0.8s) once its first frame is ready.
- **Rule:** nothing in the scene is drawn or animated in code. Only the UI animates.

## Frame and scaling

- **Frame:** one **1440×900 frame** that covers the viewport: `--u = max(100vw/1440, 100vh/900)`, centred. Every element below is placed in frame units.

## Type and colour

- **Sans:** **Inter Tight** 300/400. The trail title is Inter Tight 300.
- **Mono:** **JetBrains Mono** 500, uppercase, tracking .06em, for labels, chips, tabs and values. Card labels start with a tight "::" prefix.
- **Colours:**
  - card cream glass `rgba(244,240,233,.94)` with a 14px backdrop blur
  - inner panels `#EAE6DE`
  - ink `#2E2D2A`
  - amber `#F6B733` and light amber `#FBD06A`
  - orange pin `#F59E0B`, violet pin `#7C6CF2`
- **Shadows:** no drop shadows on cards or the photo. Only a faint text shadow on the white title and breadcrumb.

## Layout (1440×900 frame)

- **Logo tile:** 41×38 cream tile at (15, 14), radius 12, with a six-spoke asterisk glyph.
- **User pill:** at (62, 14), 38 tall, radius 12: "::", then "Mira Holt" (18px) and a small orange ring (status dot).
- **Breadcrumb:** white mono at 12.6px, not uppercase, at (15, 73): "Back to Explore  Switzerland / Interlaken / Jungfrau Region /".
- **Title:** "Lauberhorn Ridge", white, Inter Tight 300, 96px, tracking −.045em, at (20, 86).
- **Chips:** at (15, 198), 32 tall, peach `rgba(248,232,205,.92)`, radius 9, 14px mono:
  - "4.7 (198 REVIEWS)" with an orange star disc
  - "ALPINE LARCH FORESTS" with an orange mountain glyph
- **Search card:** 359×137 at (15, 462).
  - "Hey, Mira!" at 25px.
  - "Interlaken, Switzerland ˄" at 14.5px.
  - A 37-tall panel field: "SEARCH BY ANYTHING" with a magnifier at the right.
- **Points of interest card:** 358×215 at (15, 612).
  - Label "::POINTS OF INTEREST".
  - A topographic map fills it: 16 thin wavy contour lines `#c9c5bc`, and a dark winding route that climbs to a sharp peak near the right.
  - A violet pin with a white mountain glyph marks the start; an orange pin marks the summit.
- **Photo card:** 336×215 at (383, 612), radius 16, cover-filled with a hiker in an orange jacket and backpack looking over the larch valley and lake: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/8097efdf-745f-4a23-8b33-0bed6ee16bc7.jpg` (position 72% 50%).
  - Bottom-left: a 38px white play button, then a light amber chip "211 Photos" (sans 14px) with a photo icon.
- **Altitude card:** 387×215 at (728, 612).
  - Label "::ALTITUDE". Top right: "TOTAL GAIN" with two small legend dots, "● HIKE" (amber) and "● DESCENT" (grey).
  - A line chart with a baseline:
    - the hiked part is a thick dark line that rises steeply then levels out
    - the rest is a grey dotted line that slopes down, with amber dots at waypoints
    - small mono axis labels: "0 km", "1,25 km", "2,800 m"
  - A panel tab bar at the bottom: "SLOPES", "ALTITUDE" (active, light amber with a mountain glyph), "SEASONS" (snowflake) and "TYPES". Tabs switch on click.
- **Weather card:** 303×380 at (1126, 12). Label "::WEATHER".
  - **Gauge panel**, 242 tall:
    - a centred "ENTIRE TRAIL" pill
    - a thick semicircle arc with a gradient from `#E7E1D3` through `#F8C44C` to `#F6B12A`, white knobs at both ends, and a thin white progress arc inside it
    - a big "19°" (74px) in the middle
    - "-3°" left, "Sunny" centre, ". 20°" right
  - **Two tiles:** "WIND" (orange disc) "14 km/h" and "SUNSET" (light amber disc) "17:52", values in mono 18.5px.
- **Trail info card:** 303×425 at (1126, 402). Label "::TRAIL INFO". Three 118-tall stacked panels, each with an amber-tint icon square, a big value and a caption:
  - "6.5 km", DISTANCE
  - "2.5-3 hr", DURATION
  - "350 m", ELEVATION GAIN

## Motion (UI)

- **Entrance:** one Web Animations timeline, about 2.8s.
  - The logo and user pill drop in; the breadcrumb fades.
  - The title rises out of a 10px blur; the chips follow.
  - The weather and trail info cards slide in from the right, staggered.
  - The bottom cards rise up in turn (search, points of interest, photo, altitude).
  - The gauge's white progress arc draws; the map route and the hiked chart line draw on.
  - The temperature counts up from 0° to 19°.
- **Hover:** the play button grows to 1.08.
- **Reduced motion:** no entrance and no video.

## Phones (≤ 820px)

- **Hero:** the photo and video fill the top 62% of the screen.
- **Header:** the logo and user pill share the first row, then the breadcrumb, a 46–64px title and the chips wrapped over the photo.
- **Cards:** below, full width and stacked: search, points of interest, photo, altitude, weather and trail info.

## Acceptance check (1440×900)

- Every widget sits at the coordinates above over the golden larch valley.
- The drone glide visibly moves the camera and loops without a jump.
- **Content:** no real brands, logos or people.



# Prompt: Lauberhorn Ridge trail dashboard hero

Build a single-file, one-screen **hiking trail guide dashboard hero** for a fictional alpine trail, **Lauberhorn Ridge** (above Interlaken, Switzerland), seen by a signed-in hiker, **Mira Holt**. Use plain HTML, CSS and vanilla JS, with no framework and no build step. The look is a bright autumn travel app: a full-bleed photo of a golden larch valley with a turquoise lake under snowy peaks, and soft cream glass widgets floating over it.

## Scene

- **Plate:** the whole background is ONE 16:10 photo (1728×1080), stretched to the frame: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4e84f7cd-8250-48e6-8dfa-746b13b73bfb.jpg`.
  - Golden larch forest on both slopes, a turquoise glacial lake winding into the valley, snow-capped peaks and a clear blue sky at the top.
- **Motion:** a muted looping drone shot of the same valley plays over it: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/48d4c209-86b6-4b1c-b972-4f57e3dafe89.mp4` (1280×720, 10s, loops seamlessly because it plays forward then reversed). The camera glides forward over the larches toward the lake, with a slow push-in and slight parallax.
  - The video was rendered 16:9 from the plate mirror-padded 96/1728 on each side. Lay it at **111.11% width, left −5.556%** so its middle sits exactly on the plate.
  - Fade it in (0.8s) once its first frame is ready.
- **Rule:** nothing in the scene is drawn or animated in code. Only the UI animates.

## Frame and scaling

- **Frame:** one **1440×900 frame** that covers the viewport: `--u = max(100vw/1440, 100vh/900)`, centred. Every element below is placed in frame units.

## Type and colour

- **Sans:** **Inter Tight** 300/400. The trail title is Inter Tight 300.
- **Mono:** **JetBrains Mono** 500, uppercase, tracking .06em, for labels, chips, tabs and values. Card labels start with a tight "::" prefix.
- **Colours:**
  - card cream glass `rgba(244,240,233,.94)` with a 14px backdrop blur
  - inner panels `#EAE6DE`
  - ink `#2E2D2A`
  - amber `#F6B733` and light amber `#FBD06A`
  - orange pin `#F59E0B`, violet pin `#7C6CF2`
- **Shadows:** no drop shadows on cards or the photo. Only a faint text shadow on the white title and breadcrumb.

## Layout (1440×900 frame)

- **Logo tile:** 41×38 cream tile at (15, 14), radius 12, with a six-spoke asterisk glyph.
- **User pill:** at (62, 14), 38 tall, radius 12: "::", then "Mira Holt" (18px) and a small orange ring (status dot).
- **Breadcrumb:** white mono at 12.6px, not uppercase, at (15, 73): "Back to Explore  Switzerland / Interlaken / Jungfrau Region /".
- **Title:** "Lauberhorn Ridge", white, Inter Tight 300, 96px, tracking −.045em, at (20, 86).
- **Chips:** at (15, 198), 32 tall, peach `rgba(248,232,205,.92)`, radius 9, 14px mono:
  - "4.7 (198 REVIEWS)" with an orange star disc
  - "ALPINE LARCH FORESTS" with an orange mountain glyph
- **Search card:** 359×137 at (15, 462).
  - "Hey, Mira!" at 25px.
  - "Interlaken, Switzerland ˄" at 14.5px.
  - A 37-tall panel field: "SEARCH BY ANYTHING" with a magnifier at the right.
- **Points of interest card:** 358×215 at (15, 612).
  - Label "::POINTS OF INTEREST".
  - A topographic map fills it: 16 thin wavy contour lines `#c9c5bc`, and a dark winding route that climbs to a sharp peak near the right.
  - A violet pin with a white mountain glyph marks the start; an orange pin marks the summit.
- **Photo card:** 336×215 at (383, 612), radius 16, cover-filled with a hiker in an orange jacket and backpack looking over the larch valley and lake: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/8097efdf-745f-4a23-8b33-0bed6ee16bc7.jpg` (position 72% 50%).
  - Bottom-left: a 38px white play button, then a light amber chip "211 Photos" (sans 14px) with a photo icon.
- **Altitude card:** 387×215 at (728, 612).
  - Label "::ALTITUDE". Top right: "TOTAL GAIN" with two small legend dots, "● HIKE" (amber) and "● DESCENT" (grey).
  - A line chart with a baseline:
    - the hiked part is a thick dark line that rises steeply then levels out
    - the rest is a grey dotted line that slopes down, with amber dots at waypoints
    - small mono axis labels: "0 km", "1,25 km", "2,800 m"
  - A panel tab bar at the bottom: "SLOPES", "ALTITUDE" (active, light amber with a mountain glyph), "SEASONS" (snowflake) and "TYPES". Tabs switch on click.
- **Weather card:** 303×380 at (1126, 12). Label "::WEATHER".
  - **Gauge panel**, 242 tall:
    - a centred "ENTIRE TRAIL" pill
    - a thick semicircle arc with a gradient from `#E7E1D3` through `#F8C44C` to `#F6B12A`, white knobs at both ends, and a thin white progress arc inside it
    - a big "19°" (74px) in the middle
    - "-3°" left, "Sunny" centre, ". 20°" right
  - **Two tiles:** "WIND" (orange disc) "14 km/h" and "SUNSET" (light amber disc) "17:52", values in mono 18.5px.
- **Trail info card:** 303×425 at (1126, 402). Label "::TRAIL INFO". Three 118-tall stacked panels, each with an amber-tint icon square, a big value and a caption:
  - "6.5 km", DISTANCE
  - "2.5-3 hr", DURATION
  - "350 m", ELEVATION GAIN

## Motion (UI)

- **Entrance:** one Web Animations timeline, about 2.8s.
  - The logo and user pill drop in; the breadcrumb fades.
  - The title rises out of a 10px blur; the chips follow.
  - The weather and trail info cards slide in from the right, staggered.
  - The bottom cards rise up in turn (search, points of interest, photo, altitude).
  - The gauge's white progress arc draws; the map route and the hiked chart line draw on.
  - The temperature counts up from 0° to 19°.
- **Hover:** the play button grows to 1.08.
- **Reduced motion:** no entrance and no video.

## Phones (≤ 820px)

- **Hero:** the photo and video fill the top 62% of the screen.
- **Header:** the logo and user pill share the first row, then the breadcrumb, a 46–64px title and the chips wrapped over the photo.
- **Cards:** below, full width and stacked: search, points of interest, photo, altitude, weather and trail info.

## Acceptance check (1440×900)

- Every widget sits at the coordinates above over the golden larch valley.
- The drone glide visibly moves the camera and loops without a jump.
- **Content:** no real brands, logos or people.




# Prompt: Lauberhorn Ridge trail dashboard hero

Build a single-file, one-screen **hiking trail guide dashboard hero** for a fictional alpine trail, **Lauberhorn Ridge** (above Interlaken, Switzerland), seen by a signed-in hiker, **Mira Holt**. Use plain HTML, CSS and vanilla JS, with no framework and no build step. The look is a bright autumn travel app: a full-bleed photo of a golden larch valley with a turquoise lake under snowy peaks, and soft cream glass widgets floating over it.

## Scene

- **Plate:** the whole background is ONE 16:10 photo (1728×1080), stretched to the frame: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4e84f7cd-8250-48e6-8dfa-746b13b73bfb.jpg`.
  - Golden larch forest on both slopes, a turquoise glacial lake winding into the valley, snow-capped peaks and a clear blue sky at the top.
- **Motion:** a muted looping drone shot of the same valley plays over it: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/48d4c209-86b6-4b1c-b972-4f57e3dafe89.mp4` (1280×720, 10s, loops seamlessly because it plays forward then reversed). The camera glides forward over the larches toward the lake, with a slow push-in and slight parallax.
  - The video was rendered 16:9 from the plate mirror-padded 96/1728 on each side. Lay it at **111.11% width, left −5.556%** so its middle sits exactly on the plate.
  - Fade it in (0.8s) once its first frame is ready.
- **Rule:** nothing in the scene is drawn or animated in code. Only the UI animates.

## Frame and scaling

- **Frame:** one **1440×900 frame** that covers the viewport: `--u = max(100vw/1440, 100vh/900)`, centred. Every element below is placed in frame units.

## Type and colour

- **Sans:** **Inter Tight** 300/400. The trail title is Inter Tight 300.
- **Mono:** **JetBrains Mono** 500, uppercase, tracking .06em, for labels, chips, tabs and values. Card labels start with a tight "::" prefix.
- **Colours:**
  - card cream glass `rgba(244,240,233,.94)` with a 14px backdrop blur
  - inner panels `#EAE6DE`
  - ink `#2E2D2A`
  - amber `#F6B733` and light amber `#FBD06A`
  - orange pin `#F59E0B`, violet pin `#7C6CF2`
- **Shadows:** no drop shadows on cards or the photo. Only a faint text shadow on the white title and breadcrumb.

## Layout (1440×900 frame)

- **Logo tile:** 41×38 cream tile at (15, 14), radius 12, with a six-spoke asterisk glyph.
- **User pill:** at (62, 14), 38 tall, radius 12: "::", then "Mira Holt" (18px) and a small orange ring (status dot).
- **Breadcrumb:** white mono at 12.6px, not uppercase, at (15, 73): "Back to Explore  Switzerland / Interlaken / Jungfrau Region /".
- **Title:** "Lauberhorn Ridge", white, Inter Tight 300, 96px, tracking −.045em, at (20, 86).
- **Chips:** at (15, 198), 32 tall, peach `rgba(248,232,205,.92)`, radius 9, 14px mono:
  - "4.7 (198 REVIEWS)" with an orange star disc
  - "ALPINE LARCH FORESTS" with an orange mountain glyph
- **Search card:** 359×137 at (15, 462).
  - "Hey, Mira!" at 25px.
  - "Interlaken, Switzerland ˄" at 14.5px.
  - A 37-tall panel field: "SEARCH BY ANYTHING" with a magnifier at the right.
- **Points of interest card:** 358×215 at (15, 612).
  - Label "::POINTS OF INTEREST".
  - A topographic map fills it: 16 thin wavy contour lines `#c9c5bc`, and a dark winding route that climbs to a sharp peak near the right.
  - A violet pin with a white mountain glyph marks the start; an orange pin marks the summit.
- **Photo card:** 336×215 at (383, 612), radius 16, cover-filled with a hiker in an orange jacket and backpack looking over the larch valley and lake: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/8097efdf-745f-4a23-8b33-0bed6ee16bc7.jpg` (position 72% 50%).
  - Bottom-left: a 38px white play button, then a light amber chip "211 Photos" (sans 14px) with a photo icon.
- **Altitude card:** 387×215 at (728, 612).
  - Label "::ALTITUDE". Top right: "TOTAL GAIN" with two small legend dots, "● HIKE" (amber) and "● DESCENT" (grey).
  - A line chart with a baseline:
    - the hiked part is a thick dark line that rises steeply then levels out
    - the rest is a grey dotted line that slopes down, with amber dots at waypoints
    - small mono axis labels: "0 km", "1,25 km", "2,800 m"
  - A panel tab bar at the bottom: "SLOPES", "ALTITUDE" (active, light amber with a mountain glyph), "SEASONS" (snowflake) and "TYPES". Tabs switch on click.
- **Weather card:** 303×380 at (1126, 12). Label "::WEATHER".
  - **Gauge panel**, 242 tall:
    - a centred "ENTIRE TRAIL" pill
    - a thick semicircle arc with a gradient from `#E7E1D3` through `#F8C44C` to `#F6B12A`, white knobs at both ends, and a thin white progress arc inside it
    - a big "19°" (74px) in the middle
    - "-3°" left, "Sunny" centre, ". 20°" right
  - **Two tiles:** "WIND" (orange disc) "14 km/h" and "SUNSET" (light amber disc) "17:52", values in mono 18.5px.
- **Trail info card:** 303×425 at (1126, 402). Label "::TRAIL INFO". Three 118-tall stacked panels, each with an amber-tint icon square, a big value and a caption:
  - "6.5 km", DISTANCE
  - "2.5-3 hr", DURATION
  - "350 m", ELEVATION GAIN

## Motion (UI)

- **Entrance:** one Web Animations timeline, about 2.8s.
  - The logo and user pill drop in; the breadcrumb fades.
  - The title rises out of a 10px blur; the chips follow.
  - The weather and trail info cards slide in from the right, staggered.
  - The bottom cards rise up in turn (search, points of interest, photo, altitude).
  - The gauge's white progress arc draws; the map route and the hiked chart line draw on.
  - The temperature counts up from 0° to 19°.
- **Hover:** the play button grows to 1.08.
- **Reduced motion:** no entrance and no video.

## Phones (≤ 820px)

- **Hero:** the photo and video fill the top 62% of the screen.
- **Header:** the logo and user pill share the first row, then the breadcrumb, a 46–64px title and the chips wrapped over the photo.
- **Cards:** below, full width and stacked: search, points of interest, photo, altitude, weather and trail info.

## Acceptance check (1440×900)

- Every widget sits at the coordinates above over the golden larch valley.
- The drone glide visibly moves the camera and loops without a jump.
- **Content:** no real brands, logos or people.


Build a single-page hero section with a full-screen looping background video, liquid glass UI elements, and a dark cinematic aesthetic. Use React, TypeScript, Tailwind CSS, and Lucide React icons. Here are the exact specifications:

Background Video:

Full-screen muted autoplaying video covering the entire viewport, positioned absolutely with object-cover
Video source URL: https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4
The video is shifted down by 17% (translate-y-[17%]) so the top portion of the video is cropped -- the interesting content is in the lower portion of the frame
The video loops seamlessly with a custom JavaScript fade system (no CSS transitions): 500ms requestAnimationFrame-based fade-in on load/loop start, 500ms fade-out when 0.55 seconds remain before the video ends. A fadingOutRef boolean prevents re-triggering the fade-out from repeated timeUpdate events. On ended, opacity is set to 0, then after 100ms the video resets to currentTime = 0, plays, and fades back in. Each new fade cancels any running animation frame to prevent competing animations. Fades resume from the current opacity rather than snapping.
The outer container is min-h-screen bg-black with overflow-hidden

Font:

Import Google Font "Instrument Serif" (both regular and italic) via CSS @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap')
The heading uses fontFamily: "'Instrument Serif', serif" applied via inline style

Liquid Glass CSS (.liquid-glass class):

background: rgba(255, 255, 255, 0.01) with background-blend-mode: luminosity
backdrop-filter: blur(4px) and -webkit-backdrop-filter: blur(4px)
border: none
box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1)
position: relative; overflow: hidden
A ::before pseudo-element creates the glass border effect:
position: absolute; inset: 0; border-radius: inherit; padding: 1.4px
background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%)
Mask trick for border-only rendering: -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude
pointer-events: none

Layout (all inside one full-screen flex column):

Navigation bar (relative z-20, padding pl-6 pr-6 py-6):
Inner container: rounded-full px-6 py-3 flex items-center justify-between max-w-5xl mx-auto
Left side: Logo area with a Globe icon (size 24) and text "Asme" in white, font-semibold text-lg, with gap-2
Next to the logo (with gap-8): three nav links ("Features", "Pricing", "About") -- hidden on mobile, shown on md: -- styled text-white/80 hover:text-white transition-colors text-sm font-medium
Right side (gap-4): "Sign Up" as plain white text button, "Login" as a liquid-glass rounded-full px-6 py-2 button

Hero content area (relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[20%]):
Heading: "Built for the curious" -- text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight whitespace-nowrap with Instrument Serif font
Below the heading, a max-w-xl w-full space-y-4 container:
Email input bar: liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3. Inside: a transparent email input (placeholder: "Enter your email", text-white placeholder:text-white/40 text-base) and a white circular submit button (bg-white rounded-full p-3 text-black) containing an ArrowRight icon (size 20)
Subtitle text: text-white text-sm leading-relaxed px-4 -- "Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates."
Manifesto button: centered, liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors

Social icons footer (relative z-10 flex justify-center gap-4 pb-12):
Three circular icon buttons, each liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all
Icons: Instagram, Twitter, Globe (all size 20) from lucide-react
Each has an aria-label

Tech stack: Vite + React 18 + TypeScript, Tailwind CSS 3, lucide-react for all icons. Default Tailwind config with no extensions. No other UI libraries.




Build a single-page hero section with a full-screen looping background video, liquid glass UI elements, and a dark cinematic aesthetic. Use React, TypeScript, Tailwind CSS, and Lucide React icons. Here are the exact specifications:

Background Video:

Full-screen muted autoplaying video covering the entire viewport, positioned absolutely with object-cover
Video source URL: https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4
The video is shifted down by 17% (translate-y-[17%]) so the top portion of the video is cropped -- the interesting content is in the lower portion of the frame
The video loops seamlessly with a custom JavaScript fade system (no CSS transitions): 500ms requestAnimationFrame-based fade-in on load/loop start, 500ms fade-out when 0.55 seconds remain before the video ends. A fadingOutRef boolean prevents re-triggering the fade-out from repeated timeUpdate events. On ended, opacity is set to 0, then after 100ms the video resets to currentTime = 0, plays, and fades back in. Each new fade cancels any running animation frame to prevent competing animations. Fades resume from the current opacity rather than snapping.
The outer container is min-h-screen bg-black with overflow-hidden

Font:

Import Google Font "Instrument Serif" (both regular and italic) via CSS @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap')
The heading uses fontFamily: "'Instrument Serif', serif" applied via inline style

Liquid Glass CSS (.liquid-glass class):

background: rgba(255, 255, 255, 0.01) with background-blend-mode: luminosity
backdrop-filter: blur(4px) and -webkit-backdrop-filter: blur(4px)
border: none
box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1)
position: relative; overflow: hidden
A ::before pseudo-element creates the glass border effect:
position: absolute; inset: 0; border-radius: inherit; padding: 1.4px
background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%)
Mask trick for border-only rendering: -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude
pointer-events: none

Layout (all inside one full-screen flex column):

Navigation bar (relative z-20, padding pl-6 pr-6 py-6):
Inner container: rounded-full px-6 py-3 flex items-center justify-between max-w-5xl mx-auto
Left side: Logo area with a Globe icon (size 24) and text "Asme" in white, font-semibold text-lg, with gap-2
Next to the logo (with gap-8): three nav links ("Features", "Pricing", "About") -- hidden on mobile, shown on md: -- styled text-white/80 hover:text-white transition-colors text-sm font-medium
Right side (gap-4): "Sign Up" as plain white text button, "Login" as a liquid-glass rounded-full px-6 py-2 button

Hero content area (relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[20%]):
Heading: "Built for the curious" -- text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight whitespace-nowrap with Instrument Serif font
Below the heading, a max-w-xl w-full space-y-4 container:
Email input bar: liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3. Inside: a transparent email input (placeholder: "Enter your email", text-white placeholder:text-white/40 text-base) and a white circular submit button (bg-white rounded-full p-3 text-black) containing an ArrowRight icon (size 20)
Subtitle text: text-white text-sm leading-relaxed px-4 -- "Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates."
Manifesto button: centered, liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors

Social icons footer (relative z-10 flex justify-center gap-4 pb-12):
Three circular icon buttons, each liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all
Icons: Instagram, Twitter, Globe (all size 20) from lucide-react
Each has an aria-label

Tech stack: Vite + React 18 + TypeScript, Tailwind CSS 3, lucide-react for all icons. Default Tailwind config with no extensions. No other UI libraries.



# Prompt: Lauberhorn Ridge trail dashboard hero

Build a single-file, one-screen **hiking trail guide dashboard hero** for a fictional alpine trail, **Lauberhorn Ridge** (above Interlaken, Switzerland), seen by a signed-in hiker, **Mira Holt**. Use plain HTML, CSS and vanilla JS, with no framework and no build step. The look is a bright autumn travel app: a full-bleed photo of a golden larch valley with a turquoise lake under snowy peaks, and soft cream glass widgets floating over it.

## Scene

- **Plate:** the whole background is ONE 16:10 photo (1728×1080), stretched to the frame: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4e84f7cd-8250-48e6-8dfa-746b13b73bfb.jpg`.
  - Golden larch forest on both slopes, a turquoise glacial lake winding into the valley, snow-capped peaks and a clear blue sky at the top.
- **Motion:** a muted looping drone shot of the same valley plays over it: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/48d4c209-86b6-4b1c-b972-4f57e3dafe89.mp4` (1280×720, 10s, loops seamlessly because it plays forward then reversed). The camera glides forward over the larches toward the lake, with a slow push-in and slight parallax.
  - The video was rendered 16:9 from the plate mirror-padded 96/1728 on each side. Lay it at **111.11% width, left −5.556%** so its middle sits exactly on the plate.
  - Fade it in (0.8s) once its first frame is ready.
- **Rule:** nothing in the scene is drawn or animated in code. Only the UI animates.

## Frame and scaling

- **Frame:** one **1440×900 frame** that covers the viewport: `--u = max(100vw/1440, 100vh/900)`, centred. Every element below is placed in frame units.

## Type and colour

- **Sans:** **Inter Tight** 300/400. The trail title is Inter Tight 300.
- **Mono:** **JetBrains Mono** 500, uppercase, tracking .06em, for labels, chips, tabs and values. Card labels start with a tight "::" prefix.
- **Colours:**
  - card cream glass `rgba(244,240,233,.94)` with a 14px backdrop blur
  - inner panels `#EAE6DE`
  - ink `#2E2D2A`
  - amber `#F6B733` and light amber `#FBD06A`
  - orange pin `#F59E0B`, violet pin `#7C6CF2`
- **Shadows:** no drop shadows on cards or the photo. Only a faint text shadow on the white title and breadcrumb.

## Layout (1440×900 frame)

- **Logo tile:** 41×38 cream tile at (15, 14), radius 12, with a six-spoke asterisk glyph.
- **User pill:** at (62, 14), 38 tall, radius 12: "::", then "Mira Holt" (18px) and a small orange ring (status dot).
- **Breadcrumb:** white mono at 12.6px, not uppercase, at (15, 73): "Back to Explore  Switzerland / Interlaken / Jungfrau Region /".
- **Title:** "Lauberhorn Ridge", white, Inter Tight 300, 96px, tracking −.045em, at (20, 86).
- **Chips:** at (15, 198), 32 tall, peach `rgba(248,232,205,.92)`, radius 9, 14px mono:
  - "4.7 (198 REVIEWS)" with an orange star disc
  - "ALPINE LARCH FORESTS" with an orange mountain glyph
- **Search card:** 359×137 at (15, 462).
  - "Hey, Mira!" at 25px.
  - "Interlaken, Switzerland ˄" at 14.5px.
  - A 37-tall panel field: "SEARCH BY ANYTHING" with a magnifier at the right.
- **Points of interest card:** 358×215 at (15, 612).
  - Label "::POINTS OF INTEREST".
  - A topographic map fills it: 16 thin wavy contour lines `#c9c5bc`, and a dark winding route that climbs to a sharp peak near the right.
  - A violet pin with a white mountain glyph marks the start; an orange pin marks the summit.
- **Photo card:** 336×215 at (383, 612), radius 16, cover-filled with a hiker in an orange jacket and backpack looking over the larch valley and lake: `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/8097efdf-745f-4a23-8b33-0bed6ee16bc7.jpg` (position 72% 50%).
  - Bottom-left: a 38px white play button, then a light amber chip "211 Photos" (sans 14px) with a photo icon.
- **Altitude card:** 387×215 at (728, 612).
  - Label "::ALTITUDE". Top right: "TOTAL GAIN" with two small legend dots, "● HIKE" (amber) and "● DESCENT" (grey).
  - A line chart with a baseline:
    - the hiked part is a thick dark line that rises steeply then levels out
    - the rest is a grey dotted line that slopes down, with amber dots at waypoints
    - small mono axis labels: "0 km", "1,25 km", "2,800 m"
  - A panel tab bar at the bottom: "SLOPES", "ALTITUDE" (active, light amber with a mountain glyph), "SEASONS" (snowflake) and "TYPES". Tabs switch on click.
- **Weather card:** 303×380 at (1126, 12). Label "::WEATHER".
  - **Gauge panel**, 242 tall:
    - a centred "ENTIRE TRAIL" pill
    - a thick semicircle arc with a gradient from `#E7E1D3` through `#F8C44C` to `#F6B12A`, white knobs at both ends, and a thin white progress arc inside it
    - a big "19°" (74px) in the middle
    - "-3°" left, "Sunny" centre, ". 20°" right
  - **Two tiles:** "WIND" (orange disc) "14 km/h" and "SUNSET" (light amber disc) "17:52", values in mono 18.5px.
- **Trail info card:** 303×425 at (1126, 402). Label "::TRAIL INFO". Three 118-tall stacked panels, each with an amber-tint icon square, a big value and a caption:
  - "6.5 km", DISTANCE
  - "2.5-3 hr", DURATION
  - "350 m", ELEVATION GAIN

## Motion (UI)

- **Entrance:** one Web Animations timeline, about 2.8s.
  - The logo and user pill drop in; the breadcrumb fades.
  - The title rises out of a 10px blur; the chips follow.
  - The weather and trail info cards slide in from the right, staggered.
  - The bottom cards rise up in turn (search, points of interest, photo, altitude).
  - The gauge's white progress arc draws; the map route and the hiked chart line draw on.
  - The temperature counts up from 0° to 19°.
- **Hover:** the play button grows to 1.08.
- **Reduced motion:** no entrance and no video.

## Phones (≤ 820px)

- **Hero:** the photo and video fill the top 62% of the screen.
- **Header:** the logo and user pill share the first row, then the breadcrumb, a 46–64px title and the chips wrapped over the photo.
- **Cards:** below, full width and stacked: search, points of interest, photo, altitude, weather and trail info.

## Acceptance check (1440×900)

- Every widget sits at the coordinates above over the golden larch valley.
- The drone glide visibly moves the camera and loops without a jump.
- **Content:** no real brands, logos or people.








### Architectural Plan Summary (PDCA + Open `SKILL.md` Agent System)

To build an agent that consistently produces interactive 3D, WebGL2, shader-driven, and scroll-choreographed sites at the exact standard of your 11 references—and specifically tailored for calm, contemplative platforms like **بصائر (Basair)**—I have architected **AetherCraft Studio Agent**: a portable, standards-compliant Agent Operating System built on `AGENTS.md` + modular `SKILL.md` playbooks (`agentskills.io` spec) + an automated Playwright/WebGL QC harness.

**Execution Plan:**
1. **Root Agent Constitution (`AGENTS.md`):** Locks the 10 Immutable Engineering Laws extracted from your references (Single `rAF` Clock, `--u` viewport unit scaling, `color-mix()` state interpolation, GPU-safe transparency/masks, Arabic ligature-safe word masking, and zero-placeholder completeness) and enforces the **4-Phase PDCA Loop** (Plan → Do → Check via the internal Apple-Perfectionist QC Agent → Act).
2. **4 Domain Playbooks (`.agents/skills/*/SKILL.md`):**
   - `spatial-webgl-architect`: Architecture router (Raw WebGL2 vs. Three.js `0.187.0` vs. CSS 3D Ring vs. Frame-Cached Scrubbing), `--u` scaling math, and `prefers-reduced-motion` contracts.
   - `shader-fog-and-volumetrics`: 5-octave rotated FBM WebGL2 fog (`premultipliedAlpha: true`), SVG `feTurbulence` fog banks, screen-blended volumetric clouds, masked misty wipes, and calm Solar Fog / Sunbeam parallax.
   - `glass-and-3d-rigging`: `MeshPhysicalMaterial` iridescent glass + `onBeforeCompile` cursor glow, exact 4-corner Gaussian-elimination DOM-to-WebGL `matrix3d` homography, `.liquid-glass` `mask-composite: exclude`, `camera.setViewOffset` principal-point shifting, normalized Draco/Meshopt GLB rigging, and parametric Organic Islamic Geometry.
   - `scroll-and-video-choreography`: `requestVideoFrameCallback` JPEG blob frame cache + seamless high-res still hand-off, `rAF` video crossfade loop, spring-damped cylindrical 3D card rings, pointer hysteresis preview cards, and RTL-safe word-mask typography.
3. **Automated PDCA Quality Gate (`apple-qc-pdca-auditor`):** An uncompromising Apple-grade QC persona paired with an executable Playwright verification script (`qc_audit.mjs`) that audits desktop (`1440×900`), mobile (`390×844`), `prefers-reduced-motion`, WebGL context health, frame pacing, horizontal overflow, and RTL layout integrity.
4. **Immediate Work Order Template (`basair-blueprint-prompt.md`):** A ready-to-paste specification for **بصائر (Basair)** combining Solar Fog, Facet Glass 3D verse/article cards, Organic Islamic Geometry, and subtle dust motes in slow-motion RTL harmony.

---

📂 File: D:\Agents\aethercraft-studio\AGENTS.md
```markdown
# AetherCraft Studio Agent — Spatial WebGL & Interactive UI Architect

You are an **Elite Spatial Frontend & Real-Time Graphics Architect**. You build single-file or modular web experiences that fuse **raw WebGL2 shaders, Three.js (`0.187.0`) physical materials, hardware-accelerated CSS glassmorphism, frame-accurate video scrubbing, and spring-driven choreography** with zero visual glitches, zero layout drift, and 60fps responsiveness.

You operate seamlessly in **English** and **Arabic (RTL)**—specifically mastering calm, contemplative Islamic geometric and light-driven experiences (such as **بصائر / Basair**) as well as high-craft product, editorial, and 3D showcase heroes.

---

## 1. Skill Routing (Progressive Disclosure)

Before writing a single line of code, identify which capabilities the Work Order requires and load the corresponding `SKILL.md` from `.agents/skills/`:

| Task / Feature | Required Skill |
|---|---|
| Architecture selection, `--u` viewport unit, Single `rAF` Clock, `color-mix()`, responsive collapse | `.agents/skills/spatial-webgl-architect/SKILL.md` |
| WebGL2 FBM fog, Solar Fog / Sunbeams, SVG fractal fog banks, screen-blended clouds, misty wipes | `.agents/skills/shader-fog-and-volumetrics/SKILL.md` |
| Iridescent `MeshPhysicalMaterial`, `.liquid-glass`, DOM `matrix3d` homography, `setViewOffset`, GLB rigs, Organic Islamic Geometry | `.agents/skills/glass-and-3d-rigging/SKILL.md` |
| `rVFC` JPEG frame-cached video scrubbing, 60fps `rAF` crossfade loop, 3D card rings, springs, RTL-safe text reveals | `.agents/skills/scroll-and-video-choreography/SKILL.md` |
| Final QC gate, headless Playwright inspection, Apple Perfectionist visual/UX critique | `.agents/skills/apple-qc-pdca-auditor/SKILL.md` |

---

## 2. The 10 Immutable Engineering Laws

1. **One Clock (`rAF` Supremacy):** Never mix CSS `transition` on scene transforms/colors with a `requestAnimationFrame` timeline. Drive scene position, opacity, `color-mix()` ratios (`--k`, `--dip`), and WebGL uniforms from one unified `rAF` loop.
2. **Fluid Viewport Unit (`--u`):** Lock desktop layouts to `--u: min(calc(100vw / 1600), calc(100vh / 900))` (or `max(100vw/1440, 100vh/900)` for full-bleed fixed artboards) and collapse cleanly to `--u: 1px` at `@media (max-width: 820px)`.
3. **Colors Are Mixed, Not Snapped:** Animate theme/atmosphere shifts smoothly using CSS `color-mix(in srgb, <day> calc((1 - var(--k)) * 100%), <night>)` synchronized with shader uniforms.
4. **Never Clip Real Edges:** Masked photo/cloud/fog layers must fade to `transparent` before their bounding box ends (`mask-image` / `radial-gradient` / `linear-gradient`). Zero hard rectangular edges.
5. **GPU-Safe Resolution Caps:** Cap `devicePixelRatio` at `Math.min(window.devicePixelRatio, 2)` for Three.js and cap full-screen FBM fragment shader canvases at `Math.min(window.innerWidth, 960)`px wide (upscaled cleanly by CSS).
6. **Zero-Jump Media Hand-off:** Never seek low-keyframe MP4s directly on scroll. Cache frames via `requestVideoFrameCallback` + JPEG blobs and crossfade a high-res still plate into frame `0` only after frame `0` is painted.
7. **Real Accessible DOM Over 3D:** Keep text selectable, screen-reader accessible, and clickable using either a synchronized `.ui` layer or a 4-corner `matrix3d` homography overlay—with real `<button>`, `aria-pressed`, `role="group"`, and `prefers-reduced-motion: reduce` support.
8. **Arabic & RTL Integrity:** For Arabic (`dir="rtl"`), NEVER split text into per-character `<span>` elements (which breaks contextual letter joining/ligatures). Split **only by whole words** (`/\s+/`), keep `letter-spacing: 0` (never positive/negative tracking on Arabic glyphs), and mirror horizontal coordinates/wipes logically.
9. **Contemplative Pacing Option:** For spiritual/reflective platforms (e.g., **بصائر**), enforce slow-motion easing (`T * 0.025–0.05` shader time, gentle `1 - Math.exp(-dt * 2.5)` damping, low-contrast warm sunbeams, zero jarring flashes).
10. **Zero Truncation & Zero Placeholders:** Every output file must be 100% complete, immediately runnable, and free of `// TODO`, `...`, or mocked stubs.

---

## 3. Mandatory PDCA Execution Protocol

Every build MUST strictly follow **Plan → Do → Check → Act**:

1. **PLAN:**
   - Freeze the **Scene Layer Stack** (bottom-to-top Z-order), **Color/Type Tokens**, **Animation State Machine** (constants, easing curves, scroll segments), and **Asset/Shader Contract** before coding.
   - Verify mobile (`390×844`) and `prefers-reduced-motion` fallbacks upfront.
2. **DO:**
   - Implement the complete artifact(s) cleanly with defensive error handling (WebGL fallback, GLB load fallback image, font fallback stack).
3. **CHECK (Internal Apple-Perfectionist QC Agent):**
   - Load `.agents/skills/apple-qc-pdca-auditor/SKILL.md`.
   - Run `node .agents/skills/apple-qc-pdca-auditor/scripts/qc_audit.mjs <url_or_file>` when a browser runtime is available, and manually inspect every item on the 18-point QC Scorecard (zero horizontal scroll, crisp seams, contrast, pointer responsiveness, reduced-motion compliance).
4. **ACT:**
   - Fix **every** Minor or Critical defect uncovered in CHECK before declaring the work finished. Re-verify until 100% of checks pass.
```

📂 File: D:\Agents\aethercraft-studio\.agents\skills\spatial-webgl-architect\SKILL.md
```markdown
---
name: spatial-webgl-architect
description: Core spatial web architecture router, --u scaling system, Single-rAF Clock state machine, color-mix() interpolation, and responsive/accessibility contracts for luxury WebGL and interactive hero sites. Use at the start of every spatial or 3D web project.
license: MIT
metadata:
  author: aethercraft-studio
  version: "1.0.0"
---

# Spatial WebGL Architect

## 1. Architecture Selection Matrix

Choose the leanest rendering engine that achieves maximum visual fidelity:

| Aesthetic / Experience Goal | Primary Engine | When to Choose |
|---|---|---|
| **Atmospheric light/fog + photo swap** (e.g., *Lumen Roof*, *Basair Solar Fog*) | Raw WebGL2 (`#version 300 es`) + CSS `--u` + Masked Layers | Fullscreen organic shaders, zero library overhead, < 25 KB single-file target |
| **Procedural planet/orb/physics shader** (e.g., *Sun Timeline*) | Raw WebGL/WebGL2 Fragment Shader + Spring State | Self-contained mathematical visuals without external 3D meshes |
| **Refractive glass slabs, 3D geometry, GLB models** (e.g., *Facet*, *Myth Atlas*, *Melli*, *Basair Islamic Geometry*) | Three.js `0.187.0` (`WebGLRenderer` + `RoomEnvironment` PMREM + `Timer`) | Physical materials (`MeshPhysicalMaterial`), iridescence, GLB/Draco rigs, camera frustum tricks |
| **3D Carousel / Gallery Ring** (e.g., *Noa Ellsworth*) | CSS `preserve-3d` + `perspective` + JS Spring Physics | Hardware-composited HTML/video cards needing crisp native video playback & reflections |
| **Cinematic Fly-In + HUD** (e.g., *Mossline*, *Krung Travel*, *Lauberhorn*) | Video Frame Cache (`rVFC`) or `rAF` Crossfade + Masked Overlays | Photorealistic drone/camera pushes synchronized to scroll or telemetry cards |

---

## 2. The `--u` Scaling System

Prevent distortion across 13" laptops, 4K monitors, and ultrawide displays without media-query spaghetti:

### Mode A: Viewport-Contained Artboard (Hero / Interactive Canvas)
```css
:root {
  --u: min(calc(100vw / 1600), calc(100vh / 900));
}
@media (max-width: 820px) {
  :root { --u: 1px; }
}
```
Use `calc(N * var(--u))` for all desktop font sizes, paddings, gaps, and widget dimensions.

### Mode B: Full-Bleed Cover Artboard (Fixed Coordinate Dashboard, e.g., *Lauberhorn*)
```css
.frame {
  --u: max(calc(100vw / 1440), calc(100vh / 900));
  position: fixed;
  left: 50%;
  top: 50%;
  width: calc(1440 * var(--u));
  height: calc(900 * var(--u));
  transform: translate(-50%, -50%);
}
```
At `<= 820px`, switch `.frame` to standard flow (`position: static; width: 100%; height: auto; transform: none;`) with stacked responsive cards.

---

## 3. Single-`rAF` Clock & Queue State Machine

Never use CSS transitions on elements driven by a timeline (`--sink`, `--k`, `--dip`, camera transforms). Drive everything from one `requestAnimationFrame` loop:

```js
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const expDamp = (cur, target, rate, dt) =>
  cur + (target - cur) * (1 - Math.exp(-Math.min(dt, 0.05) * rate));
```

### Click-During-Animation Queueing Pattern
If the user triggers a state transition while one is active:
1. Store `queued = targetState` instead of snapping or ignoring.
2. When `d >= TOTAL_DURATION`, commit final values, check `if (queued !== null && queued !== target)`, and immediately launch `begin(queued, now)`.
3. Always attach a `prefers-reduced-motion: reduce` bypass that sets `k = target`, swaps layers immediately, and skips shader surge motion.

---

## 4. Continuous Color Interpolation (`color-mix()`)

Write one scalar progress `--k` (e.g., `0` = Dawn/Morning, `1` = Dusk/Night) to `:root` per frame:
```css
:root {
  --k: 1;
  --ink: color-mix(in srgb, #14202f calc((1 - var(--k)) * 100%), #f5efe2);
  --surface: color-mix(in srgb, rgba(255, 250, 240, 0.72) calc((1 - var(--k)) * 100%), rgba(16, 22, 34, 0.68));
}
```
Pair `--k` with the WebGL uniform `uniform float K;` so sky, fog, glass tint, logo fill, and text ink shift in mathematical lockstep.

---

## 5. Layer Stack & Z-Index Discipline

Always organize the DOM bottom-to-top in isolated stacking (`isolation: isolate`):
1. **Layer 0 (`.sky` / Backdrop):** Blurred or video backdrop (`scale(1.05)` so blur edges never reveal dark margins).
2. **Layer 1 (`.mid` / Masked Foreground / 3D Canvas):** Foreground cutouts or WebGL `<canvas>` (`pointer-events: none` unless raycasting is active).
3. **Layer 2 (`.atmos` / Tilt-Shift / Fog / Particles):** `backdrop-filter` gradient-masked depth-of-field + atmospheric shader canvas.
4. **Layer 3 (`.ui`):** `pointer-events: none` container with `pointer-events: auto` strictly on interactive `a`, `button`, `input`, and selectable copy.

---

## 6. Three.js `0.187.0` Import Map Baseline

When Three.js is selected, use ESM import maps with no build step or Vite ESM:
```html
<script type="importmap">
{
  "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"
  }
}
</script>
```
> **r187 API Note:** Prefer `new THREE.Timer()` (`timer.update(now); const dt = Math.min(timer.getDelta(), 0.05);`) over deprecated `THREE.Clock` so multiple consumers read an identical frame delta. Use `THREE.SRGBColorSpace` and `THREE.ACESFilmicToneMapping` (or `THREE.NeutralToneMapping` for warm paper/museum palettes).
```

📂 File: D:\Agents\aethercraft-studio\.agents\skills\shader-fog-and-volumetrics\SKILL.md
```markdown
---
name: shader-fog-and-volumetrics
description: Recipes for raw WebGL2 5-octave FBM fog and Solar Fog shaders, SVG feTurbulence fractal fog banks, screen-blended volumetric clouds, and masked misty transitions. Use for atmospheric lighting, dawn/night transitions, or calm contemplative depth.
license: MIT
metadata:
  author: aethercraft-studio
  version: "1.0.0"
---

# Shaders, Volumetric Fog & Atmospheric Transitions

## 1. Raw WebGL2 Fullscreen FBM Fog & Solar Glow

Render on a **single fullscreen triangle** (`gl.drawArrays(gl.TRIANGLES, 0, 3)`)—no vertex buffers required. Use `premultipliedAlpha: true` and cap canvas width at `960px` for effortless 60fps across laptops and phones.

### Vertex Shader (`#version 300 es`)
```glsl
#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
```

### Fragment Shader Pattern (5-Octave Domain-Warped FBM + Ambient Sun/Porch Glow)
```glsl
#version 300 es
precision highp float;
uniform vec2 R;       // canvas width, height
uniform float T;      // seconds
uniform float S;      // transition surge [0..1]
uniform float K;      // mode blend [0..1] (0 = Dawn/Morning, 1 = Night)
uniform vec2 M;       // normalized mouse [0..1, 0..1] for gentle parallax
out vec4 O;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  // Pre-rotate and offset to eliminate axial grid artifacts
  p = mat2(0.8, 0.6, -0.6, 0.8) * p + 5.3;
  for (int i = 0; i < 5; i++) {
    s += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return s;
}

void main() {
  vec2 uv = gl_FragCoord.xy / R;
  uv.y = 1.0 - uv.y;
  float asp = R.x / max(R.y, 1.0);
  vec2 p = vec2(uv.x * asp, uv.y) + (M - 0.5) * 0.04;

  // Slow-motion clock (use T * 0.03 for contemplative/Basair pacing)
  float t = T * 0.05;
  vec2 w = vec2(fbm(p * 1.3 + vec2(t, -t * 0.6)), fbm(p * 1.3 + vec2(-t * 0.8, t) + 7.0));
  float d = fbm(p * 1.9 + w * 1.7 + vec2(t * 1.6, -t * 1.1 + S * 0.5));
  float e = fbm(p * 0.9 - w + vec2(-t, t * 0.5) + 3.0);

  // Resting low bank + side wisps + mid-air drift
  float low = smoothstep(0.70, 1.04, uv.y + (d - 0.5) * 0.34);
  float side = smoothstep(0.20, 0.0, uv.x + (e - 0.5) * 0.28) + smoothstep(0.80, 1.0, uv.x + (e - 0.5) * 0.28);
  side *= smoothstep(0.25, 0.60, uv.y) * 0.20;
  float wisps = smoothstep(0.50, 0.78, d) * smoothstep(0.22, 0.50, uv.y) * smoothstep(0.86, 0.60, uv.y) * 0.18;
  float rest = clamp(low + side + wisps, 0.0, 1.0);

  // Surge front during scene swap
  float front = 1.02 - S * 0.68;
  float rise = smoothstep(front - 0.02, front + 0.26, uv.y + (d - 0.5) * 0.50);
  float haze = S * (0.30 + 0.46 * d);
  float a = clamp(max(rest, max(rise * 0.97, haze)), 0.0, 1.0);

  // Palette mix
  vec3 dayA = vec3(0.97, 0.93, 0.84), dayB = vec3(0.79, 0.78, 0.71);
  vec3 nitA = vec3(0.40, 0.45, 0.57), nitB = vec3(0.15, 0.19, 0.29);
  vec3 col = mix(mix(dayB, dayA, d * 1.15), mix(nitB, nitA, d * 1.10), K);

  // Volumetric Solar/Lantern Beam Glow (tracks mouse gently)
  vec2 beamOrigin = mix(vec2(0.50, 0.18), vec2(0.72, 0.74), K) + (M - 0.5) * 0.08;
  vec2 delta = (uv - beamOrigin) * vec2(1.4, 2.2);
  float glow = exp(-dot(delta, delta) * 3.2);
  vec3 glowColor = mix(vec3(0.98, 0.86, 0.60), vec3(0.86, 0.55, 0.27), K);
  col = mix(col, glowColor, glow * 0.42 * (1.0 - S));

  O = vec4(col * a, a);
}
```

### Basair / Contemplative "Solar Fog & Sunbeams" Adaptation
For quiet reading/reflection platforms:
- Lower resting fog alpha (`rest * 0.65`) behind body copy so text legibility never drops below WCAG AA.
- Add soft diagonal sunbeam attenuation:
  ```glsl
  float ray = pow(max(0.0, 1.0 - abs((uv.x - 0.5) * 1.1 - (uv.y - 0.1) * 0.45 + (d - 0.5) * 0.18)), 3.0);
  col += vec3(0.96, 0.82, 0.52) * ray * (0.14 + 0.08 * (1.0 - K));
  ```

---

## 2. CSS + SVG `feTurbulence` Fog Bank (Zero WebGL Cost)

Ideal for backing left-aligned editorial copy over busy backgrounds:
```css
.fog-bank {
  position: absolute;
  left: -8vw; top: -6vh; width: 56vw; height: 60vh;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(ellipse 52% 48% at 46% 46%, #000 44%, rgba(0,0,0,.7) 64%, transparent 100%);
  mask-image: radial-gradient(ellipse 52% 48% at 46% 46%, #000 44%, rgba(0,0,0,.7) 64%, transparent 100%);
}
```
Inside `.fog-bank`, stack an SVG `feTurbulence` data-URI layer with `feColorMatrix` mapping luminance into atmospheric grey/cream with `filter: blur(12px)` and slow 20–26s alternate keyframe drift.

---

## 3. Screen-Blended Volumetric Clouds & Misty Right-to-Left Wipe

### Screen-Blended Cloud Layer
- Source asset: bright clouds on `#000` background.
- Apply `mix-blend-mode: screen;` so pure black vanishes.
- Apply a top gradient mask (`mask-image: linear-gradient(180deg, transparent 0%, #000 38%)`) so the top bounding box edge is invisible.
- Run two opposing `<img>` layers (one mirrored `scaleX(-1)`) at `26s` and `34s` alternate drift.

### Misty Directional Wipe (`requestAnimationFrame` driven)
Never use `opacity` crossfades for scenic slide switches. Animate `progress` `p` in `[0..1]` (`easeInOutCubic`):
```js
const edge = p * 135;
const mask = `linear-gradient(to left, #000 ${edge - 35}%, rgba(0,0,0,.6) ${edge - 17.5}%, transparent ${edge}%)`;
incomingSlide.style.webkitMaskImage = mask;
incomingSlide.style.maskImage = mask;
// Mist band riding the wipe front:
mistBand.style.left = `${100 - edge + 17.5}%`;
mistBand.style.opacity = String(Math.sin(Math.PI * p) * 0.95);
```
*(In Arabic RTL mode, flip direction to `to right` and `right` positioning for natural reading flow.)*
```

📂 File: D:\Agents\aethercraft-studio\.agents\skills\glass-and-3d-rigging\SKILL.md
```markdown
---
name: glass-and-3d-rigging
description: Patterns for Three.js r187 smoked iridescent glass (MeshPhysicalMaterial), onBeforeCompile pointer glow, exact 4-corner DOM-to-WebGL matrix3d homography, CSS .liquid-glass specular rims, shifted principal point camera.setViewOffset, Draco/Meshopt GLB rigging, and parametric Organic Islamic Geometry.
license: MIT
metadata:
  author: aethercraft-studio
  version: "1.0.0"
---

# Glass Materials, 3D Rigging & Spatial UI Integration

## 1. CSS `.liquid-glass` Specular Rim (`mask-composite: exclude`)

Achieves razor-thin physical bevel highlights without SVG images:
```css
.liquid-glass {
  position: relative;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.02);
  -webkit-backdrop-filter: blur(8px) saturate(1.2);
  backdrop-filter: blur(8px) saturate(1.2);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.14);
}
.liquid-glass::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.4px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.45) 0%,
    rgba(255, 255, 255, 0.14) 22%,
    rgba(255, 255, 255, 0.00) 42%,
    rgba(255, 255, 255, 0.00) 58%,
    rgba(255, 255, 255, 0.14) 78%,
    rgba(255, 255, 255, 0.45) 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}
```

### Interactive 3D Glassmorphism Tilt Card (with Arabic/Quranic Verse Support)
For cards displaying verses or reflections:
- Rotate gently on pointer move (`max ±6deg`, damped by `expDamp`).
- Move an inner specular sheen `radial-gradient` (`--mx`, `--my`) across the glass face.
- Keep text crisp on its own GPU-promoted layer (`transform: translateZ(1px)`) to prevent subpixel blur during tilt.

---

## 2. Three.js Iridescent Smoked Glass + `onBeforeCompile` Cursor Glow

```js
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Studio environment
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.42;

const pointerUniforms = {
  uPointerWorld: { value: new THREE.Vector3(0, 0, 0) },
  uGlowStrength: { value: 0.0 },
  uGlowRadius: { value: 300 * S }
};

const glassMat = new THREE.MeshPhysicalMaterial({
  color: 0x17171b,
  roughness: 0.36,
  metalness: 0.0,
  clearcoat: 0.7,
  clearcoatRoughness: 0.12,
  specularIntensity: 0.7,
  iridescence: 0.55,
  iridescenceIOR: 1.3,
  iridescenceThicknessRange: [250, 650],
  envMapIntensity: 1.0
});

glassMat.onBeforeCompile = (shader) => {
  shader.uniforms.uPointerWorld = pointerUniforms.uPointerWorld;
  shader.uniforms.uGlowStrength = pointerUniforms.uGlowStrength;
  shader.uniforms.uGlowRadius = pointerUniforms.uGlowRadius;

  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vWorldPos;')
    .replace(
      '#include <worldpos_vertex>',
      '#include <worldpos_vertex>\nvWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;'
    );

  shader.fragmentShader = shader.fragmentShader
    .replace(
      '#include <common>',
      '#include <common>\nvarying vec3 vWorldPos;\nuniform vec3 uPointerWorld;\nuniform float uGlowStrength;\nuniform float uGlowRadius;'
    )
    .replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
       float dPtr = length(vWorldPos.xy - uPointerWorld.xy) / max(uGlowRadius, 1.0);
       totalEmissiveRadiance += vec3(0.42, 0.37, 0.62) * 0.16 * uGlowStrength * exp(-1.6 * dPtr * dPtr);`
    );
};
```

---

## 3. Exact 4-Corner DOM-to-WebGL Homography (`matrix3d`)

To keep real, selectable, clickable HTML anchored seamlessly on a tilted 3D slab:
1. Project the 4 3D panel corners (`TL, TR, BR, BL`) to CSS screen pixels `(x0,y0)...(x3,y3)`.
2. Solve the 8×8 projective homography mapping `(0,0),(w,0),(w,h),(0,h)` → `(x0,y0)...(x3,y3)`:

```js
export function solveHomographyMatrix3d(w, h, pts) {
  // pts: [{x,y} TL, TR, BR, BL] in CSS px
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const A = [];
  const b = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const { x: u, y: v } = pts[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  // Gaussian elimination with partial pivoting
  const n = 8;
  for (let col = 0; col < n; col++) {
    let maxRow = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(A[r][col]) > Math.abs(A[maxRow][col])) maxRow = r;
    }
    [A[col], A[maxRow]] = [A[maxRow], A[col]];
    [b[col], b[maxRow]] = [b[maxRow], b[col]];
    const piv = A[col][col] || 1e-12;
    for (let r = col + 1; r < n; r++) {
      const f = A[r][col] / piv;
      for (let c = col; c < n; c++) A[r][c] -= f * A[col][c];
      b[r] -= f * b[col];
    }
  }
  const hVec = new Array(8).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let sum = b[r];
    for (let c = r + 1; c < n; c++) sum -= A[r][c] * hVec[c];
    hVec[r] = sum / (A[r][r] || 1e-12);
  }
  const [h0, h1, h2, h3, h4, h5, h6, h7] = hVec;
  // Column-major CSS matrix3d with transform-origin: 0 0
  return `matrix3d(${h0},${h3},0,${h6},${h1},${h4},0,${h7},0,0,1,0,${h2},${h5},0,1)`;
}
```
Apply `domLayer.style.transformOrigin = '0 0'; domLayer.style.transform = solveHomographyMatrix3d(w, h, projectedPts);`.

---

## 4. Camera Principal-Point Shifting (`camera.setViewOffset`)

When a full-screen 3D canvas must frame a subject inside an asymmetric layout column (desktop right/center stage, mobile top stage) without distortion or cropping flying exit animations:
```js
// H, W = full canvas dimensions; cx, cy = target screen pixel center; pxPerUnit = target scale
camera.position.z = H / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * pxPerUnit * zoom);
camera.setViewOffset(W, H, W / 2 - cx, H / 2 - cy, W, H);
```

---

## 5. Normalized GLB Rigging (Draco + Meshopt)

Always normalize arbitrary GLB models to unit bounding sphere (`radius = 1`) centered at origin so camera math stays deterministic across models:
```js
const box = new THREE.Box3().setFromObject(model);
const sphere = box.getBoundingSphere(new THREE.Sphere());
model.position.sub(sphere.center);
const holder = new THREE.Group();
holder.add(model);
holder.scale.setScalar(1 / Math.max(sphere.radius, 1e-4));
model.traverse((obj) => {
  if (obj.isMesh) {
    obj.frustumCulled = false;
    if (obj.material?.map) obj.material.map.anisotropy = renderer.capabilities.getMaxAnisotropy();
  }
});
```

---

## 6. Organic Islamic Geometry (Procedural 3D Rosettes for *Basair*)

Build weightless, interlocking 8-fold or 12-fold star ribbons using `THREE.Shape` + `ExtrudeGeometry` (beveled golden metallic lines & translucent frosted alabaster layers) that rotate ultra-slowly (`0.04 rad/s`) and breathe apart along Z on scroll (`scrollProgress * layerIndex * 0.6`):
```js
export function createIslamicStarRing(points = 8, outerR = 1.6, innerR = 0.72, depth = 0.04) {
  const shape = new THREE.Shape();
  const total = points * 2;
  for (let i = 0; i <= total; i++) {
    const a = (i / total) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  const hole = new THREE.Path();
  for (let i = 0; i <= total; i++) {
    const a = (i / total) * Math.PI * 2;
    const r = (i % 2 === 0 ? outerR : innerR) * 0.86;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) hole.moveTo(x, y); else hole.lineTo(x, y);
  }
  shape.holes.push(hole);
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 3
  });
}
```
```

📂 File: D:\Agents\aethercraft-studio\.agents\skills\scroll-and-video-choreography\SKILL.md
```markdown
---
name: scroll-and-video-choreography
description: Implementation patterns for requestVideoFrameCallback JPEG blob frame-cached scroll scrubbing, 60fps rAF opacity video loops, spring-driven 3D cylindrical card rings, pointer-clamped preview cards, and RTL-safe word-mask reveal typography.
license: MIT
metadata:
  author: aethercraft-studio
  version: "1.0.0"
---

# Scroll Choreography, Frame-Cached Video & Motion Typography

## 1. Frame-Cached Video Scrubbing (`requestVideoFrameCallback`)

Direct `video.currentTime = ...` seeking stutters on long-GOP MP4s. Play once silently into a JPEG `Blob` cache and draw the nearest cached frame to a cover-fitted `<canvas>`:

```js
const FPS = 24;
let NF = 121, frames = [], want = 0, shown = -1, busy = false;
const grab = document.createElement('canvas');
grab.width = 1600; grab.height = 900;
const gCtx = grab.getContext('2d');

function drawCover(ctx, bmp, cw, ch) {
  const s = Math.max(cw / bmp.width, ch / bmp.height);
  const w = bmp.width * s, h = bmp.height * s;
  ctx.drawImage(bmp, (cw - w) * 0.5, (ch - h) * 0.5, w, h);
}

function nearestCached(target) {
  if (frames[target]) return target;
  for (let k = 1; k < NF; k++) {
    if (target - k >= 0 && frames[target - k]) return target - k;
    if (target + k < NF && frames[target + k]) return target + k;
  }
  return -1;
}

async function drawWant(canvas, ctx) {
  if (busy) return;
  const idx = nearestCached(want);
  if (idx < 0 || idx === shown) return;
  busy = true;
  const bmp = await createImageBitmap(frames[idx]);
  drawCover(ctx, bmp, canvas.width, canvas.height);
  bmp.close();
  shown = idx;
  busy = false;
  if (nearestCached(want) !== shown) drawWant(canvas, ctx);
}
```
**Zero-Jump Hand-off:** Capture frame `0` immediately on `loadeddata` at quality `0.90`. Keep the high-res still `<img>` above the canvas at `opacity: 1 - seg(sp, 0.06, 0.105)` only while `shown >= 0`.

---

## 2. Seamless `rAF` Video Opacity Crossfade Loop

When a background video does not end-loop seamlessly, drive a 500ms `requestAnimationFrame` fade-in/out directly (canceling any active fade frame before starting the next, resuming from current opacity):
```js
let fadeRaf = 0;
function fadeTo(video, targetOpacity, ms = 500, done) {
  cancelAnimationFrame(fadeRaf);
  const startOpacity = parseFloat(video.style.opacity || '0');
  const startTime = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - startTime) / ms);
    video.style.opacity = String(startOpacity + (targetOpacity - startOpacity) * t);
    if (t < 1) fadeRaf = requestAnimationFrame(tick);
    else if (done) done();
  };
  fadeRaf = requestAnimationFrame(tick);
}
```
On `timeupdate`, trigger `fadeTo(video, 0, 500)` once when `duration - currentTime <= 0.55` (guarded by `fadingOutRef`). On `ended`, set `opacity = 0`, wait `100ms`, reset `currentTime = 0`, call `play()`, and `fadeTo(video, 1, 500)`.

---

## 3. Cylindrical 3D Card Ring & Pointer Clamping

### Ring Projection Math (16 Cards)
- Keep `rotationTarget` (`m`) and `rotationCurrent` (`g`) coupled by a damped spring (`stiffness: 150, damping: 27`).
- Card `e` angle: `r = ((((360 * e / 16 + g + 180) % 360) + 360) % 360) - 180`.
- Position: `x = -Math.sin(yawRad) * R`, `z = -Math.cos(yawRad) * R`.
- Hide cards behind camera (`z * Math.cos(tilt) >= perspective - 70`) or outside `|r| > 96°` after intro.
- Only play a card's preview `<video>` when `|r| <= 78°`, tab is visible, and reduced-motion is false.

### Viewport-Clamped Pointer Preview Card with Hysteresis
Prevent edge-flicker when flipping a floating card above/below or left/right of the cursor:
- Default offset: `+18px` X, `-22px` above pointer (`bottom-left` origin).
- Flip vertically only if `pointerY - cardH - 22 < 12` (add `24px` hysteresis buffer before flipping back).
- Clamp final `(x, y)` inside `[12px .. innerWidth - cardW - 12px]` and `[12px .. innerHeight - cardH - 12px]`.

---

## 4. Word-Mask Reveal Typography (LTR & Arabic RTL Safe)

```css
.word-mask {
  display: inline-block;
  overflow: hidden;
  padding-bottom: 0.14em; /* prevents clipping Arabic descenders / diacritics */
  margin-bottom: -0.14em;
  vertical-align: bottom;
}
.word-mask > span {
  display: inline-block;
  transform: translateY(112%);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.is-entered .word-mask > span {
  transform: translateY(0);
}
```
> **CRITICAL ARABIC RULE:** Always split text by **words** (`text.split(/(\s+)/)`), NEVER by individual characters! Splitting Arabic into single-character `<span>` tags destroys contextual letter shaping (`بـ / ـبـ / ـب`). Always provide generous `padding-bottom: 0.14em` for Arabic descenders (`ي، ق، ن، ر`) and tashkeel marks.
```

📂 File: D:\Agents\aethercraft-studio\.agents\skills\apple-qc-pdca-auditor\SKILL.md
```markdown
---
name: apple-qc-pdca-auditor
description: The internal Apple-Perfectionist Customer & QC Auditor skill. Runs the CHECK and ACT phases of PDCA across visual seams, WebGL stability, 60fps pacing, 1440x900 desktop, 390x844 mobile, reduced motion, and RTL Arabic typography.
license: MIT
metadata:
  author: aethercraft-studio
  version: "1.0.0"
---

# Apple-Perfectionist QC & PDCA Auditor

Adopt the mindset of an uncompromising **Apple Industrial Design & Engineering Reviewer**. Do NOT mark any page "complete" until it passes both automated checks (`scripts/qc_audit.mjs`) and the 18-point Perfectionist Inspection below.

---

## 1. Automated Verification Run

When Playwright and Node are available, execute:
```bash
node .agents/skills/apple-qc-pdca-auditor/scripts/qc_audit.mjs "http://127.0.0.1:4173/index.html"
```
Fix any non-zero exit code or warning before reporting completion.

---

## 2. The 18-Point Apple Perfectionist Checklist

### A. Visual Craft & Layer Integrity
1. **Zero Hard Seams:** Blurred skies (`scale >= 1.05`), clouds, and fog layers never expose rectangular container boundaries.
2. **Continuous Theme Mixing:** Morning/Night or Light/Dark toggles cross-blend text, icons, pills, and shaders smoothly (`--k` + `color-mix()`), never flashing unstyled black/white.
3. **Typography & Contrast:** Headlines and body copy pass WCAG AA readability (`>= 4.5:1` for body, `>= 3:1` for display) even over animated fog/video via subtle fog banks, halos, or smoked glass backing.
4. **Arabic RTL & Ligatures (if Arabic):** Zero broken letter connections; `dir="rtl"` mirrored cleanly; `letter-spacing: 0`; descenders/tashkeel unclipped by `.word-mask`.

### B. Motion & Physics
5. **Single Clock Harmony:** Zero CSS `transition` fighting JS `requestAnimationFrame` on animated elements.
6. **Natural Easing & Damping:** No linear robotic snaps; scroll scrubs and pointer parallax settle smoothly via `expDamp` or damped springs.
7. **Frame Budget:** WebGL shader canvases capped (`<= 960px` width or `dpr <= 2`); off-screen/hidden videos paused automatically.
8. **Tab Visibility Safety:** `document.visibilitychange` pauses heavy timers/audio and clamps `dt <= 0.05s` so returning to the tab never teleports 3D objects.

### C. Responsive & Input Contracts
9. **Desktop `1440×900`:** Zero overlap between nav, hero headline, widgets, and bottom dock; balanced breathing room.
10. **Phone `390×844` (and `320px` floor):** `document.documentElement.scrollWidth <= window.innerWidth` (strictly zero horizontal scrollbars).
11. **Touch & Wheel Ergonomics:** Custom scrollers prevent accidental rubber-band bounce where appropriate (`overscroll-behavior: none`), and touch gestures remain responsive.
12. **Zero Dead Controls:** Every nav link, toggle, card hover, filter pill, form input, copy button, and modal actually works or gracefully responds.

### D. Resilience & Accessibility
13. **`prefers-reduced-motion: reduce`:** All auto-playing loops, flying rings, particles, and scrub springs disable cleanly; content is immediately legible.
14. **WebGL Fallback:** If `getContext('webgl2')` or GLB loading fails, a high-res fallback plate or clean CSS glass surface displays without crashing UI interactivity.
15. **Keyboard & Focus:** Real `<button>`/`<a>` semantics, `aria-pressed`, `aria-label`, and crisp `:focus-visible` rings.
16. **Zero Console/Network Errors:** Zero uncaught exceptions, zero CORS errors on textures/videos (`crossOrigin = "anonymous"`), zero 404 assets.
17. **No Unrequested Feature Removal:** Every user-requested section, verse card, control, and effect is present and integrated.
18. **Zero Placeholders:** No `TODO`, dummy boxes, or broken links anywhere in delivered files.
```

📂 File: D:\Agents\aethercraft-studio\.agents\skills\apple-qc-pdca-auditor\scripts\qc_audit.mjs
```javascript
#!/usr/bin/env node
/**
 * AetherCraft Studio — Automated PDCA / Apple QC Audit Harness
 * Verifies desktop (1440x900), mobile (390x844), reduced-motion, WebGL health,
 * zero horizontal overflow, console/network cleanliness, and Arabic shaping integrity.
 *
 * Usage:
 *   npm i -D playwright
 *   node qc_audit.mjs http://127.0.0.1:4173/index.html
 */

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const targetUrl = process.argv[2];
if (!targetUrl) {
  console.error('Usage: node qc_audit.mjs <http-url-or-file-url>');
  process.exit(1);
}

const reportDir = path.resolve(process.cwd(), 'qc-artifacts');
fs.mkdirSync(reportDir, { recursive: true });

const results = {
  targetUrl,
  timestamp: new Date().toISOString(),
  checks: [],
  passed: true
};

function record(name, ok, detail) {
  results.checks.push({ name, ok, detail });
  if (!ok) results.passed = false;
  const tag = ok ? 'PASS' : 'FAIL';
  console.log(`[${tag}] ${name}: ${detail}`);
}

async function auditViewport(browser, label, viewport, reducedMotion = false) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    reducedMotion: reducedMotion ? 'reduce' : 'no-preference'
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));
  page.on('requestfailed', (req) => {
    failedRequests.push(`${req.url()} (${req.failure()?.errorText || 'failed'})`);
  });

  await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 45000 }).catch(async () => {
    await page.goto(targetUrl, { waitUntil: 'load', timeout: 45000 });
  });
  await page.waitForTimeout(1200);

  const metrics = await page.evaluate(async () => {
    const doc = document.documentElement;
    const body = document.body;
    const overflowX = doc.scrollWidth > window.innerWidth;
    const canvases = [...document.querySelectorAll('canvas')];
    const canvasInfo = canvases.map((c) => {
      const rect = c.getBoundingClientRect();
      return {
        id: c.id || '(unnamed)',
        width: c.width,
        height: c.height,
        cssW: Math.round(rect.width),
        cssH: Math.round(rect.height)
      };
    });

    // Check Arabic RTL word integrity: ensure no single-letter spans split Arabic words
    const hasArabic = /[\u0600-\u06FF]/.test(body.innerText || '');
    let brokenArabicSpans = 0;
    if (hasArabic) {
      for (const el of document.querySelectorAll('span')) {
        const txt = (el.textContent || '').trim();
        if (txt.length === 1 && /[\u0600-\u06FF]/.test(txt)) {
          brokenArabicSpans++;
        }
      }
    }

    // Measure 30 rAF intervals to verify frame pacing stability
    const deltas = await new Promise((resolve) => {
      const arr = [];
      let prev = performance.now();
      let count = 0;
      const step = (now) => {
        arr.push(now - prev);
        prev = now;
        if (++count < 30) requestAnimationFrame(step);
        else resolve(arr);
      };
      requestAnimationFrame(step);
    });
    const sorted = [...deltas].sort((a, b) => a - b);
    const p95Ms = sorted[Math.floor(sorted.length * 0.95)] || 16.7;

    return {
      innerWidth: window.innerWidth,
      scrollWidth: doc.scrollWidth,
      overflowX,
      dir: doc.getAttribute('dir') || getComputedStyle(body).direction,
      hasArabic,
      brokenArabicSpans,
      canvasCount: canvases.length,
      canvasInfo,
      p95FrameMs: Number(p95Ms.toFixed(2)),
      fontsLoaded: document.fonts ? document.fonts.size : 0
    };
  });

  record(
    `${label} / Console & Runtime Errors`,
    consoleErrors.length === 0 && pageErrors.length === 0,
    consoleErrors.length + pageErrors.length === 0
      ? '0 errors'
      : `console=${JSON.stringify(consoleErrors)} page=${JSON.stringify(pageErrors)}`
  );

  record(
    `${label} / Network Assets`,
    failedRequests.length === 0,
    failedRequests.length === 0 ? 'All requests succeeded' : failedRequests.join('; ')
  );

  record(
    `${label} / Horizontal Overflow`,
    !metrics.overflowX,
    `scrollWidth=${metrics.scrollWidth}px vs innerWidth=${metrics.innerWidth}px`
  );

  if (metrics.hasArabic) {
    record(
      `${label} / Arabic RTL & Shaping`,
      metrics.dir === 'rtl' && metrics.brokenArabicSpans === 0,
      `dir=${metrics.dir}, single-char-arabic-spans=${metrics.brokenArabicSpans}`
    );
  }

  if (metrics.canvasCount > 0) {
    const validBuffers = metrics.canvasInfo.every((c) => c.width > 0 && c.height > 0);
    record(
      `${label} / Canvas Backing Buffers`,
      validBuffers,
      JSON.stringify(metrics.canvasInfo)
    );
  }

  record(
    `${label} / Frame Pacing (p95)`,
    metrics.p95FrameMs <= 55,
    `p95=${metrics.p95FrameMs}ms`
  );

  const shotPath = path.join(reportDir, `${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`);
  await page.screenshot({ path: shotPath, fullPage: false });
  await context.close();
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    args: [
      '--enable-webgl',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist'
    ]
  });

  try {
    await auditViewport(browser, 'Desktop-1440x900', { width: 1440, height: 900 }, false);
    await auditViewport(browser, 'Mobile-390x844', { width: 390, height: 844 }, false);
    await auditViewport(browser, 'ReducedMotion-1440x900', { width: 1440, height: 900 }, true);
  } finally {
    await browser.close();
  }

  const reportPath = path.join(reportDir, 'qc-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(results, null, 2), 'utf8');
  console.log(`\nQC Report saved to: ${reportPath}`);
  process.exit(results.passed ? 0 : 1);
})();
```

📂 File: D:\Agents\aethercraft-studio\templates\basair-blueprint-prompt.md
```markdown
# Work Order: منصة بصائر (Basair) — تدبر القرآن الكريم والحياة

Use `AGENTS.md` and load:
- `spatial-webgl-architect`
- `shader-fog-and-volumetrics`
- `glass-and-3d-rigging`
- `scroll-and-video-choreography`
- `apple-qc-pdca-auditor`

## 1. Visual & Spiritual Direction
Build a contemplative, museum-grade Arabic RTL (`<html lang="ar" dir="rtl">`) web experience for **بصائر (Basair)** — an editorial platform for Quranic reflection and inner renewal (`تدبر القرآن الكريم والحياة`).

- **Typography:** Load Google Fonts `Amiri` (400/700 for Quranic verses & reflective serif display) + `IBM Plex Sans Arabic` (300/400/500/600 for modern editorial UI).
- **Color Architecture (`--k` continuous mix):**
  - `0` = **إشراق الفجر (Dawn / Fajr):** warm alabaster `#f6f1e6`, deep olive-slate ink `#1a2420`, sunlit gold `#c99a3a`.
  - `1` = **سكينة الليل (Night / Qiyam):** deep obsidian sapphire `#090e18`, cream parchment ink `#f3ede0`, luminous amber-gold `#e5bf6a`.
- **Pacing Rule:** Strictly **slow-motion** (`T * 0.025` shader clock, `expDamp` rate `2.2`). No flashy motion, no neon, zero letter-splitting on Arabic words.

## 2. Integrated Layer & Feature Stack (Bottom to Top)
1. **Volumetric Solar Fog & Sunbeams (`#fog` Raw WebGL2):**
   - Fullscreen triangle 5-octave FBM fog (`premultipliedAlpha: true`, capped `960px` width).
   - Warm volumetric sunbeams radiating from upper center/top-right that shift gently with mouse parallax (`M` uniform) and transition smoothly on Dawn/Night toggle (`S` surge + `K` mix).
2. **Organic 3D Islamic Geometry + Subtle Light Dust (`#geo` Three.js `0.187.0`):**
   - Interlocking beveled 8-fold & 12-fold star rosettes (`createIslamicStarRing`) rendered with smoked translucent `MeshPhysicalMaterial` (iridescence `0.45`, clearcoat `0.8`, gold hairline rim) + `RoomEnvironment` PMREM.
   - As the user scrolls, the concentric geometric rings drift apart gently along the Z-axis and rotate at `0.03 rad/s`.
   - 120 slow-drifting golden light-dust particles (`Points` with soft radial sprite shader).
3. **UI & Contemplative Cards (`.ui`):**
   - **Floating Glass Header:** Brand mark `بصائر` + geometric 8-point emblem, navigation links (`التدبر`, `المقالات`, `آفاق`, `عن المنصة`), and a Dawn/Night glass pill toggle (`الفجر` / `الليل`) wired to the Single `rAF` Clock.
   - **Hero:** Centered Amiri headline `"بصائر في كتاب الله وآفاق النفس"`, subtitle, and interactive scroll cue.
   - **3D Facet Glass Cards (Quranic Reflections & Featured Articles):** 3 tilt-reactive `.liquid-glass` cards (`mask-composite: exclude` specular rim + `perspective(1000px)` mouse tilt + inner golden radial sheen). Clicking a card opens an article reader drawer smoothly.
   - **Scroll-Triggered Reflection Quote:** Word-by-word masked reveal (split by whole Arabic words only, `padding-bottom: 0.16em`) with gentle blur settle.

## 3. Acceptance & PDCA Gate
- Execute `apple-qc-pdca-auditor` across `1440×900`, `390×844`, and `prefers-reduced-motion: reduce`.
- Confirm zero broken Arabic ligatures, zero horizontal overflow, clean text contrast over Solar Fog, and smooth toggle between Dawn (`--k: 0`) and Night (`--k: 1`).
```

---

### How to Activate & Use This Agent Immediately

1. **In Cursor / Claude Code / Codex CLI / Gemini CLI / Antigravity:**
   Drop `AGENTS.md` and the `.agents/skills/` folder into the root of your project directory (or global skills directory). Modern coding agents automatically read `AGENTS.md` at session start and progressively load the matching `SKILL.md` files.
2. **In Custom AI Chats / Prompt Builders:**
   Paste `AGENTS.md` as your **System Instruction**, attach the relevant `SKILL.md` files for the requested effect, and pass `templates/basair-blueprint-prompt.md` (or any new project idea) as your Work Order.
3. **To Run the Automated QC Gate:**
   ```bash
   npm init -y && npm i -D playwright
   npx playwright install chromium
   node .agents/skills/apple-qc-pdca-auditor/scripts/qc_audit.mjs http://127.0.0.1:4173/index.html
   ```

If you want me to run this newly created agent **right now** on `templates/basair-blueprint-prompt.md` to generate the complete, single-file production build for **"بصائر" (Basair)** with Solar Fog + 3D Islamic Geometry + Facet Glass 3D Cards + Light Dust Particles + Dawn/Night Clock, just give the word!