const button = document.getElementById("loadStudents");
const studentList = document.getElementById("studentList");


button.addEventListener("click", async () => {  
    const url = "/students"
    const response = await fetch(url)

    if(!response.ok){
        throw new Error("Error fetching user: " + response.status);
    }  

    const data = await response.json()
    studentList.innerHTML = ""

    data.forEach(student => {
        const li = document.createElement("li")
        li.textContent = student.name
        studentList.appendChild(li)
    });
});