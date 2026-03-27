let students =[
    {
        id: "SV001",
        name: "nguyễn văn a",
        gmail: "lva@gmail.com",
        gpa: 8,
        status: true,
    },
    {
        id: "SV002",
        name: "lê văn b",
        gmail: "lvb@gmail.com",
        gpa: 4,
        status: false,
    }
];
let listStudent = document.getElementById("listStudent");
let studentId = document.getElementById("studentId");
let studentName = document.getElementById("studentName");
let studentEmail = document.getElementById("studentEmail");
let studentScore = document.getElementById("studentScore");
let btnAdd = document.getElementById("btnAdd");

let load = () => {
    let data = localStorage.getItem("students");
    students = data ? JSON.parse(data) : [];
}
let save = () => {
    localStorage.setItem("students", JSON.stringify(students));
}
let render = () => {
    listStudent.innerHTML =``;
    students.forEach((x, y) => {
        let tr = document.createElement("tr");
        tr.innerHTML=`
         <td>${y + 1}</td>
              <td>${x.id}</td>
              <td>${x.name}</td>
              <td>${x.gmail}</td>
              <td>${x.gpa}</td>
              <td>${x.status}</td>`;
        listStudent.appendChild(tr);
    });
}
btnAdd.addEventListener("click", () => {
    let id = studentId.value.trim();
    let name = studentName.value.trim();
    let gmail = studentEmail.value.trim();
    let gpa = Number(studentScore.value.trim());
    
    let newStudent = {
        id: id,
        name: name,
        gmail: gmail,
        gpa: gpa,
        status: false,
    }
    students.push(newStudent);
    save();
    render();
    alert("Thêm thành công");
})

let runApp = () => {
    load();
    save();
    render();
}

runApp();