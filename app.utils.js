// Roadmap progress and rendering utilities
function loadProgress() {
  const saved = localStorage.getItem("frontendRoadmapProgress");
  if (saved) {
    const progress = JSON.parse(saved);
    frontendMilestones.forEach((milestone) => {
      if (progress[milestone.id] !== undefined) {
        milestone.status = progress[milestone.id];
      }
    });
  }
}

function saveProgress() {
  const progress = {};
  frontendMilestones.forEach((milestone) => {
    progress[milestone.id] = milestone.status;
  });
  localStorage.setItem("frontendRoadmapProgress", JSON.stringify(progress));
}

function calculateProgress() {
  const completed = frontendMilestones.filter(
    (m) => m.status === "completed",
  ).length;
  return Math.round((completed / frontendMilestones.length) * 100);
}

function getNodeIcon(status) {
  switch (status) {
    case "completed":
      return `<span class="material-symbols-outlined">check_circle</span>`;
    case "in-progress":
      return `<span class="material-symbols-outlined">bolt</span>`;
    case "locked":
      return `<span class="material-symbols-outlined">lock</span>`;
    default:
      return `<span class="material-symbols-outlined">circle</span>`;
  }
}

function renderNode(milestone, index) {
  const { status, position, phase, title, description, id } = milestone;

  let statusBadge = "";
  if (status === "completed") {
    statusBadge = `
      <div class="node-status-badge">
        <span>COMPLETED</span>
      </div>
    `;
  } else if (status === "in-progress") {
    statusBadge = `
      <span class="pulse-dot"></span>
    `;
  }

  let actionButton = "";
  if (status === "in-progress") {
    actionButton = `
      <button class="resume-btn" onclick="handleResume('${id}')">RESUME LEARNING</button>
    `;
  } else if (status === "completed" && index < frontendMilestones.length - 1) {
    const nextMilestone = frontendMilestones[index + 1];
    if (nextMilestone.status === "locked") {
      actionButton = `
        <button class="resume-btn" onclick="handleUnlock('${nextMilestone.id}')">UNLOCK NEXT</button>
      `;
    }
  }

  const clickHandler =
    status !== "locked" ? `onclick="handleInformationClick('${id}')"` : "";
  const cursorClass = status !== "locked" ? "cursor-pointer" : "";

  return `
    <div class="snake-node ${status} ${position} ${cursorClass}" data-id="${id}" ${clickHandler}>
      <div class="node-circle">
        ${getNodeIcon(status)}
      </div>
      <div class="node-content">
        <span class="node-phase">${phase}</span>
        <h3>${title}</h3>
        <p>${description}</p>
        ${statusBadge}
        ${actionButton}
      </div>
    </div>
  `;
}
