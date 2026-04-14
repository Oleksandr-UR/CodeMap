const app = document.getElementById("app");

window.handleResume = handleResume;
window.handleUnlock = handleUnlock;
window.handleInformationClick = handleInformationClick;
window.handleUpNext = handleUpNext;
window.startTest = startTest;
window.startQuiz = startQuiz;
window.navigate = navigate;
window.selectOption = selectOption;
window.submitAnswer = submitAnswer;
window.nextQuestion = nextQuestion;

function notFound() {
  removeRoadmapCSS();
  removeInformationCSS();
  removePretestCSS();
  removeTestCSS();
  return `
    <main>
      <div class="header-section">
        <h1>404 <span class="highlight">Not Found</span></h1>
        <p>The path you seek is lost in the digital void. Return to the main hub to continue your journey.</p>
      </div>
    </main>
  `;
}

document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-link]");
  if (link) {
    e.preventDefault();
    navigate(link.getAttribute("href"));
  }
});

window.addEventListener("popstate", render);
window.addEventListener("hashchange", render);

render();
