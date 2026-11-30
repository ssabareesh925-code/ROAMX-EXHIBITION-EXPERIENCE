
:root {
  --bg: #080907;
  --panel: #11110e;
  --gold: #c6a15b;
  --gold-light: #f2d99e;
  --gold-deep: #88652e;
  --white: #f4f0e7;
  --muted: #969083;
  --line: rgba(198, 161, 91, .22);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  height: 100%;
}

body {
  min-height: 600px;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(ellipse at 53% 40%, rgba(131, 94, 35, .14), transparent 38%),
    radial-gradient(ellipse at 8% 80%, rgba(112, 83, 37, .08), transparent 32%),
    var(--bg);
  color: var(--white);
  font-family: "Manrope", sans-serif;
}

button, a {
  font: inherit;
}

button {
  cursor: pointer;
}

.background-glow {
  position: fixed;
  width: 48vw;
  height: 48vw;
  top: 5%;
  left: 29%;
  border-radius: 50%;
  background: rgba(174, 126, 48, .055);
  filter: blur(100px);
  pointer-events: none;
}

.background-grid {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: .13;
  background-image:
    linear-gradient(rgba(198,161,91,.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(198,161,91,.045) 1px, transparent 1px);
  background-size: 70px 70px;
  mask-image: radial-gradient(ellipse at center, black, transparent 78%);
}

.noise {
  position: fixed;
  inset: 0;
  z-index: 20;
  pointer-events: none;
  opacity: .10;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.3'/%3E%3C/svg%3E");
}

.topbar {
  z-index: 10;
  height: 76px;
  min-height: 76px;
  padding: 0 5.2%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(198,161,91,.14);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--white);
  text-decoration: none;
}

.brand-symbol {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border: 1px solid var(--gold);
  color: var(--gold-light);
  font: 700 20px "Cinzel", serif;
  box-shadow: 0 0 18px rgba(198,161,91,.12);
}

.brand-name {
  font-size: 15px;
  font-weight: 800;
  letter-spacing: .28em;
}

.event-heading {
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 9px;
  letter-spacing: .2em;
}

.event-name {
  color: var(--gold-light);
  font-weight: 800;
}

.event-divider {
  width: 25px;
  height: 1px;
  background: var(--gold);
  opacity: .6;
}

.event-subtitle {
  color: var(--muted);
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 25px;
}

.edition-label {
  color: var(--gold);
  font-size: 8px;
  letter-spacing: .18em;
  display: flex;
  align-items: center;
  gap: 9px;
}

.edition-label i, .status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--gold-light);
  box-shadow: 0 0 12px var(--gold);
}

.fullscreen-btn {
  border: 1px solid rgba(198,161,91,.35);
  color: #d8c69e;
  background: rgba(198,161,91,.055);
  padding: 10px 13px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 8px;
  letter-spacing: .14em;
  transition: .25s ease;
}

.fullscreen-btn:hover {
  border-color: var(--gold-light);
  background: rgba(198,161,91,.13);
  color: var(--gold-light);
}

.fullscreen-icon {
  font-size: 17px;
  line-height: 10px;
}

.main-stage {
  width: 100%;
  max-width: 1800px;
  margin: 0 auto;
  padding: 0 5.2%;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1.08fr 1fr .62fr;
  align-items: center;
  gap: 2.5%;
  position: relative;
  z-index: 2;
}

.welcome-content {
  position: relative;
  z-index: 4;
  padding-bottom: 12px;
  animation: fadeUp 1s .15s both;
}

.welcome-kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--gold);
  font-size: 8px;
  letter-spacing: .22em;
  white-space: nowrap;
  margin-bottom: 25px;
}

.kicker-line {
  width: 24px;
  height: 1px;
  background: var(--gold);
  opacity: .65;
}

.welcome-title > span {
  display: block;
  color: #b4aa94;
  font-size: clamp(10px, .8vw, 13px);
  letter-spacing: .23em;
  margin-bottom: 12px;
}

.welcome-title h1 {
  font-size: clamp(35px, 3.35vw, 60px);
  line-height: 1.13;
  font-weight: 500;
  letter-spacing: -.055em;
}

