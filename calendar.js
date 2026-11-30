const board = document.querySelector("#board");
const dialog = document.querySelector("#reveal");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let opening = false;
let boundaryTimer;
let revealTimer;
let simulatedTime = null;
const clockPanel = document.querySelector("#clock-panel");
const clockInput = document.querySelector("#gmt-time");

function schedule(date = simulatedTime ?? new Date()) {
  const day = date.getUTCMonth() === 11 ? Math.min(date.getUTCDate(), 25) : 0;
  const available = day >= 1 && day <= 24 && date.getUTCHours() >= 13;
  return { day, available };
}

// The printed artwork is shared by the frame and every door. Each door samples
// its own rectangle from the same image, so the lettering aligns at the seams.
function makeDoor(gift, index, {day: today, available}) {
  const slot = document.createElement("div");
  const x = 21 + (index % 6) * 177;
  const y = 42 + Math.floor(index / 6) * 182;
  const width = 150, height = 145;
  const atlasWidth = 1072, atlasHeight = 736;
  slot.className = gift.day < today ? "slot open" : "slot";
  slot.style.left = x / atlasWidth * 100 + "%";
  slot.style.top = y / atlasHeight * 100 + "%";
  slot.style.width = width / atlasWidth * 100 + "%";
  slot.style.height = height / atlasHeight * 100 + "%";
  slot.innerHTML = '<div class="leaf" aria-hidden="true"><span class="face front"></span><span class="face back"></span></div><button class="trigger" type="button"></button>';
  const front = slot.querySelector(".front");
  front.textContent = gift.day;
  front.style.backgroundSize = (atlasWidth / width * 100) + "% " + (atlasHeight / height * 100) + "%";
  front.style.backgroundPosition = (x / (atlasWidth - width) * 100) + "% " + (y / (atlasHeight - height) * 100) + "%";
  const button = slot.querySelector("button");
  button.disabled = !available || gift.day !== today;
  const state = gift.day < today ? "already open" : !button.disabled ? "open your gift" : "locked";
  button.setAttribute("aria-label", `Door ${gift.day}, ${state}`);
  button.addEventListener("click", () => {
    if (opening) return;
    const current = schedule();
    if (!current.available || gift.day !== current.day) return render();
    opening = true;
    clearTimeout(boundaryTimer);
    button.disabled = true;
    slot.classList.add("swing");
    // Establish the closed transform before the first animated frame.
    slot.querySelector(".leaf").getBoundingClientRect();
    slot.classList.add("open");
    revealTimer = setTimeout(() => revealGift(gift), reducedMotion.matches ? 0 : 860);
  });
  return slot;
}

function celebrate() {
  const snow = document.querySelector(".snow");
  for (let i = 0; i < 32; i++) {
    const flake = document.createElement("i");
    const size = 2 + Math.random() * 4;
    flake.style.width = flake.style.height = size + "px";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDuration = 8 + Math.random() * 8 + "s";
    flake.style.animationDelay = -Math.random() * 16 + "s";
    flake.style.setProperty("--drift", (Math.random() - .5) * 100 + "px");
    snow.append(flake);
  }
  const confetti = document.querySelector(".confetti");
  for (let i = 0; i < 54; i++) {
    const piece = document.createElement("i");
    const angle = Math.random() * Math.PI * 2;
    const distance = (0.25 + Math.random() * .42) * Math.min(innerWidth, innerHeight);
    const gold = i % 4 === 0;
    piece.style.background = gold ? "#ffd45a" : ["#796eec","#a49cf9","#c7a7ed"][i % 3];
    piece.style.width = gold ? "11px" : "6px";
    piece.style.height = gold ? "11px" : "10px";
    if (gold) piece.style.clipPath = "polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)";
    piece.style.setProperty("--x", Math.cos(angle) * distance + "px");
    piece.style.setProperty("--y", Math.sin(angle) * distance + "px");
    piece.style.setProperty("--spin", Math.random() * 480 + "deg");
    confetti.append(piece);
  }
  setTimeout(() => confetti.replaceChildren(), 1300);
}

function revealGift(gift) {
  document.querySelector("#gift-title").textContent = gift.name;
  document.querySelector("#description").textContent = gift.description;
  const claim = document.querySelector("#claim");
  const channel = "#🎄ㆍChristmas";
  const position = gift.claim.indexOf(channel);
  claim.textContent = gift.claim;
  if (position !== -1) {
    const mention = document.createElement("span");
    mention.className = "channel-mention";
    mention.textContent = channel;
    claim.replaceChildren(gift.claim.slice(0, position), mention, gift.claim.slice(position + channel.length));
  }
  if (!clockPanel.hidden) dialog.append(clockPanel);
  dialog.showModal();
  dialog.querySelector("article").focus();
  if (!reducedMotion.matches) celebrate();
}

function render() {
  if (opening) return;
  const now = simulatedTime ?? new Date();
  const current = schedule(now);
  board.replaceChildren(...doors.map((gift, index) => makeDoor(gift, index, current)));
  const notice = document.querySelector("#status");
  notice.hidden = now.getUTCHours() >= 13 || current.day === 25;
  notice.textContent = notice.hidden ? "" : current.day === 0
    ? "Door 1 opens on 1 December at 1 p.m. UK time (GMT)."
    : `Door ${current.day} opens today at 1 p.m. UK time (GMT).`;
  clearTimeout(boundaryTimer);
  if (!simulatedTime) {
    const next = new Date(now);
    next.setUTCHours(now.getUTCHours() < 13 ? 13 : 24, 0, 0, 0);
    boundaryTimer = setTimeout(render, next - now);
  }
}

function setTestTime(date) {
  clearTimeout(revealTimer);
  if (dialog.open) dialog.close();
  document.body.append(clockPanel);
  document.querySelector(".snow").replaceChildren();
  document.querySelector(".confetti").replaceChildren();
  opening = false;
  simulatedTime = date;
  clockInput.value = (date ?? new Date()).toISOString().slice(0, 16);
  document.querySelector("#clock-mode").textContent = date ? "Simulated GMT" : "Live GMT";
  render();
}

window.clock = function clock() {
  if (dialog.open) dialog.append(clockPanel);
  clockInput.value = (simulatedTime ?? new Date()).toISOString().slice(0, 16);
  clockPanel.hidden = false;
  clockPanel.open = true;
};

clockInput.addEventListener("input", () => {
  if (clockInput.value && clockInput.validity.valid) setTestTime(new Date(clockInput.value + "Z"));
});
clockPanel.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (!button.dataset.time) return setTestTime(null);
  const date = simulatedTime ?? new Date();
  const day = date.getUTCMonth() === 11 && date.getUTCDate() <= 24
    ? date.toISOString().slice(0, 10) : date.getUTCFullYear() + "-12-01";
  setTestTime(new Date(day + "T" + button.dataset.time + ":00Z"));
});

dialog.addEventListener("cancel", event => event.preventDefault());
document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
window.addEventListener("pageshow", render);
render();
