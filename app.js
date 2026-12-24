/* =========================================================
   Winnie-Mae's Magical Christmas Book — App & Imposition
   ========================================================= */

const STORY_PAGES = [
  {
    page: 1,
    kind: "cover",
    theme: "theme-cover",
    badge: "Top of the Nice List • New Holland Edition 2026",
    title: "Winnie-Mae’s Magical Christmas Book",
    subtitle: "A Special Story From Santa Claus & His Reindeer",
    footer: "Specially Made for Winnie-Mae • Age 5 ⭐",
    image: "images/page-01.jpg",
    alt: "Cartoon Santa Claus waving happily beside Rudolph in a snowy Christmas Eve sky",
  },
  {
    page: 2,
    kind: "certificate",
    theme: "theme-certificate",
    kicker: "Official North Pole Proclamation",
    title: "Top of the Nice List Certificate!",
    image: "images/page-02.jpg",
    alt: "Cheerful elves and a baby reindeer holding a glowing golden star trophy",
    lines: [
      "By royal sleigh decree, this officially certifies that <strong>Winnie-Mae</strong> (age 5), living in <strong>New Holland</strong>, is number one — the very <strong>TOP OF SANTA’S NICE LIST</strong> for Christmas 2026!",
      "For super reading, sparkling singing, kind-hearted smiles, and wonderful Christmas cheer all year long.",
    ],
    seal: "⭐ Signed: Santa Claus, Rudolph & the North Pole Elves • #1 Nice List ⭐",
  },
  {
    page: 3,
    kind: "story",
    theme: "",
    kicker: "Chapter 1 • Off We Go!",
    title: "Flying Straight to New Holland!",
    image: "images/page-03.jpg?v=11",
    alt: "Santa flying his red sleigh pulled by reindeer above a snowy English village",
    lines: [
      "Jingle-jangle! Up above the snowy starry night, Santa packed his shiny sleigh and pulled the ribbons tight.",
      "“Hold on, reindeer!” Santa cheered with a twinkle in his eye. “We’re flying off to <strong>New Holland</strong> across the winter sky!”",
      "For Rudolph had a secret that made his red nose glow: a super-special five-year-old was waiting down below!",
    ],
  },
  {
    page: 4,
    kind: "story",
    theme: "",
    kicker: "Chapter 2 • Super Reader",
    title: "Read to the Beat Superstar!",
    image: "images/page-04.jpg?v=6",
    alt: "Warm realistic photo of Winnie-Mae with blonde hair and purple glasses in a red Christmas jumper reading a glowing storybook",
    lines: [
      "The elves all tapped their pointy shoes and clapped a happy beat when Santa read the shiny news from Winnie-Mae’s sweet street.",
      "“You smashed the <strong>‘Read to the Beat’</strong> challenge!” Santa laughed with pride. “Every single book you read made magic grow inside!”",
      "Even Dasher tried to read along, bobbing left and right, while golden musical sparkles danced into the starry night!",
    ],
  },
  {
    page: 5,
    kind: "story",
    theme: "",
    kicker: "Chapter 3 • Centre Stage",
    title: "Star of the Christmas Play!",
    image: "images/page-05.jpg",
    alt: "Cute 5-year-old cartoon girl dressed as a sparkling Christmas star on a glowing school stage",
    lines: [
      "Up at the North Pole workshop, Santa peeked through his snow-globe glass and gasped, “Look, Rudolph! It’s <strong>Winnie-Mae</strong> shining bright with her whole class!”",
      "Up on stage in her <strong>Christmas play</strong>, she beamed so brave and true that Donner and Blitzen cheered so loud their bells went jingle-doo!",
      "Santa whispered, “Bravo, superstar!” and dropped a golden pin right beside her smiling name to celebrate her win.",
    ],
  },
  {
    page: 6,
    kind: "story",
    theme: "",
    kicker: "Chapter 4 • Sweet Songs",
    title: "Singing in the School Choir!",
    image: "images/page-06.jpg",
    alt: "Happy children in festive Christmas jumpers singing carols while Rudolph peeks through a snowy window",
    lines: [
      "Then floating past the fluffy clouds came a tune so merry and clear — it was <strong>Winnie-Mae</strong> singing carols in her wonderful <strong>school choir</strong>!",
      "Her happy voice soared higher than the treetops white with snow, making all nine reindeer hum along and tap each frosty toe.",
      "“What lovely singing!” Santa beamed, wiping away a tear. “That’s the very best Christmas music I have heard all year!”",
    ],
  },
  {
    page: 7,
    kind: "story",
    theme: "theme-kpop",
    kicker: "Chapter 5 • K-Pop Magic",
    title: "K-Pop Sparkle & Rumi!",
    image: "images/page-07.jpg?v=6",
    alt: "Cartoon K-pop superstar with long purple braid in a bright yellow jacket on a rainbow stage with a dancing reindeer",
    lines: [
      "Now Santa knows a brilliant fact (his elves love dancing too!): you adore awesome <strong>K-pop</strong> tunes and bright star-powered grooves!",
      "And <strong>Rumi</strong> is your favourite hero, with her purple braid so cool — bringing fearless sparkles everywhere, at home and out at school!",
      "The reindeer tried a K-pop dance right out there in the snow… though Dasher tangled his antlers in tinsel — oh no, ho-ho-ho!",
    ],
  },
  {
    page: 8,
    kind: "story",
    theme: "theme-certificate",
    kicker: "Chapter 6 • The Big Scroll",
    title: "Right at the Top of the Nice List!",
    image: "images/page-08.jpg",
    alt: "Beaming Santa Claus holding a glowing golden scroll covered in shining stars with cheering elves",
    lines: [
      "So Santa opened up his giant golden book tonight, and checked it once, then checked it twice beneath the lantern light.",
      "With glowing stars and rainbow sparks and glitter shining free, right at the <strong>VERY TOP of the Nice List</strong> was a name for all to see…",
      "<strong>WINNIE-MAE — NUMBER ONE!</strong> “No wonder,” Santa chuckled wide. “You bring so much joy, kindness, and sparkle far and wide!”",
    ],
  },
  {
    page: 9,
    kind: "story",
    theme: "",
    kicker: "Chapter 7 • Reindeer Cheers",
    title: "Hip, Hip, Hooray From Every Reindeer!",
    image: "images/page-09.jpg",
    alt: "Friendly cartoon reindeer led by Rudolph holding mugs of hot chocolate with marshmallows",
    lines: [
      "Dasher, Dancer, Prancer, Vixen, Comet, Cupid too, Donner, Blitzen and bright-nosed <strong>Rudolph</strong> raised their mugs for you!",
      "With fluffy melted marshmallows and peppermint swirls on top, they shouted, <em>“Hip, hip, hooray for Winnie-Mae!”</em> and did a reindeer hop!",
      "“We’re saving our very fastest flight for Christmas Eve,” they grinned. “So wait until you hear our bells come dancing on the wind!”",
    ],
  },
  {
    page: 10,
    kind: "story",
    theme: "theme-rainbow",
    kicker: "Chapter 8 • Monday Adventures",
    title: "Daddy Paul, Poppy & Rainbows!",
    image: "images/page-10.jpg?v=10",
    alt: "Adorable black, tan and white cartoon chihuahua wearing a red bow beside a glowing rainbow and Christmas presents",
    lines: [
      "Santa loves your special <strong>Monday nights</strong> — the cosiest start to the week! First, off to <strong>Daddy Paul’s</strong> house you go with happy giggles on each cheek.",
      "There’s cuddles and a waggy tail from <strong>Poppy</strong>, Paul’s lovely dog! (Rudolph thinks Poppy deserves a tasty biscuit and a big soft Christmas hug!)",
      "Then off you skip to <strong>Rainbows</strong> every Monday night to play, earning shiny badges, making crafts, and laughing the night away!",
    ],
  },
  {
    page: 11,
    kind: "story",
    theme: "",
    kicker: "Chapter 9 • Home Sweet Home",
    title: "Mum Sally, Yeonie & Connor!",
    image: "images/page-11.jpg",
    alt: "Warm magical living room with four stockings by a glowing fireplace and wrapped Christmas presents",
    lines: [
      "Back home in snowy <strong>New Holland</strong>, where fairy lights softly gleam, lives the very best Christmas team that any elf could dream!",
      "<strong>Mum Sally</strong> fills the house with hugs, warm cocoa, and smiles so bright, alongside your oldest sister <strong>Yeonie</strong>, making every evening right.",
      "And your brother <strong>Connor</strong> adds the jokes and festive Christmas cheer — Santa’s elves agree your home is full of love all year!",
    ],
  },
  {
    page: 12,
    kind: "story",
    theme: "theme-football",
    kicker: "Chapter 10 • Goal Time!",
    title: "Man United & Cunha vs Uncle Rob!",
    image: "images/page-12.jpg",
    alt: "Playful cartoon Rudolph wearing a bright red number 10 football jersey with a football in a snowy garden",
    lines: [
      "Now Santa heard a cheeky cheer echoing across the pitch: you shout for <strong>Manchester United</strong> and your favourite star — <strong>Cunha</strong> — makes every game feel rich!",
      "When <strong>Uncle Rob</strong> cheers for <strong>Arsenal</strong>, Santa gives a playful grin: <em>“Red is a lovely colour, Rob… but go on Cunha for the win!”</em>",
      "Even Rudolph kicked a snowball goal right past a frosty snowman keeper — though Santa had to blow the whistle before the elves jumped deeper!",
    ],
  },
  {
    page: 13,
    kind: "story",
    theme: "",
    kicker: "Chapter 11 • Family Magic",
    title: "Big Christmas Hugs for Everyone!",
    image: "images/page-13.jpg",
    alt: "Glowing snowy village square with Christmas tree, candy canes, snowmen, and golden hearts",
    lines: [
      "Before we land the sleigh tonight, Santa sends big hugs to your brilliant brothers <strong>My Nathy</strong> and <strong>My Craig</strong>, and your lovely sister <strong>Narna</strong> too!",
      "Merry cheers for sister <strong>Shelly</strong> and sweet little <strong>Lily</strong> so bright, plus <strong>Auntie Alison</strong> and <strong>Uncle Rob</strong> on this sparkling winter night!",
      "And jolly high-fives for <strong>Ryan</strong>, <strong>Sophia</strong>, and <strong>Sam</strong> as Christmas bells chime clear — wishing your whole wonderful family a magical New Year!",
    ],
  },
  {
    page: 14,
    kind: "story",
    theme: "theme-night",
    kicker: "Chapter 12 • Follow the Lights!",
    title: "The Flashing Tree in the Front Window!",
    image: "images/page-14.jpg?v=9",
    alt: "Cozy snowy house with a glowing Christmas tree covered in bright flashing lights right in the front window",
    lines: [
      "On Christmas Eve in <strong>New Holland</strong>, Santa doesn’t need a map or a clue, because your house shines the brightest of all beneath the midnight blue!",
      "Right there in the <strong>front window</strong> stands your magical <strong>Christmas tree</strong>, with its twinkling <strong>lights flashing</strong> cheerfully for Santa’s sleigh to see!",
      "“Aha! Down there!” cries Rudolph, dipping low beneath the moon. “The flashing tree is calling us — we’ll be on the roof quite soon!”",
    ],
  },
  {
    page: 15,
    kind: "story",
    theme: "theme-night",
    kicker: "Goodnight From the North Pole",
    title: "Merry Christmas, Winnie-Mae!",
    image: "images/page-15.jpg",
    alt: "Smiling Santa Claus placing presents under a glowing tree next to a mince pie, milk, and carrot for Rudolph",
    lines: [
      "So snuggle up beneath your duvet and close your sleepy eyes. Dream of K-pop stars, snowy rainbows, and sleigh bells in the skies.",
      "Leave a crunchy carrot for Rudolph if you’d like to say hello, and when the morning sunshine peeks, run downstairs nice and slow…",
      "Because magic will be waiting beneath your flashing Christmas tree! <strong>We are SO proud of you, Winnie-Mae.</strong><br><em>With love &amp; sleigh bells, Santa Claus, Rudolph &amp; all the Reindeer 🎅🦌❤️</em>",
    ],
  },
  {
    page: 16,
    kind: "back",
    theme: "theme-back",
    badge: "North Pole Airmail • Certified Nice List",
    title: "Made Especially for Winnie-Mae",
    subtitle: "New Holland • Christmas 2026",
    footer: "With love from Santa Claus, Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen & Rudolph",
    image: "images/page-16.jpg",
    alt: "Snowy North Pole wooden signpost with red ribbon, holly, glowing cottages, and starry sky",
    stamp: "POSTED FROM SANTA’S WORKSHOP • NORTH POLE • #1 NICE LIST",
  },
];

