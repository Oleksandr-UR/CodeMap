// Page renderers
function renderRoadmap() {
  const progress = calculateProgress();

  // Calculate active path based on the current in-progress milestone.
  const inProgressIndex = frontendMilestones.findIndex(
    (m) => m.status === "in-progress",
  );
  const completedIndex = frontendMilestones.findLastIndex(
    (m) => m.status === "completed",
  );
  const activeIndex = inProgressIndex !== -1 ? inProgressIndex : completedIndex;

  let activePathElement = "";
  if (activeIndex >= 0) {
    const pathSegments = [
      "M 150 25 C 150 25, 850 25, 850 235",
      "S 150 445, 150 655",
      "S 850 865, 850 1075",
      "S 150 1285, 150 1495",
      "S 850 1705, 850 1915",
      "S 150 2125, 150 2125",
    ];
    const activeD = pathSegments.slice(0, activeIndex).join(" ");
    activePathElement = `
            <!-- Active Path (Glowing Emerald) -->
            <path class="active-path"
              d="${activeD}"
              fill="none"
              filter="url(#glow)"
              stroke="url(#activeGradient)"
              stroke-linecap="round"
              stroke-width="5"
            />`;
  }

  return `
    <!-- Progress Indicator Overlay -->
    <div class="progress-overlay">
      <div class="progress-bar" style="width: ${progress}%"></div>
      <div class="progress-label">Syncing Neural Path: ${progress}% Decoded</div>
    </div>

    <!-- Main Content -->
    <div class="roadmap-main">
      <!-- Background Decoration -->
      <div class="roadmap-bg">
        <div class="glow-primary"></div>
        <div class="glow-secondary"></div>
        <div class="dot-pattern"></div>
      </div>

      <div class="roadmap-container">
        <!-- Hero Text Section -->
        <header class="roadmap-header">
          <div class="badge-row">
            <span class="badge">MASTER CURRICULUM</span>
            <div class="divider"></div>
          </div>
          <h1>
            Frontend
            <span class="gradient-text">Roadmap</span>
          </h1>
          <p>The complete linear progression through the bioluminescent terminal. From basic protocols to reactive orchestration.</p>
        </header>

        <!-- The Snake Path Container -->
        <div class="snake-path-container">
          <!-- SVG Path Component -->
          <svg class="snake-svg" preserveAspectRatio="none" viewBox="0 0 1000 2200">
            <!-- Base Path -->
            <path class="base-path"
              d="M 150 25
                 C 150 25, 850 25, 850 235
                 S 150 445, 150 655
                 S 850 865, 850 1075
                 S 150 1285, 150 1495
                 S 850 1705, 850 1915
                 S 150 2125, 150 2125"
              fill="none"
              stroke="url(#pathGradient)"
              stroke-linecap="round"
              stroke-width="4"
            />
            ${activePathElement}
            <defs>
              <filter id="glow">
                <feGaussianBlur result="coloredBlur" stdDeviation="3.5" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="pathGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stop-color="#444946" />
                <stop offset="50%" stop-color="#717773" />
                <stop offset="100%" stop-color="#444946" />
              </linearGradient>
              <linearGradient id="activeGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stop-color="#69f6b8" />
                <stop offset="100%" stop-color="#a2f31f" />
              </linearGradient>
            </defs>
          </svg>

          <!-- Milestone Nodes -->
          ${frontendMilestones.map((milestone, index) => renderNode(milestone, index)).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderInformationPage(milestoneId) {
  const milestone = frontendMilestones.find((m) => m.id === milestoneId);
  if (!milestone) {
    return notFound();
  }

  const currentIndex = frontendMilestones.findIndex(
    (m) => m.id === milestoneId,
  );
  const nextMilestone = frontendMilestones[currentIndex + 1];

  const youtubeVideoId = "7_LPdttKXPc"; // Extracted from the URL

  let upNextContent = "";
  if (nextMilestone) {
    upNextContent = `
      <div class="up-next-card">
        <span class="up-next-badge">Up Next</span>
        <h5 class="up-next-title">${nextMilestone.phase}: ${nextMilestone.title}</h5>
        <p class="up-next-description">${nextMilestone.description}</p>
        <button class="up-next-link" onclick="handleUpNext('${milestoneId}')">
          START_${nextMilestone.phase.replace(/ /g, "_")}
          <span class="material-symbols-outlined">chevron_right</span>
        </button>
      </div>
    `;
  } else {
    upNextContent = `
      <div class="up-next-card">
        <span class="up-next-badge">Completed</span>
        <h5 class="up-next-title">You've completed all milestones!</h5>
        <p class="up-next-description">Congratulations on finishing your journey.</p>
      </div>
    `;
  }

  return `
    <main>

      <!-- Primary Content Area -->
      <div class="content-grid">
        <!-- Left Column: Guide & Content -->
        <div class="main-content">
          <!-- Header Section -->
          <section class="header-section">
            <div class="phase-badge">
              <span class="material-symbols-outlined" style="font-size: 14px;">public</span>
              <span>${milestone.phase}: Global Connectivity</span>
            </div>
            <h1 class="page-title">
              ${milestone.title
                .split(" ")
                .map((word, i) =>
                  i === 0 ? word : `<span class="highlight">${word}</span>`,
                )
                .join(" ")}
            </h1>
            <p class="page-description">
              ${milestone.description} Understand the core protocols and concepts that power modern web development.
            </p>
          </section>

          <!-- Test Button -->
          <div class="test-section">
            <button class="action-button test-button" onclick="startTest('${milestoneId}')">
              <span class="material-symbols-outlined">terminal</span>
              <span>START_TEST.exe</span>
            </button>
          </div>

          <!-- Guide Content -->
          <div class="content-card">
            <h3>Core Concepts</h3>
            <div class="concepts-list">
              <div class="concept-item">
                <h4 class="concept-title">
                  <span class="material-symbols-outlined">hub</span>
                  How the Internet Works
                </h4>
                <p class="concept-text">
                  At its heart, the internet is a "network of networks." It functions through a decentralized architecture where data is broken into small chunks called <span class="highlight">packets</span>. These packets travel across various routers and physical media (fiber optics, satellites, copper) using standard protocols like TCP/IP to ensure they arrive at the correct destination.
                </p>
              </div>
              <div class="concept-item">
                <h4 class="concept-title">
                  <span class="material-symbols-outlined">security</span>
                  HTTP vs HTTPS
                </h4>
                <p class="concept-text">
                  Hypertext Transfer Protocol (HTTP) is the foundation of data exchange on the web. While standard HTTP transmits data in plain text, <span class="highlight">HTTPS</span> (the 'S' stands for Secure) adds a layer of encryption via TLS/SSL. This prevents "man-in-the-middle" attacks by ensuring that data exchanged between your browser and the server remains private and untampered with.
                </p>
              </div>
              <div class="concept-item">
                <h4 class="concept-title">
                  <span class="material-symbols-outlined">language</span>
                  Browsers & Rendering Engines
                </h4>
                <p class="concept-text">
                  A web browser is more than just a window; it's a complex software environment that translates raw code (HTML, CSS, and JavaScript) into the visual interface you interact with. The <span class="highlight">rendering engine</span> (like Blink or WebKit) parses these files, builds the DOM, and calculates the layout of every pixel you see on screen.
                </p>
              </div>
              <div class="concept-item">
                <h4 class="concept-title">
                  <span class="material-symbols-outlined">dns</span>
                  Domain Name System (DNS)
                </h4>
                <p class="concept-text">
                  Think of DNS as the internet's phonebook. Computers communicate using numeric <span class="highlight">IP addresses</span> (like 142.250.190.46), which are difficult for humans to remember. DNS translates human-friendly URLs (like cyberforest.net) into these machine-readable addresses, allowing your browser to locate the specific server hosting the content you've requested.
                </p>
              </div>
            </div>
          </div>

          <!-- Terminal Section -->
          <section class="terminal-section">
            <div class="terminal-header">
              <h3>
                <span class="material-symbols-outlined">troubleshoot</span>
                Network Diagnostics in Action
              </h3>
              <p>
                This section demonstrates real-world network diagnostic tools used to inspect HTTP headers and DNS records. Commands like <span class="code-inline">curl</span> and <span class="code-inline">dig</span> provide a window into the underlying mechanics.
              </p>
            </div>
            <div class="terminal-container">
              <div class="terminal-bar">
                <div class="terminal-dots">
                  <div class="terminal-dot red"></div>
                  <div class="terminal-dot yellow"></div>
                  <div class="terminal-dot green"></div>
                </div>
                <span class="terminal-title">terminal.sh — session_042</span>
              </div>
              <div class="terminal-content">
                <div class="terminal-line">
                  <span class="line-number">01</span>
                  <code class="terminal-code">guest@cyberforest:~$ <span class="code-primary">curl -I https://cyberforest.net</span></code>
                </div>
                <div class="terminal-line">
                  <span class="line-number">02</span>
                  <code class="terminal-code"><span class="code-header">HTTP/2 200 OK</span></code>
                </div>
                <div class="terminal-line">
                  <span class="line-number">03</span>
                  <code class="terminal-code"><span class="code-keyword">content-type</span>: text/html; charset=UTF-8</code>
                </div>
                <div class="terminal-line">
                  <span class="line-number">04</span>
                  <code class="terminal-code"><span class="code-keyword">server</span>: cloudflare</code>
                </div>
                <div class="terminal-line">
                  <span class="line-number">05</span>
                  <code class="terminal-code"><span class="code-keyword">date</span>: Wed, 24 May 2024 14:10:02 GMT</code>
                </div>
                <div class="terminal-line">
                  <span class="line-number">06</span>
                  <code class="terminal-code">guest@cyberforest:~$ <span class="code-primary">dig +short cyberforest.net</span></code>
                </div>
                <div class="terminal-line">
                  <span class="line-number">07</span>
                  <code class="terminal-code"><span class="code-secondary">104.21.32.148</span></code>
                </div>
                <div class="terminal-line">
                  <span class="line-number">08</span>
                  <code class="terminal-code"><span class="code-secondary">172.67.159.201</span></code>
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- Right Column: Resources & Side Info -->
        <aside class="sidebar">
          <!-- Video Player Card -->
          <div class="video-card">
            <div class="video-wrapper">
              <iframe
                src="https://www.youtube.com/embed/${youtubeVideoId}"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              ></iframe>
            </div>
            <div class="video-info">
              <h4>How the Internet Works in 5 Minutes</h4>
              <p>A 3D simulation of undersea cables and global routing protocols.</p>
            </div>
          </div>

          <!-- Resource Links -->
          <div class="resources-card">
            <h4 class="resources-header">
              <span class="material-symbols-outlined">auto_awesome</span>
              CURATED_RESOURCES
            </h4>
            <a href="https://www.w3schools.com/html/" target="_blank" class="resource-link">
              <div style="display: flex; align-items: center;">
                <span class="material-symbols-outlined resource-icon">school</span>
                <div class="resource-content">
                  <p class="resource-title">W3Schools: Web Basics</p>
                  <p class="resource-subtitle">Comprehensive Guide</p>
                </div>
              </div>
              <span class="material-symbols-outlined resource-arrow">open_in_new</span>
            </a>
            <a href="https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web" target="_blank" class="resource-link">
              <div style="display: flex; align-items: center;">
                <span class="material-symbols-outlined resource-icon">article</span>
                <div class="resource-content">
                  <p class="resource-title">MDN: How the Web Works</p>
                  <p class="resource-subtitle">Technical Documentation</p>
                </div>
              </div>
              <span class="material-symbols-outlined resource-arrow">open_in_new</span>
            </a>
            <a href="https://eloquentjavascript.net/" target="_blank" class="resource-link">
              <div style="display: flex; align-items: center;">
                <span class="material-symbols-outlined resource-icon">menu_book</span>
                <div class="resource-content">
                  <p class="resource-title">Eloquent JS: Intro</p>
                  <p class="resource-subtitle">Essential Reading</p>
                </div>
              </div>
              <span class="material-symbols-outlined resource-arrow">link</span>
            </a>
          </div>

          <!-- Next Lesson Indicator -->
          ${upNextContent}
        </aside>
      </div>
    </main>
  `;
}

function renderPretestPage(milestoneId) {
  const milestone = frontendMilestones.find((m) => m.id === milestoneId);
  if (!milestone) {
    return notFound();
  }

  return `
    <main>
      <div class="pretest-container">
        <!-- Header Section -->
        <div class="pretest-header">
          <h1>${milestone.title}</h1>
          <h2>Knowledge Check</h2>
        </div>

        <!-- Test Info Grid -->
        <div class="test-info-grid">
          <!-- Questions Card -->
          <div class="info-card">
            <img src="/images/icons/questions-icon.svg" alt="Questions" class="info-card-icon" />
            <div>
              <p>STRUCTURE</p>
              <h3>10 Questions</h3>
            </div>           
          </div>

          <!-- Time Card -->
          <div class="info-card">
            <img src="/images/icons/time-icon.svg" alt="Time" class="info-card-icon" />
            <div>
              <p>TEMPORAL LIMIT</p>
              <h3>No Time Limit</h3>
            </div> 
          </div>

          <!-- Internet Card -->
          <div class="info-card">
            <img src="/images/icons/internet-base-icon.svg" alt="Internet" class="info-card-icon" />
            <div>
              <p>CORE SUBJECT</p>
              <h3>${milestone.coreSubject}</h3>
            </div> 
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="button-container">
          <button class="button button-back" onclick="navigate('/information/${milestoneId}')">
            <span class="button_lg">
              <span class="button_sl"></span>
              <span class="button_text">BACK TO MATERIALS</span>
            </span>
          </button>
          <button class="button" onclick="startQuiz('${milestoneId}')">
            <span class="button_lg">
              <span class="button_sl"></span>
              <span class="button_text">START TEST</span>
            </span>
          </button>
        </div>
      </div>
    </main>
  `;
}

function renderTestPage(milestoneId) {
  const milestone = frontendMilestones.find((m) => m.id === milestoneId);
  if (!milestone) {
    return notFound();
  }

  testState = {
    currentQuestionIndex: 0,
    selectedOption: null,
    correctAnswers: 0,
    isAnswered: false,
    milestoneId: milestoneId,
  };

  const question = testQuestions[0];

  return `
    <main>
      <!-- Progress Section -->
      <div class="progress-section">
        <div class="progress-labels">
          <span class="progress-label primary" id="progress-label">MISSION_PROGRESS: STEP_01</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" id="progress-fill" style="width: 10%"></div>
        </div>
      </div>

      <!-- Question Section -->
      <div class="question-section" id="question-section">
        <div class="question-header">
          <span class="question-badge" id="question-badge">QUESTION_01</span>
          <h1 class="question-title" id="question-title">${question.question}</h1>
        </div>
        <div class="options-grid" id="options-grid">
          ${question.options
            .map(
              (option, index) => `
            <button class="option-button inactive" data-option-id="${option.id}" onclick="selectOption('${option.id}', this)">
              <div class="option-content">
                <span class="option-label">OPT_0${index + 1}</span>
                <span class="option-text">${option.text}</span>
              </div>
              <div class="option-indicator"></div>
            </button>
          `,
            )
            .join("")}
        </div>
      </div>

      <!-- Feedback Section (hidden by default) -->
      <div class="feedback-section hidden" id="feedback-section">
        <div class="feedback-block">
          <div class="feedback-content">
            <span class="material-symbols-outlined feedback-icon">info</span>
            <div>
              <h4 class="feedback-title">PROTOCOL_LOG:</h4>
              <p class="feedback-text" id="feedback-text"></p>
            </div>
          </div>
        </div>
      </div>

      <!-- Submit Section -->
      <div class="submit-section">
        <button class="submit-button" id="submit-button" onclick="submitAnswer()" disabled>
          <span class="submit-button-text">SUBMIT_ANSWER</span>
        </button>
      </div>
    </main>
  `;
}

function renderTestResultsPage(milestoneId, score, total) {
  const milestone = frontendMilestones.find((m) => m.id === milestoneId);
  if (!milestone) {
    return notFound();
  }

  const percentage = Math.round((score / total) * 100);
  const passingScore = 75;
  const passed = percentage >= passingScore;

  const currentIndex = frontendMilestones.findIndex(
    (m) => m.id === milestoneId,
  );
  const nextMilestone = frontendMilestones[currentIndex + 1];

  let actionButtons = "";
  if (passed) {
    actionButtons = `
      <button class="action-button secondary" onclick="navigate('/information/${milestoneId}')">
        <span class="action-button-text">RETURN_TO_COURSE</span>
        <span class="material-symbols-outlined">arrow_back</span>
      </button>
      <button class="action-button primary" onclick="navigate('/frontend')">
        <span class="action-button-text">RETURN_TO_MAP</span>
        <span class="material-symbols-outlined">map</span>
      </button>
    `;
  } else {
    actionButtons = `
      <button class="action-button secondary" onclick="navigate('/information/${milestoneId}')">
        <span class="action-button-text">RETURN_TO_COURSE</span>
        <span class="material-symbols-outlined">arrow_back</span>
      </button>
      <button class="action-button primary" onclick="navigate('/test/${milestoneId}')">
        <span class="action-button-text">RETAKE_TEST</span>
        <span class="material-symbols-outlined">refresh</span>
      </button>
    `;
  }

  return `
    <main>

      <!-- Results Container -->
      <div class="results-container">
        <div class="results-header">
          <h1 class="results-title">Test Complete</h1>
          <p class="results-subtitle">Here's how you performed on the Terminal Test</p>
        </div>

        <div class="score-display">
          <div class="score-number" id="score-number">0</div>
          <div class="score-label">Correct Answers</div>
          <div class="score-percentage ${passed ? "pass" : "fail"}">${percentage}%</div>
        </div>

        <div class="results-message ${passed ? "pass" : "fail"}">
          <h3 class="results-message-title">${passed ? "Congratulations!" : "Keep Learning!"}</h3>
          <p class="results-message-text">
            ${
              passed
                ? `You've successfully completed the test with ${score} out of ${total} correct answers. You've demonstrated a solid understanding of the material.`
                : `You scored ${score} out of ${total} correct answers. To pass this test, you need at least ${Math.ceil((total * passingScore) / 100)} correct answers (${passingScore}%). Review the material and try again when you're ready.`
            }
          </p>
        </div>

        <div class="action-buttons">
          ${actionButtons}
        </div>
      </div>
    </main>
  `;
}
