// Sample course data
const courses = [
  {
    id: 1,
    title: "Introduction to HTML",
    description: "Learn the basics of HTML and build your first webpage.",
    lessons: ["HTML Structure", "Tags & Elements", "Creating Links and Images"],
  },
  {
    id: 2,
    title: "CSS for Beginners",
    description: "Understand how to style and make your web pages beautiful.",
    lessons: ["Selectors & Properties", "Box Model", "Flexbox & Grid"],
  },
  {
    id: 3,
    title: "JavaScript Essentials",
    description: "Add interactivity and dynamic behavior to your web pages.",
    lessons: ["Variables & Data Types", "Functions", "DOM Manipulation"],
  }
];

// Display all courses on the homepage
const courseList = document.getElementById("course-list");
if (courseList) {
  courses.forEach(course => {
    const div = document.createElement("div");
    div.classList.add("course-card");
    div.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <button onclick="viewCourse(${course.id})">View Details</button>
    `;
    courseList.appendChild(div);
  });
}

// Navigate to course detail page
function viewCourse(id) {
  localStorage.setItem("selectedCourse", id);
  window.location.href = "course.html";
}

// Show course details
const courseDetail = document.getElementById("course-detail");
if (courseDetail) {
  const courseId = localStorage.getItem("selectedCourse");
  const course = courses.find(c => c.id == courseId);

  if (course) {
    courseDetail.innerHTML = `
      <h2>${course.title}</h2>
      <p>${course.description}</p>
      <h3>Lessons</h3>
      <div>
        ${course.lessons.map(lesson => `<div class="lesson">${lesson}</div>`).join('')}
      </div>
      <button id="completeBtn">Mark as Completed</button>
      <p id="statusMsg"></p>
    `;

    document.getElementById("completeBtn").addEventListener("click", () => {
      document.getElementById("statusMsg").textContent = "✅ Course Completed!";
      document.getElementById("statusMsg").classList.add("completed");
    });
  }
}
