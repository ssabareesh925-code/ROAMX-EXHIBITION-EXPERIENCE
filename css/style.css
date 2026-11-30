
:root {
  --black: #080807;
  --gold: #d8b66a;
  --gold-bright: #f3d99b;
  --gold-dim: rgba(216,182,106,.25);
  --white: #f5f1e8;
  --muted: #8d887d;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  width: 100%;
  min-height: 100%;
}

body {
  min-height: 100vh;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
  color: var(--white);
  background:
    radial-gradient(ellipse at 72% 48%, rgba(119,85,31,.13), transparent 34%),
    radial-gradient(ellipse at 18% 20%, rgba(105,81,38,.08), transparent 32%),
    var(--black);
  font-family: "Manrope", sans-serif;
}

.ambient {
  position: fixed;
  width: 35vw;
  height: 35vw;
  border-radius: 50%;
  filter: blur(110px);
  opacity: .13;
  pointer-events: none;
  z-index: 0;
}

.ambient-one {
  top: 10%;
  right: 10%;
  background: #b88935;
  animation: ambientFloat 12s ease-in-out infinite alternate;
}

.ambient-two {
  bottom: -20%;
  left: 5%;
  background: #70501d;
  animation: ambientFloat 15s ease-in-out infinite alternate-reverse;
}

.grain {
  position: fixed;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  opacity: .11;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.22'/%3E%3C/svg%3E");
}

.topbar, .footer {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: 5.2vw;
}

.topbar {
  height: 86px;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(216,182,106,.12);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--white);
  text-decoration: none;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: .24em;
}

.brand-mark {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border: 1px solid var(--gold);
  color: var(--gold-bright);
  font-family: "Cinzel", serif;
  font-size: 18px;
}

.top-label, .edition, .footer, .hero-meta, .enter-caption {
  font-size: 9px;
  letter-spacing: .2em;
  color: var(--muted);
}

.edition {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--gold);
}

.edition span, .eyebrow span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--gold-bright);
  box-shadow: 0 0 12px var(--gold);
}

.hero {
  flex: 1;
  min-height: 0;
  width: 100%;
  max-width: 1800px;
  margin: 0 auto;
  padding: 2vh 5.2vw 1vh;
  display: grid;
  grid-template-columns: .82fr 1.18fr;
  grid-template-rows: 1fr auto;
  align-items: center;
  position: relative;
  z-index: 2;
}

.hero-copy {
  grid-column: 1;
  grid-row: 1;
  align-self: center;
  padding-bottom: 3vh;
  animation: revealUp 1s .15s both;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--gold);
  font-size: 9px;
  letter-spacing: .25em;
  margin-bottom: 30px;
}

.hero-copy h1 {
  font-size: clamp(42px, 5.1vw, 82px);
  line-height: 1.06;
  letter-spacing: -.055em;
  font-weight: 500;
}

.hero-copy h1 em {
  font-family: "Cinzel", serif;
  font-style: normal;
  font-weight: 600;
  color: var(--gold-bright);
  text-shadow: 0 0 35px rgba(216,182,106,.15);
}

.intro {
  max-width: 440px;
  margin-top: 28px;
  color: #a8a195;
  font-size: clamp(12px, .9vw, 15px);
  line-height: 2;
  font-weight: 300;
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-top: 34px;
  color: #b6a77f;
  font-size: 8px;
}

.hero-meta span:first-child {
  color: var(--gold-bright);
}

.hero-meta i {
  width: 24px;
  height: 1px;
  background: var(--gold-dim);
}

.orbit-stage {
  grid-column: 2;
  grid-row: 1;
  position: relative;
  width: min(53vw, 760px);
  aspect-ratio: 1;
  justify-self: center;
  display: grid;
  place-items: center;
  perspective: 1000px;
  animation: revealIn 1.3s .2s both;
}

.orbit {
  position: absolute;
  border: 1px solid rgba(216,182,106,.15);
  border-radius: 50%;
  pointer-events: none;
}

