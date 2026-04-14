// CSS loader and remover functions
function loadRoadmapCSS() {
  const existingLink = document.getElementById("roadmap-css");
  if (!existingLink) {
    const link = document.createElement("link");
    link.id = "roadmap-css";
    link.rel = "stylesheet";
    link.href = "roadmap-style.css";
    document.head.appendChild(link);
  }
}

function removeRoadmapCSS() {
  const existingLink = document.getElementById("roadmap-css");
  if (existingLink) {
    existingLink.remove();
  }
}

function loadInformationCSS() {
  const existingLink = document.getElementById("information-css");
  if (!existingLink) {
    const link = document.createElement("link");
    link.id = "information-css";
    link.rel = "stylesheet";
    link.href = "information-style.css";
    document.head.appendChild(link);
  }
}

function removeInformationCSS() {
  const existingLink = document.getElementById("information-css");
  if (existingLink) {
    existingLink.remove();
  }
}

function loadPretestCSS() {
  const existingLink = document.getElementById("pretest-css");
  if (!existingLink) {
    const link = document.createElement("link");
    link.id = "pretest-css";
    link.rel = "stylesheet";
    link.href = "pretest-style.css";
    document.head.appendChild(link);
  }
}

function removePretestCSS() {
  const existingLink = document.getElementById("pretest-css");
  if (existingLink) {
    existingLink.remove();
  }
}

function loadTestCSS() {
  const existingLink = document.getElementById("test-css");
  if (!existingLink) {
    const link = document.createElement("link");
    link.id = "test-css";
    link.rel = "stylesheet";
    link.href = "test-style.css";
    document.head.appendChild(link);
  }
}

function removeTestCSS() {
  const existingLink = document.getElementById("test-css");
  if (existingLink) {
    existingLink.remove();
  }
}
