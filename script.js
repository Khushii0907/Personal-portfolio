// 1. OBJECT: Storing personal profile details
const profile = {
  name: " Hi, I am Khushi",
  name1: "Khushi",
  role: "B.Tech CSE (AI/ML) Student & Web Developer",
  about: "I am a passionate first-year engineering student learning HTML, CSS, JavaScript, and Python. I enjoy building clean, responsive web layouts and solving coding problems."
};

// 2. ARRAY: Simple list of skills
const skills = ["HTML", "CSS (Flexbox & Grid)", "JavaScript", "Python", "Git & GitHub"];

// 3. ARRAY OF OBJECTS: Storing project details
const projects = [
  {
    title: "Personal Portfolio",
    tech: "HTML, CSS Grid, JS",
    description: "A responsive portfolio website showcasing skills and projects."
  },
  {
    title: "Student Grade Calculator",
    tech: "JavaScript Functions",
    description: "Calculates total marks, percentage, and grade dynamically."
  },
  {
    title: "Basic Calculator",
    tech: "HTML, CSS Flexbox, JS",
    description: "Performs basic arithmetic operations with a clean UI."
  }
];

// 4. FUNCTION: Load profile object data into HTML
function loadProfile() {
  document.getElementById("nav-name").textContent = profile.name1;
  document.getElementById("hero-name").textContent = profile.name;
  document.getElementById("hero-role").textContent = profile.role;
  document.getElementById("about-text").textContent = profile.about;
}

// 5. FUNCTION: Loop through the skills array and create cards
function renderSkills() {
  const skillsGrid = document.getElementById("skills-grid");

  skills.forEach(function(skill) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${skill}</h3>`;
    skillsGrid.appendChild(card);
  });
}

// 6. FUNCTION: Loop through the projects array of objects and create cards
function renderProjects() {
  const projectsGrid = document.getElementById("projects-grid");

  projects.forEach(function(project) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${project.title}</h3>
      <p><strong>Tech:</strong> ${project.tech}</p>
      <p>${project.description}</p>
    `;
    projectsGrid.appendChild(card);
  });
}
// Calling functions when the script loads
loadProfile();
renderSkills();
renderProjects();