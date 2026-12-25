const loadBtn = document.getElementById("loadBtn");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");
loadBtn.addEventListener("click", loadStudents);
async function loadStudents() {
    studentList.innerHTML = "";
    message.textContent = "loading students...";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error("Faild to load students");

        }
        const students = await response.json();

        if (students.length === 0) {
            message.textContent = "No students found";
            return;
        }

        students.forEach(student => {
            const card = document.createElement("div");
            card.classList.add("student");

            const name = document.createElement("h3");
                name.textContent = student.name;
            
            const email = document.createElement("p");
            email.textContent = "Email:" + student.email;

            const city = document.createElement("p");
            city.textContent = "City:" + student.address.city;

            card.append(name, email, city);
            studentList.append(card);
            
            
        });
        message.textContent = "Students loaded successfully!";

    }catch(error){
        message.textContent = error.message;
    }
}