.orbit-outer {
  width: 94%;
  height: 94%;
  border-style: dashed;
  animation: rotate 100s linear infinite;
}

.orbit-inner {
  width: 72%;
  height: 72%;
  border-color: rgba(216,182,106,.23);
  box-shadow: 0 0 50px rgba(216,182,106,.035), inset 0 0 50px rgba(216,182,106,.025);
  animation: rotateReverse 70s linear infinite;
}

.orbit-glow {
  position: absolute;
  width: 60%;
  height: 60%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(184,137,53,.16), transparent 70%);
  filter: blur(25px);
}

.orbit-system {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  animation: rotate 90s linear infinite;
  transform-style: preserve-3d;
}

.feature {
  position: absolute;
  width: 174px;
  min-height: 76px;
  padding: 12px 14px;
  border: 1px solid rgba(216,182,106,.27);
  border-radius: 8px;
  background: linear-gradient(135deg, rgba(28,25,19,.94), rgba(11,11,10,.92));
  box-shadow: 0 12px 35px rgba(0,0,0,.4), inset 0 1px rgba(255,255,255,.035);
  display: flex;
  flex-direction: column;
  gap: 4px;
  backdrop-filter: blur(12px);
  animation: counterRotate 90s linear infinite;
  transition: border-color .35s, box-shadow .35s, background .35s;
}

.feature:hover {
  border-color: var(--gold-bright);
  box-shadow: 0 0 28px rgba(216,182,106,.15);
  background: rgba(37,31,20,.97);
}

.feature-icon {
  color: var(--gold-bright);
  font-size: 18px;
  line-height: 1;
}

.feature-name {
  color: #eee5d1;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .12em;
  white-space: nowrap;
}

.feature small {
  color: #8e8779;
  font-size: 8px;
  letter-spacing: .025em;
  white-space: nowrap;
}

.feature-one { top: 1%; left: 50%; transform: translateX(-50%); }
.feature-two { top: 23%; right: -1%; }
.feature-three { bottom: 22%; right: -1%; }
.feature-four { bottom: 1%; left: 50%; transform: translateX(-50%); }
.feature-five { bottom: 22%; left: -1%; }
.feature-six { top: 23%; left: -1%; }

