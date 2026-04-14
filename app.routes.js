// Routes and rendering engine
const routes = {
  "/": {
    template: () => {
      removeRoadmapCSS();
      removeInformationCSS();
      removePretestCSS();
      removeTestCSS();
      return `
        <!-- Main Content Canvas -->
        <main>
          <!-- Atmospheric Background Decorative Elements -->
          <div class="atmosphere-glow primary"></div>
          <div class="atmosphere-glow secondary"></div>

          <!-- Header Section -->
          <div class="header-section">
            <h1>Forging Your <span class="highlight text-glow">Future</span></h1>
            <p>Choose your specialization within the neural grid. Each pathway offers a distinct set of bioluminescent protocols and architectural patterns.</p>
          </div>

          <!-- Role Selection Grid -->
          <div class="role-grid">
            <!-- Frontend Card -->
            <a class="role-card" href="/frontend" data-link>
              <!-- Hover Glow Effect -->
              <div class="card-glow primary"></div>

              <div class="card-content">
                <div class="card-header">
                  <div class="icon-wrapper">
                    <img src="/images/icons/frontend-icon.svg" alt="Frontend icon" />
                  </div>
                  <span class="protocol-badge">Protocol 01</span>
                </div>
                <h2 class="card-title primary-title">Frontend Architect</h2>
                <p class="card-description">Master the visual interface and user experience protocols. Construct high-fidelity digital environments with react-flow and neural-css.</p>
              </div>

              <div class="card-footer">
                <div class="tech-tags">
                  <span class="tech-tag primary-tag">HTML</span>
                  <span class="tech-tag primary-tag">CSS</span>
                  <span class="tech-tag primary-tag">REACT</span>
                </div>
                <span class="material-symbols-outlined arrow-icon primary-arrow">arrow_forward_ios</span>
              </div>

              <!-- Decorative Background Image -->
              <div class="card-bg-image">
                <img src="/images/Background-for-frontend.svg" alt="Frontend concept" />
              </div>
            </a>

            <!-- Backend Card -->
            <a class="role-card" href="/backend" data-link>
              <!-- Hover Glow Effect -->
              <div class="card-glow secondary"></div>

              <div class="card-content">
                <div class="card-header">
                  <div class="icon-wrapper">
                    <img src="/images/icons/Backend-icon.svg" alt="Backend icon" />
                  </div>
                  <span class="protocol-badge">Protocol 02</span>
                </div>
                <h2 class="card-title secondary-title">Backend Engineer</h2>
                <p class="card-description">Architect the core logic and neural data-streams. Manage complex server ecosystems and secure decentralized storage clusters.</p>
              </div>

              <div class="card-footer">
                <div class="tech-tags">
                  <span class="tech-tag secondary-tag">NODE.JS</span>
                  <span class="tech-tag secondary-tag">POSTGRES</span>
                  <span class="tech-tag secondary-tag">DOCKER</span>
                </div>
                <span class="material-symbols-outlined arrow-icon secondary-arrow">arrow_forward_ios</span>
              </div>

              <!-- Decorative Background Image -->
              <div class="card-bg-image">
                <img src="/images/Background-for-backend.svg" alt="Backend concept" />
              </div>
            </a>
          </div>
        </main>
      `;
    },
    className: "home",
  },
  "/frontend": {
    template: () => {
      loadProgress();
      loadRoadmapCSS();
      removeInformationCSS();
      removePretestCSS();
      removeTestCSS();
      return renderRoadmap();
    },
    className: "frontend",
  },
  "/information/:id": {
    template: (params) => {
      removeRoadmapCSS();
      loadInformationCSS();
      removePretestCSS();
      removeTestCSS();
      return renderInformationPage(params.id);
    },
    className: "information",
  },
  "/pretest/:id": {
    template: (params) => {
      removeRoadmapCSS();
      removeInformationCSS();
      removeTestCSS();
      loadPretestCSS();
      return renderPretestPage(params.id);
    },
    className: "pretest",
  },
  "/test/:id": {
    template: (params) => {
      removeRoadmapCSS();
      removeInformationCSS();
      removePretestCSS();
      loadTestCSS();
      return renderTestPage(params.id);
    },
    className: "test",
  },
  "/test-results/:id": {
    template: (params) => {
      removeRoadmapCSS();
      removeInformationCSS();
      removePretestCSS();
      loadTestCSS();
      const urlParams = new URLSearchParams(window.location.search);
      const score = parseInt(urlParams.get("score")) || 0;
      const total = parseInt(urlParams.get("total")) || 10;
      return renderTestResultsPage(params.id, score, total);
    },
    className: "test-results",
  },
  "/backend": {
    template: () => {
      removeRoadmapCSS();
      removeInformationCSS();
      removePretestCSS();
      removeTestCSS();
      return `
        <main>
          <div class="header-section">
            <h1>Backend <span class="highlight text-glow">Roadmap</span></h1>
          </div>
        </main>
      `;
    },
    className: "backend",
  },
};

function navigate(path) {
  history.pushState({}, "", path);
  render();
}

function matchRoute(path, routePattern) {
  if (!routePattern.includes(":")) {
    return path === routePattern ? {} : null;
  }

  const routeSegments = routePattern.split("/");
  const pathSegments = path.split("/");

  if (routeSegments.length !== pathSegments.length) {
    return null;
  }

  const params = {};
  for (let i = 0; i < routeSegments.length; i++) {
    if (routeSegments[i].startsWith(":")) {
      params[routeSegments[i].slice(1)] = pathSegments[i];
    } else if (routeSegments[i] !== pathSegments[i]) {
      return null;
    }
  }

  return params;
}

function render() {
  const path = window.location.pathname;
  let view = null;
  let params = {};

  for (const [routePattern, routeData] of Object.entries(routes)) {
    const matchedParams = matchRoute(path, routePattern);
    if (matchedParams !== null) {
      view = routeData;
      params = matchedParams;
      break;
    }
  }

  if (!view) {
    view = { template: notFound, className: "not-found" };
  }

  app.innerHTML = view.template(params);
  document.body.className = view.className;

  if (window.location.pathname.startsWith("/test-results/")) {
    const score =
      parseInt(new URLSearchParams(window.location.search).get("score")) || 0;
    animateScore(score);

    // Update milestone status if test passed
    const milestoneId = window.location.pathname.split("/")[2];
    const total =
      parseInt(new URLSearchParams(window.location.search).get("total")) || 10;
    const percentage = Math.round((score / total) * 100);
    updateMilestoneStatus(milestoneId, percentage >= 75);
    saveProgress();
  }
}