/**
 * Exact saddle-stitch booklet imposition maths for a folded A4 booklet.
 * For 16 pages (4 A4 sheets, 8 printed sides):
 *   Sheet 1: Side A [16 | 1],  Side B [2 | 15]
 *   Sheet 2: Side A [14 | 3],  Side B [4 | 13]
 *   Sheet 3: Side A [12 | 5],  Side B [6 | 11]
 *   Sheet 4: Side A [10 | 7],  Side B [8 | 9]
 */
function computeBookletSheets(totalPages = 16) {
  const numSheets = totalPages / 4;
  const sides = [];
  for (let k = 1; k <= numSheets; k++) {
    const sideALeft = totalPages - 2 * (k - 1);
    const sideARight = 2 * k - 1;
    const sideBLeft = 2 * k;
    const sideBRight = totalPages - 2 * k + 1;

    sides.push({
      id: `sheet-${k}-a`,
      sheetNum: k,
      side: "A",
      sideLabel: "Front",
      left: sideALeft,
      right: sideARight,
      hint:
        k === 1
          ? "Put a fresh A4 sheet into your printer and print this side first (Back Cover on left, Front Cover on right)."
          : `Put a fresh A4 sheet into your printer and print this front side (Page ${sideALeft} | Page ${sideARight}).`,
    });

    sides.push({
      id: `sheet-${k}-b`,
      sheetNum: k,
      side: "B",
      sideLabel: k === numSheets ? "Back / Centre Spread" : "Back",
      left: sideBLeft,
      right: sideBRight,
      hint:
        k === numSheets
          ? "Take Sheet 4 out, flip horizontally like turning a page, put it back in, and print this centre spread (Page 8 | Page 9)."
          : `Take Sheet ${k} out, flip horizontally like turning a page, put it back in, and print this back side (Page ${sideBLeft} | Page ${sideBRight}).`,
    });
  }
  return sides;
}

