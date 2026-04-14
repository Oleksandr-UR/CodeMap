// Interaction handlers and test workflow
function handleResume(milestoneId) {
  console.log("Resuming:", milestoneId);
  // TODO: Navigate to the milestone page
  // navigate(`/frontend/${milestoneId}`);
}

function handleUnlock(milestoneId) {
  const milestone = frontendMilestones.find((m) => m.id === milestoneId);
  if (milestone && milestone.status === "locked") {
    milestone.status = "in-progress";
    const prevInProgress = frontendMilestones.find(
      (m) => m.status === "in-progress",
    );
    if (prevInProgress) {
      prevInProgress.status = "completed";
    }
    saveProgress();
    render();
  }
}

function handleInformationClick(milestoneId) {
  navigate(`/information/${milestoneId}`);
}

function handleUpNext(currentMilestoneId) {
  const currentIndex = frontendMilestones.findIndex(
    (m) => m.id === currentMilestoneId,
  );
  if (currentIndex === -1) return;

  const currentMilestone = frontendMilestones[currentIndex];
  const nextMilestone = frontendMilestones[currentIndex + 1];

  if (!nextMilestone) {
    alert(
      "This is the final milestone. Congratulations on completing your journey!",
    );
    return;
  }

  if (currentMilestone.status !== "completed") {
    alert(
      "You must complete the current stage before moving on to the next one!",
    );
    return;
  }

  navigate(`/information/${nextMilestone.id}`);
}

function startTest(milestoneId) {
  navigate(`/pretest/${milestoneId}`);
}

function startQuiz(milestoneId) {
  navigate(`/test/${milestoneId}`);
}

function selectOption(optionId, button) {
  if (testState.isAnswered) return;

  document.querySelectorAll(".option-button").forEach((btn) => {
    btn.classList.remove("selected");
    const indicator = btn.querySelector(".option-indicator");
    indicator.innerHTML = "";
  });

  button.classList.add("selected");
  const indicator = button.querySelector(".option-indicator");
  indicator.innerHTML = '<div class="option-indicator-dot"></div>';

  testState.selectedOption = optionId;
  const submitButton = document.getElementById("submit-button");
  submitButton.disabled = false;
  submitButton.style.opacity = "1";
  submitButton.style.cursor = "pointer";
}

function submitAnswer() {
  if (!testState.selectedOption || testState.isAnswered) return;

  testState.isAnswered = true;
  const question = testQuestions[testState.currentQuestionIndex];
  const selectedOptionData = question.options.find(
    (opt) => opt.id === testState.selectedOption,
  );
  const isCorrect = selectedOptionData.correct;

  document.querySelectorAll(".option-button").forEach((btn, index) => {
    const optionData = question.options[index];
    const indicator = btn.querySelector(".option-indicator");

    if (optionData.correct) {
      btn.classList.remove("inactive", "selected");
      btn.classList.add("correct");
      indicator.innerHTML = `
        <div class="option-indicator-icon">
          <span class="material-symbols-outlined">check</span>
        </div>
      `;
    } else if (optionData.id === testState.selectedOption && !isCorrect) {
      btn.classList.remove("inactive", "selected");
      btn.classList.add("wrong");
      const label = btn.querySelector(".option-label");
      label.textContent = `OPT_0${index + 1} (YOUR_SELECTION)`;
      indicator.innerHTML = `
        <div class="option-indicator-icon">
          <span class="material-symbols-outlined">close</span>
        </div>
      `;
    } else {
      btn.classList.remove("inactive", "selected");
      btn.classList.add("dimmed");
      indicator.innerHTML = "";
    }
  });

  const feedbackText = document.getElementById("feedback-text");
  feedbackText.innerHTML = question.feedback;
  document.getElementById("feedback-section").classList.remove("hidden");

  if (isCorrect) {
    testState.correctAnswers++;
  }

  const submitButton = document.getElementById("submit-button");
  if (testState.currentQuestionIndex < testQuestions.length - 1) {
    submitButton.querySelector(".submit-button-text").textContent = "NEXT_STEP";
  } else {
    submitButton.querySelector(".submit-button-text").textContent =
      "VIEW_RESULTS";
  }
  submitButton.classList.add("primary");
  submitButton.onclick = nextQuestion;
}

function nextQuestion() {
  if (testState.currentQuestionIndex < testQuestions.length - 1) {
    testState.currentQuestionIndex++;
    testState.selectedOption = null;
    testState.isAnswered = false;
    renderCurrentQuestion();
  } else {
    navigate(
      `/test-results/${testState.milestoneId}?score=${testState.correctAnswers}&total=${testQuestions.length}`,
    );
  }
}

function renderCurrentQuestion() {
  const question = testQuestions[testState.currentQuestionIndex];

  document.getElementById("progress-label").textContent =
    `MISSION_PROGRESS: STEP_0${testState.currentQuestionIndex + 1}`;
  document.getElementById("progress-fill").style.width =
    `${((testState.currentQuestionIndex + 1) / testQuestions.length) * 100}%`;

  document.getElementById("question-badge").textContent =
    `QUESTION_0${question.id}`;
  document.getElementById("question-title").textContent = question.question;

  const optionsGrid = document.getElementById("options-grid");
  optionsGrid.innerHTML = question.options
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
    .join("");

  document.getElementById("feedback-section").classList.add("hidden");
  const submitButton = document.getElementById("submit-button");
  submitButton.classList.remove("primary");
  submitButton.disabled = true;
  submitButton.style.opacity = "0.5";
  submitButton.style.cursor = "not-allowed";
  submitButton.onclick = submitAnswer;
  submitButton.querySelector(".submit-button-text").textContent =
    "SUBMIT_ANSWER";
}

function animateScore(target) {
  const scoreNumber = document.getElementById("score-number");
  if (!scoreNumber) return;
  if (target <= 0) {
    scoreNumber.textContent = "0";
    return;
  }

  let current = 0;
  const increment = target / 30;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    scoreNumber.textContent = Math.round(current);
  }, 50);
}
