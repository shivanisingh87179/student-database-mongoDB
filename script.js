const API = "http://localhost:3000"

async function login() {
  const res = await fetch(API + "/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  })

  const data = await res.json()
  localStorage.setItem("token", data.token)
  window.location = "dashboard.html"
}

async function addStudent() {
  await fetch(API + "/students", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "authorization": localStorage.getItem("token")
    },
    body: JSON.stringify({
      name: name.value,
      age: age.value,
      course: course.value,
      marks: {
        Math: math.value,
        English: english.value
      },
      attendance: attendance.value
    })
  })

  loadStudents()
}

async function loadStudents() {
  const res = await fetch(API + "/students", {
    headers: { "authorization": localStorage.getItem("token") }
  })

  const data = await res.json()

  table.innerHTML = data.map(s => `
    <tr>
      <td>${s.name}</td>
      <td>${s.course}</td>
      <td>${s.marks.Math}</td>
      <td>
        <button onclick="deleteStudent('${s._id}')">Delete</button>
      </td>
    </tr>
  `).join("")
}

async function deleteStudent(id) {
  await fetch(API + "/students/" + id, {
    method: "DELETE",
    headers: { "authorization": localStorage.getItem("token") }
  })

  loadStudents()
}

if (window.location.pathname.includes("dashboard")) {
  loadStudents()
}