.welcome-title h1 em {
  font-family: "Cinzel", serif;
  font-style: normal;
  font-weight: 600;
  color: var(--gold-light);
  text-shadow: 0 0 35px rgba(198,161,91,.15);
}

.welcome-message {
  margin-top: 27px;
  color: var(--gold-light);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .17em;
}

.welcome-description {
  max-width: 470px;
  margin-top: 14px;
  color: #aaa394;
  font-size: 12px;
  line-height: 2;
  font-weight: 300;
}

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 13px;
  margin-top: 30px;
}

.primary-button {
  min-width: 220px;
  height: 49px;
  padding: 0 18px;
  border: 1px solid #e5c681;
  color: #17130b;
  background: linear-gradient(110deg, #a67a35, #f2d99e 48%, #b68a43);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .15em;
  box-shadow: 0 8px 28px rgba(174,126,48,.18), inset 0 1px rgba(255,255,255,.45);
  transition: transform .25s, box-shadow .25s;
}

.primary-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 13px 35px rgba(174,126,48,.3);
}

.button-arrow {
  font-size: 18px;
}

.secondary-button {
  height: 49px;
  padding: 0 15px;
  border: 1px solid rgba(198,161,91,.28);
  display: flex;
  align-items: center;
  gap: 15px;
  color: #d4c8ad;
  text-decoration: none;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: .12em;
  background: rgba(255,255,255,.015);
  transition: .25s;
}

.secondary-button:hover {
  border-color: var(--gold);
  color: var(--gold-light);
  background: rgba(198,161,91,.08);
}

.secondary-button span {
  color: var(--gold-light);
  font-size: 15px;
}

.welcome-status {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 24px;
  color: #837b6b;
  font-size: 8px;
  letter-spacing: .13em;
}

.status-dot {
  width: 5px;
  height: 5px;
  animation: pulse 2s infinite;
}

/* Floating ROAMX emblem */

.visual-stage {
  position: relative;
  width: min(100%, 570px);
  aspect-ratio: 1;
  justify-self: center;
  display: grid;
  place-items: center;
  isolation: isolate;
  animation: fadeIn 1.2s .2s both;
}

.stage-aura {
  position: absolute;
  width: 72%;
  height: 72%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(183,133,51,.2), rgba(183,133,51,.04) 48%, transparent 72%);
  filter: blur(17px);
  animation: auraPulse 5s ease-in-out infinite;
}

.orbit {
  position: absolute;
  border: 1px solid rgba(198,161,91,.22);
  border-radius: 50%;
  pointer-events: none;
}

.orbit-one {
  width: 94%;
  height: 94%;
  border-style: dashed;
  animation: spin 75s linear infinite;
}

.orbit-two {
  width: 78%;
  height: 78%;
  border-color: rgba(242,217,158,.27);
  animation: spinBack 48s linear infinite;
}

.orbit-three {
  width: 60%;
  height: 60%;
  border-style: dotted;
  border-color: rgba(198,161,91,.3);
  animation: spin 36s linear infinite;
}

.orbit-dot {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--gold-light);
  box-shadow: 0 0 15px var(--gold);
}

.dot-one { top: 9%; left: 30%; }
.dot-two { right: 7%; top: 52%; }
.dot-three { bottom: 12%; left: 24%; width: 5px; height: 5px; }

.floating-emblem {
  position: relative;
  z-index: 3;
  width: 47%;
  aspect-ratio: 1;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at 35% 25%, rgba(255,231,176,.15), transparent 32%),
    radial-gradient(circle, #211a0e, #0c0b08 70%);
  border: 1px solid rgba(242,217,158,.75);
  box-shadow:
    0 0 0 9px rgba(198,161,91,.035),
    0 0 0 20px rgba(198,161,91,.025),
    0 0 70px rgba(198,161,91,.19),
    inset 0 0 45px rgba(198,161,91,.13);
  animation: float 5s ease-in-out infinite;
}

.emblem-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(242,217,158,.38);
  pointer-events: none;
}

.ring-a {
  inset: -12px;
  border-top-color: var(--gold-light);
  animation: spin 15s linear infinite;
}

.ring-b {
  inset: -21px;
  border-style: dashed;
  opacity: .5;
  animation: spinBack 24s linear infinite;
}

.emblem-inner {
  text-align: center;
}