const STORAGE_KEY = "winnie-mae-book-printed-v1";
let printedSet = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (Array.isArray(saved)) printedSet = new Set(saved);
} catch {
  printedSet = new Set();
}

function savePrintedSet() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...printedSet]));
  } catch {
    // Ignore storage errors in private browsing
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderStoryPage(pageNum) {
  const p = STORY_PAGES[pageNum - 1];
  if (!p) return "";

  if (p.kind === "cover") {
    return `
      <article class="book-page ${p.theme}" data-page="${p.page}">
        <div class="cover-pill">${escapeHtml(p.badge)}</div>
        <h2 class="cover-title">${escapeHtml(p.title)}</h2>
        <p class="cover-subtitle">${escapeHtml(p.subtitle)}</p>
        <div class="cover-img-wrap">
          <img src="${p.image}" alt="${escapeHtml(p.alt)}" loading="eager" />
        </div>
        <div class="cover-footer">${escapeHtml(p.footer)}</div>
      </article>
    `;
  }

  if (p.kind === "back") {
    return `
      <article class="book-page ${p.theme}" data-page="${p.page}">
        <div class="cover-pill">${escapeHtml(p.badge)}</div>
        <h2 class="cover-title">${escapeHtml(p.title)}</h2>
        <p class="cover-subtitle">${escapeHtml(p.subtitle)}</p>
        <div class="cover-img-wrap">
          <img src="${p.image}" alt="${escapeHtml(p.alt)}" loading="eager" />
        </div>
        <div class="cover-footer">${escapeHtml(p.footer)}</div>
        <div class="back-stamp">${escapeHtml(p.stamp)}</div>
      </article>
    `;
  }

  const linesHtml = p.lines.map((line) => `<p>${line}</p>`).join("");
  const sealHtml = p.seal ? `<div class="certificate-seal">${escapeHtml(p.seal)}</div>` : "";

  return `
    <article class="book-page ${p.theme}" data-page="${p.page}">
      <div class="page-header-row">
        <span class="page-kicker">${escapeHtml(p.kicker)}</span>
        <span class="page-number-badge">Page ${p.page}</span>
      </div>
      <h2 class="page-title">${escapeHtml(p.title)}</h2>
      <div class="page-img-wrap">
        <img src="${p.image}" alt="${escapeHtml(p.alt)}" loading="eager" />
      </div>
      <div class="story-box">${linesHtml}</div>
      ${sealHtml}
      <div class="page-footer-row">
        <span>Winnie-Mae • New Holland</span>
        <span>Christmas 2026 🎄</span>
      </div>
    </article>
  `;
}

function updateProgressUI(totalSides) {
  const doneCount = [...printedSet].filter((id) => id.startsWith("sheet-")).length;
  const pct = Math.round((doneCount / totalSides) * 100);
  document.getElementById("progress-label").textContent = `${doneCount} / ${totalSides} sides printed`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
}

function clearPrintingClasses() {
  document.querySelectorAll(".is-printing").forEach((el) => el.classList.remove("is-printing"));
  document.querySelectorAll(".has-printing").forEach((el) => el.classList.remove("has-printing"));
}

function printSheetElement(sheetEl, orientation) {
  clearPrintingClasses();
  const styleTag = document.getElementById("dynamic-page-style");
  styleTag.textContent = `@page { size: A4 ${orientation}; margin: 0; }`;

  sheetEl.classList.add("is-printing");
  const card = sheetEl.closest(".sheet-card");
  const panel = sheetEl.closest(".tab-panel");
  if (card) card.classList.add("has-printing");
  if (panel) panel.classList.add("has-printing");

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    clearPrintingClasses();
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);

  // Brief tick ensures styles & @page orientation apply before print dialog opens
  setTimeout(() => {
    window.print();
    setTimeout(cleanup, 1500);
  }, 60);
}