.core {
  width: 43%;
  aspect-ratio: 1;
  position: relative;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background:
    radial-gradient(circle at 35% 25%, rgba(255,230,166,.12), transparent 36%),
    radial-gradient(circle, #19150d 0%, #0b0a08 64%, #080807 100%);
  border: 1px solid rgba(237,204,132,.52);
  box-shadow:
    0 0 0 9px rgba(216,182,106,.035),
    0 0 0 20px rgba(216,182,106,.025),
    0 0 65px rgba(216,182,106,.13),
    inset 0 0 45px rgba(216,182,106,.08);
  z-index: 2;
  animation: coreFloat 6s ease-in-out infinite;
}

.core-ring {
  position: absolute;
  inset: -10px;
  border: 1px solid rgba(216,182,106,.3);
  border-radius: 50%;
  pointer-events: none;
}

.core-ring-one {
  animation: rotate 18s linear infinite;
  border-top-color: var(--gold-bright);
}

.core-ring-two {
  inset: -18px;
  border-style: dashed;
  opacity: .5;
  animation: rotateReverse 28s linear infinite;
}

.core-content {
  text-align: center;
  position: relative;
  z-index: 2;
}

.core-overline {
  color: #b9a579;
  font-size: 8px;
  letter-spacing: .35em;
  margin-bottom: 8px;
}

.roamx-wordmark {
  font-family: "Cinzel", serif;
  font-size: clamp(32px, 4.5vw, 68px);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -.06em;
  color: #f1dfb2;
  text-shadow: 0 2px 25px rgba(243,217,155,.24);
}

.roamx-wordmark span {
  color: #a87d35;
}

.core-line {
  width: 54px;
  height: 1px;
  margin: 13px auto;
  background: linear-gradient(90deg, transparent, var(--gold-bright), transparent);
}

.core-tagline {
  color: #b7aa8d;
  font-size: 7px;
  letter-spacing: .2em;
}

.core-year {
  margin-top: 10px;
  color: #766b54;
  font-size: 7px;
  letter-spacing: .25em;
}

.enter-area {
  grid-column: 1 / -1;
  grid-row: 2;
  justify-self: center;
  text-align: center;
  margin-top: -1vh;
  margin-bottom: 1vh;
  animation: revealUp 1s .7s both;
}

.enter-button {
  min-width: 235px;
  height: 56px;
  padding: 0 24px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 35px;
  color: #17130b;
  text-decoration: none;
  background: linear-gradient(110deg, #a77b34, #f3dda6 48%, #b88b43);
  border: 1px solid #e7c982;
  box-shadow: 0 8px 35px rgba(193,148,66,.2), inset 0 1px rgba(255,255,255,.5);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .2em;
  transition: transform .3s, box-shadow .3s, filter .3s;
}

.enter-button:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 45px rgba(193,148,66,.35);
  filter: brightness(1.08);
}

.enter-arrow {
  font-size: 20px;
  font-weight: 400;
}

.enter-caption {
  margin-top: 13px;
  font-size: 8px;
  color: #7d7565;
}

.footer {
  height: 48px;
  flex-shrink: 0;
  border-top: 1px solid rgba(216,182,106,.1);
  font-size: 8px;
}

.footer span {
  color: var(--gold);
  margin: 0 6px;
}

@keyframes rotate { to { transform: rotate(360deg); } }
@keyframes rotateReverse { to { transform: rotate(-360deg); } }
@keyframes counterRotate { to { rotate: -360deg; } }
@keyframes coreFloat {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -9px; }
}
@keyframes revealUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes revealIn {
  from { opacity: 0; scale: .94; }
  to { opacity: 1; scale: 1; }
}
@keyframes ambientFloat {
  from { transform: translate3d(-2%, -2%, 0) scale(.95); }
  to { transform: translate3d(3%, 3%, 0) scale(1.1); }
}

@media (max-width: 1050px) {
  body { overflow: auto; }
  .hero {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    padding-top: 45px;
  }
  .hero-copy {
    grid-column: 1;
    grid-row: 1;
    text-align: center;
    padding: 0;
  }
  .eyebrow, .hero-meta { justify-content: center; }
  .intro { margin-inline: auto; }
  .orbit-stage {
    grid-column: 1;
    grid-row: 2;
    width: min(88vw, 650px);
    margin: 25px auto;
  }
  .enter-area {
    grid-column: 1;
    grid-row: 3;
    margin: 10px auto 35px;
  }
  .footer { padding-inline: 20px; }
}

@media (max-width: 600px) {
  .topbar { height: 66px; padding-inline: 20px; }
  .top-label { display: none; }
  .hero { padding: 40px 18px 20px; }
  .hero-copy h1 { font-size: 43px; }
  .intro { font-size: 12px; }
  .orbit-stage { width: 94vw; margin: 25px auto; }
  .feature { width: 120px; min-height: 61px; padding: 8px; }
  .feature-icon { font-size: 14px; }
  .feature-name { font-size: 7px; }
  .feature small { font-size: 6px; }
  .core { width: 42%; }
  .roamx-wordmark { font-size: 34px; }
  .core-overline, .core-tagline, .core-year { font-size: 6px; }
  .footer {
    height: auto;
    min-height: 55px;
    flex-direction: column;
    justify-content: center;
    gap: 7px;
    font-size: 7px;
  }
}

@media (max-height: 800px) and (min-width: 1051px) {
  .topbar { height: 65px; }
  .footer { height: 38px; }
  .hero { padding-top: 0; padding-bottom: 0; }
  .orbit-stage { width: min(47vw, 620px); }
  .hero-copy { padding-bottom: 0; }
  .hero-copy h1 { font-size: clamp(40px, 4.5vw, 68px); }
  .intro { margin-top: 18px; line-height: 1.8; }
  .hero-meta { margin-top: 22px; }
  .enter-button { height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
}