.emblem-small {
  display: block;
  color: #b8a47c;
  font-size: 7px;
  letter-spacing: .35em;
}

.emblem-letter {
  margin: 1px 0 -8px;
  color: #f0dba9;
  font: 800 clamp(70px, 8vw, 120px)/1 "Cinzel", serif;
  text-shadow: 0 0 35px rgba(242,217,158,.24);
}

.emblem-name {
  font: 700 clamp(18px, 2vw, 28px) "Cinzel", serif;
  letter-spacing: .13em;
  color: #f4e4bd;
}

.emblem-name span {
  color: #a77b36;
}

.emblem-rule {
  width: 45px;
  height: 1px;
  margin: 10px auto;
  background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
}

.emblem-caption {
  color: #a89a7c;
  font-size: 6px;
  letter-spacing: .27em;
}

.side-note {
  position: absolute;
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 9px;
  color: #a99c80;
  font-size: 7px;
  letter-spacing: .14em;
  white-space: nowrap;
}

.note-index {
  color: var(--gold-light);
  font: 600 12px "Cinzel", serif;
}

.note-top { top: 22%; right: -1%; }
.note-bottom { bottom: 20%; left: -1%; }

.visual-coordinate {
  position: absolute;
  bottom: 2%;
  right: 4%;
  color: #756c5b;
  font-size: 7px;
  letter-spacing: .22em;
}

/* Vision card */

.welcome-card {
  align-self: center;
  padding: 24px 22px;
  border: 1px solid rgba(198,161,91,.27);
  background:
    linear-gradient(145deg, rgba(35,29,18,.78), rgba(13,13,11,.78));
  box-shadow: 0 20px 60px rgba(0,0,0,.2), inset 0 1px rgba(255,255,255,.035);
  backdrop-filter: blur(12px);
  animation: fadeUp 1s .5s both;
}

.card-topline {
  display: flex;
  justify-content: space-between;
  color: var(--gold);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: .2em;
}

.card-star {
  font-size: 18px;
  color: var(--gold-light);
}

.card-title {
  margin-top: 30px;
  font-size: clamp(23px, 2vw, 34px);
  line-height: 1.25;
  letter-spacing: -.035em;
  font-weight: 600;
}

.card-title em {
  color: var(--gold-light);
  font-family: "Cinzel", serif;
  font-style: normal;
  font-size: .85em;
}

.welcome-card p {
  margin-top: 17px;
  color: #a69d8c;
  font-size: 10px;
  line-height: 1.9;
  font-weight: 300;
}

.card-bottom {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 28px;
  padding-top: 16px;
  border-top: 1px solid rgba(198,161,91,.2);
  color: #9b8a67;
  font-size: 7px;
  letter-spacing: .16em;
}

.card-bottom span:first-child {
  color: var(--gold-light);
  font: 700 18px "Cinzel", serif;
}

/* Cinematic rolling feature strip */

.feature-section {
  position: relative;
  z-index: 4;
  height: 112px;
  min-height: 112px;
  border-top: 1px solid rgba(198,161,91,.16);
  border-bottom: 1px solid rgba(198,161,91,.12);
  background: linear-gradient(90deg, rgba(10,10,8,.94), rgba(26,21,13,.8), rgba(10,10,8,.94));
  overflow: hidden;
}

.feature-heading {
  height: 31px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 13px;
  color: #a99876;
  font-size: 7px;
  letter-spacing: .24em;
}

.feature-heading-line {
  width: 35px;
  height: 1px;
  background: rgba(198,161,91,.38);
}

.marquee-window {
  width: 100%;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, black 7%, black 93%, transparent);
}

.marquee-track {
  width: max-content;
  display: flex;
  align-items: center;
  animation: marquee 42s linear infinite;
}

.marquee-window:hover .marquee-track {
  animation-play-state: paused;
}

.feature-item {
  min-width: 255px;
  height: 65px;
  padding: 0 30px;
  display: grid;
  grid-template-columns: 34px auto;
  grid-template-rows: 1fr 1fr;
  align-items: center;
  column-gap: 10px;
  border-right: 1px solid rgba(198,161,91,.13);
}