function initBookletView() {
  const sides = computeBookletSheets(STORY_PAGES.length);
  const summaryEl = document.getElementById("imposition-summary");
  const container = document.getElementById("booklet-container");

  summaryEl.innerHTML = sides
    .map(
      (s) => `
      <div class="imp-pill ${s.side === "B" ? "is-side-b" : ""}">
        <span>Sheet ${s.sheetNum} — Side ${s.side} (${s.sideLabel})</span>
        <span class="pair-tag">${s.left} | ${s.right}</span>
      </div>
    `
    )
    .join("");

  const rotateToggle = document.getElementById("toggle-rotate-back");
  const rotateDefault = rotateToggle ? rotateToggle.checked : false;

  container.innerHTML = sides
    .map((s) => {
      const checked = printedSet.has(s.id) ? "checked" : "";
      const doneCls = printedSet.has(s.id) ? "is-done" : "";
      const sideCls = s.side === "B" ? "sheet-side-back" : "sheet-side-front";
      const rotCls = s.side === "B" && rotateDefault ? "rotate-back-180" : "";
      const badgeCls = s.side === "B" ? "side-b" : "";
      const rotateBadge =
        s.side === "B"
          ? `<span class="rotate-pill ${rotateDefault ? "" : "is-off"}">↻ Auto-rotates 180° on print</span>`
          : "";
      return `
        <div class="sheet-card ${doneCls}" data-card-id="${s.id}">
          <div class="sheet-bar no-print">
            <div class="sheet-meta">
              <span class="sheet-badge ${badgeCls}">Sheet ${s.sheetNum} • Side ${s.side} (${s.sideLabel})</span>
              <span class="sheet-title">Left: Page ${s.left} &nbsp;|&nbsp; Right: Page ${s.right}</span>
              ${rotateBadge}
              <span class="sheet-hint">${escapeHtml(s.hint)}</span>
            </div>
            <div class="sheet-actions">
              <label class="done-check">
                <input type="checkbox" class="printed-toggle" data-side-id="${s.id}" ${checked} />
                <span>Mark printed</span>
              </label>
              <button type="button" class="print-btn" data-print-target="${s.id}">
                🖨️ Print Sheet ${s.sheetNum} — Side ${s.side}
              </button>
            </div>
          </div>
          <div class="sheet-preview-frame">
            <div class="a4-sheet a4-booklet show-fold-line ${sideCls} ${rotCls}" id="${s.id}">
              ${renderStoryPage(s.left)}
              ${renderStoryPage(s.right)}
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  updateProgressUI(sides.length);

  container.querySelectorAll(".print-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-print-target");
      const sheetEl = document.getElementById(targetId);
      if (sheetEl) printSheetElement(sheetEl, "landscape");
    });
  });

  container.querySelectorAll(".printed-toggle").forEach((cb) => {
    cb.addEventListener("change", () => {
      const sid = cb.getAttribute("data-side-id");
      const card = cb.closest(".sheet-card");
      if (cb.checked) {
        printedSet.add(sid);
        card?.classList.add("is-done");
      } else {
        printedSet.delete(sid);
        card?.classList.remove("is-done");
      }
      savePrintedSet();
      updateProgressUI(sides.length);
    });
  });

  document.getElementById("reset-progress-btn").addEventListener("click", () => {
    printedSet.clear();
    savePrintedSet();
    container.querySelectorAll(".printed-toggle").forEach((cb) => {
      cb.checked = false;
      cb.closest(".sheet-card")?.classList.remove("is-done");
    });
    updateProgressUI(sides.length);
  });

  const applyRotateBack = () => {
    const enabled = rotateToggle.checked;
    document.querySelectorAll(".a4-booklet.sheet-side-back").forEach((el) => {
      el.classList.toggle("rotate-back-180", enabled);
    });
    document.querySelectorAll(".rotate-pill").forEach((el) => {
      el.classList.toggle("is-off", !enabled);
      el.textContent = enabled ? "↻ Auto-rotates 180° on print" : "↻ 180° rotation off";
    });
  };
  applyRotateBack();
  rotateToggle.addEventListener("change", applyRotateBack);

  const foldToggle = document.getElementById("toggle-fold-line");
  foldToggle.addEventListener("change", () => {
    document.querySelectorAll(".a4-booklet").forEach((el) => {
      el.classList.toggle("show-fold-line", foldToggle.checked);
    });
  });
}

function initFullA4View() {
  const container = document.getElementById("full-a4-container");
  container.innerHTML = STORY_PAGES.map((p) => {
    const id = `full-page-${p.page}`;
    const isOdd = p.page % 2 === 1;
    const sheetNum = Math.ceil(p.page / 2);
    const sideLabel = isOdd ? `Sheet ${sheetNum} — Front (Odd)` : `Sheet ${sheetNum} — Back (Even)`;
    return `
      <div class="sheet-card">
        <div class="sheet-bar no-print">
          <div class="sheet-meta">
            <span class="sheet-badge ${isOdd ? "" : "side-b"}">${sideLabel}</span>
            <span class="sheet-title">Page ${p.page}: ${escapeHtml(p.title)}</span>
          </div>
          <div class="sheet-actions">
            <button type="button" class="print-btn" data-print-full="${id}">
              🖨️ Print Page ${p.page} (Full A4)
            </button>
          </div>
        </div>
        <div class="sheet-preview-frame">
          <div class="a4-sheet a4-full" id="${id}">
            ${renderStoryPage(p.page)}
          </div>
        </div>
      </div>
    `;
  }).join("");

  container.querySelectorAll("[data-print-full]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sheetEl = document.getElementById(btn.getAttribute("data-print-full"));
      if (sheetEl) printSheetElement(sheetEl, "portrait");
    });
  });
}

function initReaderView() {
  let currentPage = 1;
  const stage = document.getElementById("reader-stage");
  const pageNumEl = document.getElementById("reader-page-num");
  const jumpSel = document.getElementById("reader-jump");
  const prevBtn = document.getElementById("reader-prev");
  const nextBtn = document.getElementById("reader-next");
  const grid = document.getElementById("reader-grid");

  jumpSel.innerHTML = STORY_PAGES.map(
    (p) => `<option value="${p.page}">Page ${p.page}: ${escapeHtml(p.title)}</option>`
  ).join("");

  grid.innerHTML = STORY_PAGES.map(
    (p) => `
      <button type="button" class="thumb-btn" data-thumb-page="${p.page}">
        <img src="${p.image}" alt="${escapeHtml(p.alt)}" loading="lazy" />
        <span>Page ${p.page}</span>
      </button>
    `
  ).join("");

  function showPage(n) {
    currentPage = Math.max(1, Math.min(STORY_PAGES.length, n));
    stage.innerHTML = renderStoryPage(currentPage);
    pageNumEl.textContent = `Page ${currentPage} of ${STORY_PAGES.length}`;
    jumpSel.value = String(currentPage);
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === STORY_PAGES.length;
    grid.querySelectorAll(".thumb-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.getAttribute("data-thumb-page")) === currentPage);
    });
  }

  prevBtn.addEventListener("click", () => showPage(currentPage - 1));
  nextBtn.addEventListener("click", () => showPage(currentPage + 1));
  jumpSel.addEventListener("change", () => showPage(Number(jumpSel.value)));
  grid.querySelectorAll(".thumb-btn").forEach((b) => {
    b.addEventListener("click", () => {
      showPage(Number(b.getAttribute("data-thumb-page")));
      window.scrollTo({ top: 140, behavior: "smooth" });
    });
  });

  showPage(1);
}

function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = {
    booklet: document.getElementById("tab-booklet"),
    reader: document.getElementById("tab-reader"),
    full: document.getElementById("tab-full"),
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      Object.entries(panels).forEach(([key, panel]) => {
        panel.classList.toggle("active", key === target);
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initBookletView();
  initReaderView();
  initFullA4View();
});
