// Application data
const frontendMilestones = [
  {
    id: "internet-fundamentals",
    phase: "Phase 01",
    title: "Internet Fundamentals",
    description: "HTTP, DNS, Domain Names, Browsers and how they work.",
    status: "in-progress",
    position: "left",
    coreSubject: "Internet Basics",
  },
  {
    id: "html-semantic",
    phase: "Phase 02",
    title: "HTML & Semantic Web",
    description: "Structural integrity, Accessibility, SEO and Forms.",
    status: "locked",
    position: "right",
  },
  {
    id: "css-advanced",
    phase: "Phase 03",
    title: "CSS3 Advanced Layouts",
    description: "Flexbox, Grid, Responsive Design, and CSS Custom Properties.",
    status: "locked",
    position: "left",
  },
  {
    id: "javascript-logic",
    phase: "Phase 04",
    title: "JavaScript Logic",
    description:
      "ES6+ syntax, DOM Manipulation, Asynchronous patterns, and API fetching.",
    status: "locked",
    position: "right",
  },
  {
    id: "version-control",
    phase: "Phase 05",
    title: "Version Control",
    description:
      "Git fundamentals, branching strategies, and GitHub collaboration.",
    status: "locked",
    position: "left",
  },
  {
    id: "package-managers",
    phase: "Phase 06",
    title: "Package Managers",
    description:
      "Mastering npm and yarn workflows for modern project management.",
    status: "locked",
    position: "right",
  },
  {
    id: "frameworks",
    phase: "Phase 07",
    title: "Frontend Frameworks",
    description:
      "Conquer the realm of reactive architecture. Mastering React.js components and Hooks.",
    status: "locked",
    position: "left",
  },
];