.feature-item > span {
  grid-row: 1 / 3;
  color: var(--gold-light);
  font-size: 23px;
  text-align: center;
  text-shadow: 0 0 14px rgba(198,161,91,.2);
}

.feature-item b {
  align-self: end;
  color: #e7dcc3;
  font-size: 9px;
  letter-spacing: .12em;
  white-space: nowrap;
}

.feature-item small {
  align-self: start;
  margin-top: 4px;
  color: #817867;
  font-size: 7px;
  letter-spacing: .1em;
  white-space: nowrap;
}

.footer {
  z-index: 5;
  height: 43px;
  min-height: 43px;
  padding: 0 5.2%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #827a6b;
  font-size: 7px;
  letter-spacing: .15em;
}

.footer span {
  color: var(--gold);
  margin: 0 5px;
}

.footer-center {
  color: #a38d62;
}

/* Animations */

@keyframes spin { to { transform: rotate(360deg); } }
@keyframes spinBack { to { transform: rotate(-360deg); } }
@keyframes marquee { to { transform: translateX(-50%); } }

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(-1deg); }
  50% { transform: translateY(-12px) rotate(1deg); }
}

@keyframes auraPulse {
  0%, 100% { transform: scale(.92); opacity: .65; }
  50% { transform: scale(1.08); opacity: 1; }
}

@keyframes pulse {
  0%, 100% { opacity: .5; box-shadow: 0 0 5px var(--gold); }
  50% { opacity: 1; box-shadow: 0 0 15px var(--gold-light); }
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(.95); }
  to { opacity: 1; transform: scale(1); }
}

/* Laptop / Full HD fit */

@media (min-width: 1500px) and (min-height: 850px) {
  .topbar { height: 82px; min-height: 82px; }
  .main-stage { gap: 3%; }
  .visual-stage { width: min(100%, 640px); }
  .welcome-card { padding: 30px 26px; }
  .feature-section { height: 120px; min-height: 120px; }
  .footer { height: 48px; min-height: 48px; }
}

@media (max-height: 850px) and (min-width: 1001px) {
  .topbar { height: 62px; min-height: 62px; }
  .main-stage { gap: 2%; }
  .visual-stage { width: min(100%, 470px); }
  .welcome-content { padding-bottom: 0; }
  .welcome-kicker { margin-bottom: 16px; }
  .welcome-message { margin-top: 18px; }
  .welcome-description { margin-top: 9px; line-height: 1.7; }
  .hero-actions { margin-top: 19px; }
  .welcome-status { margin-top: 15px; }
  .welcome-card { padding: 18px; }
  .card-title { margin-top: 18px; }
  .card-bottom { margin-top: 18px; }
  .feature-section { height: 94px; min-height: 94px; }
  .footer { height: 35px; min-height: 35px; }
}

@media (max-width: 1100px) {
  body { min-height: 100vh; height: auto; overflow-x: hidden; overflow-y: auto; }
  .main-stage {
    grid-template-columns: 1fr 1fr;
    padding-top: 35px;
    padding-bottom: 35px;
  }
  .welcome-content { grid-column: 1 / -1; text-align: center; }
  .welcome-kicker, .hero-actions, .welcome-status { justify-content: center; }
  .welcome-description { margin-inline: auto; }
  .visual-stage { grid-column: 1; width: min(100%, 480px); }
  .welcome-card { grid-column: 2; }
}

@media (max-width: 650px) {
  .topbar { height: 65px; min-height: 65px; padding: 0 18px; }
  .event-heading { display: none; }
  .edition-label { display: none; }
  .main-stage { display: flex; flex-direction: column; padding: 42px 20px 30px; }
  .welcome-title h1 { font-size: clamp(31px, 8vw, 44px); }
  .welcome-kicker { font-size: 7px; }
  .welcome-description { font-size: 11px; }
  .hero-actions { flex-direction: column; }
  .primary-button, .secondary-button { width: min(100%, 270px); }
  .visual-stage { width: min(100%, 410px); margin: 20px 0; }
  .welcome-card { width: 100%; max-width: 410px; }
  .feature-section { height: 100px; min-height: 100px; }
  .footer { height: auto; min-height: 58px; padding: 12px; flex-direction: column; gap: 7px; text-align: center; }
  .footer-center { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
