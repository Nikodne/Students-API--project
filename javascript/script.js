const loadBtn = document.getElementById("loadBtn");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");
const totalStudents = document.getElementById("totalStudents");
const searchInput = document.getElementById("searchInput");

let students = [];

loadBtn.addEventListener("click", loadStudents);

async function loadStudents() {
    studentList.innerHTML = "";
    message.textContent = "Loading students...";

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to load students");
        }

        students = await response.json();

        totalStudents.textContent =
            "Total Students: " + students.length;

        displayStudents(students);

        message.textContent = "Students loaded successfully!";

    } catch (error) {
        message.textContent = error.message;
    }
}

function displayStudents(studentData) {
    studentList.innerHTML = "";

    studentData.forEach(student => {
        const card = document.createElement("div");
        card.classList.add("student");

        const name = document.createElement("h3");
        name.textContent = student.name;

        const email = document.createElement("p");
        email.textContent = "Email: " + student.email;

        const city = document.createElement("p");
        city.textContent = "City: " + student.address.city;

        const company = document.createElement("p");
        company.textContent = "Company name: " + student.company.name;

        card.append(name, email, city, company);
        studentList.append(card);
    });
}

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText)
    );
    totalStudents.textContent = "Total Students: " + filteredStudents.length;

    displayStudents(filteredStudents);
});

function clearBtn() {
    studentList.innerHTML = "";
    message.textContent = "Cleared successfully!";
    totalStudents.textContent = "Total Students: 0";
}