const testQuestions = [
  {
    id: 1,
    question: "What does the 'S' in HTTPS stand for?",
    options: [
      { id: "opt1", text: "Secure", correct: true },
      { id: "opt2", text: "Standard", correct: false },
      { id: "opt3", text: "Simple", correct: false },
      { id: "opt4", text: "System", correct: false },
    ],
    feedback:
      "HTTPS (Hypertext Transfer Protocol <span class='highlight'>Secure</span>) is an extension of HTTP. It uses Transport Layer Security (TLS) or Secure Sockets Layer (SSL) to encrypt communications, ensuring data integrity and privacy during transmission.",
  },
  {
    id: 2,
    question:
      "Which HTTP method is used to create a new resource on the server?",
    options: [
      { id: "opt1", text: "GET", correct: false },
      { id: "opt2", text: "POST", correct: true },
      { id: "opt3", text: "PUT", correct: false },
      { id: "opt4", text: "DELETE", correct: false },
    ],
    feedback:
      "<span class='highlight'>POST</span> is the HTTP method used to submit an entity to the specified resource, often causing a change in state or side effects on the server. It's commonly used for creating new resources.",
  },
  {
    id: 3,
    question: "What is the purpose of the 'Content-Type' header in HTTP?",
    options: [
      {
        id: "opt1",
        text: "To specify the response status code",
        correct: false,
      },
      {
        id: "opt2",
        text: "To indicate the media type of the resource",
        correct: true,
      },
      { id: "opt3", text: "To set caching directives", correct: false },
      { id: "opt4", text: "To authenticate the request", correct: false },
    ],
    feedback:
      "The <span class='highlight'>Content-Type</span> header indicates the media type of the resource sent in the HTTP message body, such as 'application/json' or 'text/html'. This helps the client understand how to process the response.",
  },
  {
    id: 4,
    question:
      "Which status code indicates that the requested resource was not found?",
    options: [
      { id: "opt1", text: "200 OK", correct: false },
      { id: "opt2", text: "400 Bad Request", correct: false },
      { id: "opt3", text: "404 Not Found", correct: true },
      { id: "opt4", text: "500 Internal Server Error", correct: false },
    ],
    feedback:
      "<span class='highlight'>404 Not Found</span> is a client error response code that indicates the server cannot find the requested resource. This is one of the most common HTTP status codes encountered on the web.",
  },
  {
    id: 5,
    question: "What is the difference between GET and POST methods?",
    options: [
      {
        id: "opt1",
        text: "GET is for reading, POST is for creating",
        correct: true,
      },
      {
        id: "opt2",
        text: "POST is for reading, GET is for creating",
        correct: false,
      },
      {
        id: "opt3",
        text: "They are identical in functionality",
        correct: false,
      },
      { id: "opt4", text: "GET is only for authentication", correct: false },
    ],
    feedback:
      "<span class='highlight'>GET</span> is used to retrieve data from the server and should not modify server state, while <span class='highlight'>POST</span> is used to submit data to be processed, often resulting in a change in server state or creation of new resources.",
  },
  {
    id: 6,
    question: "What does REST stand for in RESTful APIs?",
    options: [
      {
        id: "opt1",
        text: "Remote Execution Service Technology",
        correct: false,
      },
      { id: "opt2", text: "Representational State Transfer", correct: true },
      {
        id: "opt3",
        text: "Resource Exchange Standard Transfer",
        correct: false,
      },
      { id: "opt4", text: "Request Execution Standard Tool", correct: false },
    ],
    feedback:
      "<span class='highlight'>REST</span> stands for Representational State Transfer. It's an architectural style that defines a set of constraints for creating web services, emphasizing stateless communication and resource-based interactions.",
  },
  {
    id: 7,
    question: "Which HTTP status code indicates a successful request?",
    options: [
      { id: "opt1", text: "200 OK", correct: true },
      { id: "opt2", text: "301 Moved Permanently", correct: false },
      { id: "opt3", text: "401 Unauthorized", correct: false },
      { id: "opt4", text: "503 Service Unavailable", correct: false },
    ],
    feedback:
      "<span class='highlight'>200 OK</span> is the standard response for successful HTTP requests. The actual response will depend on the request method used. In a GET request, the response will contain an entity corresponding to the requested resource.",
  },
  {
    id: 8,
    question: "What is JSON used for in web development?",
    options: [
      { id: "opt1", text: "Database management", correct: false },
      { id: "opt2", text: "Data interchange format", correct: true },
      { id: "opt3", text: "Server-side templating", correct: false },
      { id: "opt4", text: "CSS preprocessing", correct: false },
    ],
    feedback:
      "<span class='highlight'>JSON</span> (JavaScript Object Notation) is a lightweight data interchange format that is easy for humans to read and write, and easy for machines to parse and generate. It's commonly used for APIs and configuration files.",
  },
  {
    id: 9,
    question: "What is the purpose of CORS in web development?",
    options: [
      { id: "opt1", text: "To compress web resources", correct: false },
      {
        id: "opt2",
        text: "To enable cross-origin resource sharing",
        correct: true,
      },
      { id: "opt3", text: "To cache HTTP responses", correct: false },
      { id: "opt4", text: "To encrypt data transmission", correct: false },
    ],
    feedback:
      "<span class='highlight'>CORS</span> (Cross-Origin Resource Sharing) is a security feature that allows or restricts cross-origin requests. It uses HTTP headers to tell browsers to give a web application running at one origin permission to access selected resources from a different origin.",
  },
  {
    id: 10,
    question: "What is the purpose of the 'Authorization' header?",
    options: [
      { id: "opt1", text: "To specify the content encoding", correct: false },
      {
        id: "opt2",
        text: "To authenticate the client to the server",
        correct: true,
      },
      { id: "opt3", text: "To set cache control directives", correct: false },
      { id: "opt4", text: "To redirect to another URL", correct: false },
    ],
    feedback:
      "The <span class='highlight'>Authorization</span> header contains credentials for authenticating a user agent with a server. It typically contains a token or credentials that prove the client's identity and authorization to access the requested resource.",
  },
];

let testState = {
  currentQuestionIndex: 0,
  selectedOption: null,
  correctAnswers: 0,
  isAnswered: false,
  milestoneId: null,
};

// Function to update milestone status after test completion
function updateMilestoneStatus(milestoneId, passed) {
  const milestone = frontendMilestones.find((m) => m.id === milestoneId);
  if (milestone && passed) {
    milestone.status = "completed";
    const currentIndex = frontendMilestones.findIndex(
      (m) => m.id === milestoneId,
    );
    const nextMilestone = frontendMilestones[currentIndex + 1];
    if (nextMilestone) {
      nextMilestone.status = "in-progress";
    }
  }
}
