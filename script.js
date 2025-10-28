// Detect which page we’re on
const isAuthPage = window.location.pathname.includes("index.html") || window.location.pathname.endsWith("/");

if (isAuthPage) {
  // ---------- AUTHENTICATION LOGIC ----------
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const showSignupLink = document.getElementById('show-signup');
  const showLoginLink = document.getElementById('show-login');

  // Switch forms
  showSignupLink?.addEventListener('click', () => {
    loginForm.classList.add('hidden');
    signupForm.classList.remove('hidden');
  });
  showLoginLink?.addEventListener('click', () => {
    signupForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
  });

  // Sign up
  signupForm?.addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;

    const users = JSON.parse(localStorage.getItem('users')) || {};
    if (users[username]) {
      alert("Username already exists!");
      return;
    }

    users[username] = password;
    localStorage.setItem('users', JSON.stringify(users));
    alert("Signup successful! You can now log in.");
    signupForm.reset();
    signupForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
  });

  // Login
  loginForm?.addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    const users = JSON.parse(localStorage.getItem('users')) || {};
    if (users[username] && users[username] === password) {
      localStorage.setItem('loggedInUser', username);
      window.location.href = "courses.html";
    } else {
      alert("Invalid credentials!");
    }
  });

} else {
  // ---------- COURSE PAGE LOGIC ----------
  const loggedInUser = localStorage.getItem('loggedInUser');
  if (!loggedInUser) {
    window.location.href = "index.html";
  }

  const welcomeMsg = document.getElementById('welcome-msg');
  const logoutBtn = document.getElementById('logout-btn');
  welcomeMsg.textContent = `Hello, ${loggedInUser}! 👋`;

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('loggedInUser');
    window.location.href = "index.html";
  });

  // Course logic
  const courses = [
    { id: 1, title: "HTML Basics", description: "Learn the structure of web pages." },
    { id: 2, title: "CSS Fundamentals", description: "Style your pages beautifully." },
    { id: 3, title: "JavaScript for Beginners", description: "Make your pages interactive." }
  ];

  const coursesDiv = document.getElementById('courses');
  const courseListSection = document.getElementById('course-list');
  const courseDetailsSection = document.getElementById('course-details');

  const titleEl = document.getElementById('course-title');
  const descEl = document.getElementById('course-description');
  const completeBtn = document.getElementById('complete-btn');
  const backBtn = document.getElementById('back-btn');

  let selectedCourse = null;
  let completedCourses = JSON.parse(localStorage.getItem(`${loggedInUser}_completed`)) || [];

  function displayCourses() {
    coursesDiv.innerHTML = '';
    courses.forEach(course => {
      const courseEl = document.createElement('div');
      courseEl.classList.add('course');
      courseEl.textContent = course.title;
      if (completedCourses.includes(course.id)) {
        courseEl.style.textDecoration = 'line-through';
        courseEl.style.color = 'gray';
      }
      courseEl.addEventListener('click', () => showCourseDetails(course));
      coursesDiv.appendChild(courseEl);
    });
  }

  function showCourseDetails(course) {
    selectedCourse = course;
    titleEl.textContent = course.title;
    descEl.textContent = course.description;
    courseListSection.classList.add('hidden');
    courseDetailsSection.classList.remove('hidden');
  }

  function markAsCompleted() {
    if (!completedCourses.includes(selectedCourse.id)) {
      completedCourses.push(selectedCourse.id);
      localStorage.setItem(`${loggedInUser}_completed`, JSON.stringify(completedCourses));
      alert(`${selectedCourse.title} marked as completed!`);
    }
  }

  backBtn.addEventListener('click', () => {
    courseListSection.classList.remove('hidden');
    courseDetailsSection.classList.add('hidden');
    displayCourses();
  });

  completeBtn.addEventListener('click', markAsCompleted);
  displayCourses();
}
