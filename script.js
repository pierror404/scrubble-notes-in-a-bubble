// ============================================================
// 1. Bolla interattiva nella Hero
// ============================================================
const heroBolla = document.getElementById("heroBolla");
const heroRadiale = document.getElementById("heroRadiale");
const bollaHint = document.getElementById("bollaHint");

if (heroBolla && heroRadiale) {
  heroBolla.addEventListener("click", () => {
    const isOpen = heroRadiale.classList.toggle("aperto");
    heroBolla.classList.toggle("aperta", isOpen);
    bollaHint.textContent = isOpen ? "Scegli un'azione!" : "Clicca la bolla!";
    sparaBollicine(heroBolla, 8);
  });

  heroRadiale.querySelectorAll(".opz-demo").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      sparaBollicine(btn, 6);
      bollaHint.textContent = `Selezionato: ${btn.title}`;
      heroRadiale.classList.remove("aperto");
      heroBolla.classList.remove("aperta");
    });
  });
}

// ============================================================
// 2. Effetto bollicine che scoppiano (stesso stile di bozza.js)
// ============================================================
function sparaBollicine(elemento, count = 14) {
  const rect = elemento.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  for (let i = 0; i < count; i++) {
    const b = document.createElement("span");
    b.className = "bollicina";
    const size = 8 + Math.random() * 12;
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 45 + Math.random() * 65;

    b.style.width = `${size}px`;
    b.style.height = `${size}px`;
    b.style.left = `${cx}px`;
    b.style.top = `${cy}px`;
    b.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    b.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);

    document.body.appendChild(b);
    setTimeout(() => b.remove(), 700);
  }
}

// ============================================================
// 3. Rilevamento automatico OS per il pulsante Download
// ============================================================
const osBadge = document.getElementById("osBadge");
const primaryDownloadBtn = document.getElementById("primaryDownloadBtn");

function detectOS() {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("win")) {
    return { name: "Windows", label: "Scarica per Windows (.exe)" };
  }
  if (ua.includes("mac")) {
    return { name: "macOS", label: "Versione Mac in arrivo" };
  }
  if (ua.includes("linux")) {
    return { name: "Linux", label: "Versione Linux in arrivo" };
  }
  return { name: "Desktop", label: "Scarica Scrubble" };
}

if (osBadge && primaryDownloadBtn) {
  const os = detectOS();
  osBadge.textContent = `Sistema rilevato: ${os.name}`;
  primaryDownloadBtn.textContent = os.label;
  if (os.name === "macOS" || os.name === "Linux") {
    primaryDownloadBtn.removeAttribute("href");
    primaryDownloadBtn.setAttribute("aria-disabled", "true");
  }
}

// Copia comandi terminale
const copyCmdBtn = document.getElementById("copyCmdBtn");
if (copyCmdBtn) {
  copyCmdBtn.addEventListener("click", () => {
    const cmd = `git clone https://github.com/pierror404/scrubble.git\ncd scrubble\npython -m src.ui.app`;
    navigator.clipboard.writeText(cmd).then(() => {
      copyCmdBtn.textContent = "Copiato!";
      setTimeout(() => (copyCmdBtn.textContent = "Copia comandi"), 2000);
    });
  });
}

// ============================================================
// 4. Simulatore Interattivo della UI
// ============================================================
const initialData = {
  Matematica: ["Lezione 01 - Limiti.pdf", "Lezione 02 - Derivate.pdf", "Lezione 03 - Serie.pdf"],
  Italiano: ["Lezione 01 - Dante.pdf", "Lezione 02 - Petrarca.pdf"],
  Storia: ["Lezione 01 - Rivoluzione.pdf"]
};

const colors = ["var(--burro)", "var(--menta)", "var(--rosa)"];
let stateData = JSON.parse(JSON.stringify(initialData));
let currentMateria = "Matematica";

const demoMaterieList = document.getElementById("demoMaterieList");
const demoCapitoliList = document.getElementById("demoCapitoliList");
const demoMateriaTitle = document.getElementById("demoMateriaTitle");
const demoGeneraBtn = document.getElementById("demoGeneraBtn");
const demoResetBtn = document.getElementById("demoResetBtn");
const demoLessonTitle = document.getElementById("demoLessonTitle");
const demoProgressArea = document.getElementById("demoProgressArea");
const demoProgress = document.getElementById("demoProgress");
const demoProgressText = document.getElementById("demoProgressText");

function renderDemo() {
  if (!demoMaterieList) return;
  demoMaterieList.innerHTML = "";
  Object.keys(stateData).forEach((mat, idx) => {
    const btn = document.createElement("button");
    btn.className = `demo-item-btn materia ${mat === currentMateria ? "active" : ""}`;
    btn.innerHTML = `<span class="demo-dot" style="background:${colors[idx % colors.length]}"></span> ${mat}`;
    btn.onclick = () => {
      currentMateria = mat;
      renderDemo();
    };
    demoMaterieList.appendChild(btn);
  });

  demoMateriaTitle.textContent = currentMateria;
  demoCapitoliList.innerHTML = "";
  stateData[currentMateria].forEach((pdf, idx) => {
    const btn = document.createElement("button");
    btn.className = `demo-item-btn ${idx === stateData[currentMateria].length - 1 ? "active" : ""}`;
    btn.textContent = pdf;
    demoCapitoliList.appendChild(btn);
  });
}

const pipelineSteps = [
  "1/7 · Verifica file sorgente...",
  "2/7 · Trascrizione audio in corso...",
  "3/7 · Estrazione testo dalle slide...",
  "4/7 · Fusione con gli appunti...",
  "5/7 · Strutturazione del capitolo...",
  "6/7 · Impaginazione tipografica...",
  "7/7 · Generazione PDF completata!"
];

if (demoGeneraBtn) {
  demoGeneraBtn.addEventListener("click", () => {
    const rawTitle = demoLessonTitle.value.trim() || "Nuovo Capitolo";
    const fileName = rawTitle.endsWith(".pdf") ? rawTitle : `${rawTitle}.pdf`;

    demoGeneraBtn.disabled = true;
    demoProgressArea.hidden = false;
    sparaBollicine(demoGeneraBtn, 16);

    let step = 0;
    demoProgress.value = 0;
    demoProgressText.textContent = pipelineSteps[0];

    const interval = setInterval(() => {
      step++;
      demoProgress.value = step;
      demoProgressText.textContent = pipelineSteps[Math.min(step, pipelineSteps.length - 1)];

      if (step >= 7) {
        clearInterval(interval);
        if (!stateData[currentMateria].includes(fileName)) {
          stateData[currentMateria].push(fileName);
        }
        renderDemo();
        setTimeout(() => {
          demoProgressArea.hidden = true;
          demoGeneraBtn.disabled = false;
        }, 900);
      }
    }, 350);
  });
}

if (demoResetBtn) {
  demoResetBtn.addEventListener("click", () => {
    stateData = JSON.parse(JSON.stringify(initialData));
    demoLessonTitle.value = "Lezione 05 - Teorema di Stokes";
    renderDemo();
  });
}

renderDemo();