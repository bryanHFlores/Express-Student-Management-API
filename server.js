const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const students = [
    { id: 1, name: "Alex", grade: 85 },
    { id: 2, name: "Sarah", grade: 92 },
    { id: 3, name: "John", grade: 78 },
    { id: 4, name: "Bob", grade: 88 }
];
let lastId = 4;

app.use(express.static('public'))
app.use(express.json())


function idCounter(action){
    if(action === "add"){
        lastId++
    }else if(action === "delete"){
        //implement delete function here
    }else{
        return; 
    }
    return lastId
}
function isValidId(id) {
    return id > 0 && Number.isInteger(id)
}

function isValidName(name) {
    return typeof name === "string" && name.trim().length !== 0
}

function isValidGrade(grade) {
    return Number.isFinite(grade) && (grade >= 0 && grade <= 100) 

}
app.get("/", (req, res) => {
    res.send("Hello from Express!");
});

app.get("/about",(req, res)=>{
    res.send("My first Express application")
})

app.get("/students", (req, res) => {
    let filteredStudents = students.slice();
    let minGrade;
    let maxGrade;

    const filters = req.query;
    //console.log(filters)
    //console.log(filteredStudents)
    
    if(filters.minGrade !== undefined){
        minGrade = Number(filters.minGrade)
        if(isNaN(minGrade)){
            return res.status(400).json({error: " invalid min number"})
        }
        const check = minGrade <= 100 && minGrade>= 0
        if(!check){
            return res.status(400).json({error: " min grade is invalid"})
        }
            filteredStudents = filteredStudents.filter(student => student.grade >= minGrade
        )}

    if(filters.maxGrade !== undefined){
        maxGrade = Number(filters.maxGrade)
        if(isNaN(maxGrade)){
            return res.status(400).json({error: " invalid max number"})
        }
        const check = maxGrade <= 100 && maxGrade>= 0
        if(!check){
            return res.status(400).json({error: " max Grade is invalid"})
        }
            filteredStudents = filteredStudents.filter(student => student.grade <= maxGrade
        )}
        //console.log('test')
        //console.log(filteredStudents)
    //
    if(minGrade > maxGrade){
        return res.status(400).json({error: " the minimum is greater than the maximum"})
    }
    // when both are supplied
    if(filters.name !== undefined){
        filteredStudents = filteredStudents.filter(student => student.name.toLowerCase().includes(filters.name.toLowerCase()),
  
    )}  
    return res.json(filteredStudents);
});

app.post("/students",(req,res)=>{
    const { name, grade } = req.body

    //console.log(name, grade)
    //console.log(typeof name)
    if(typeof name !== "string" || name.trim().length === 0){
        return res.status(400).json({error: " no name was defined"})
    }
    //console.log(typeof grade)
    if(typeof grade !== "number"|| isNaN(Number(grade))){
        return res.status(400).json({error: " no grade was defined"})
    }
    if(grade < 0 || grade > 100){
        return res.status(400).json({error: " grade can't be above 100 or below 0"})
    }
    const id = idCounter("add")
    const newStudent = {"id": id,"name": name,"grade": grade}
    students.push(newStudent)
    //console.log(newStudent)
    return res.status(201).json({message: "Student has been successfully created",
                                student: newStudent})
})

app.get("/students/count",(req,res)=>{
    res.json({"count": students.length})
})
app.get("/students/:id", (req,res)=>{
    const parsedID = Number(req.params.id)
    if(isNaN(parsedID)){
        return res.status(400).json({ error: "Invalid ID type" })
    }
    const student = students.find(stu=>stu.id === parsedID)
    if(!student){
        return res.status(404).json({ error: "student not found" })
    }
    return res.json(student)
})
app.put("/students/:id",(req,res)=>{
    const parsedID = Number(req.params.id)
    if(isNaN(parsedID)){
        return res.status(400).json({error: "invalid ID Type"})
    }
    const index = students.findIndex(stu=> parsedID === stu.id)
    if(index === -1){
        return res.status(404).json({error:"Student doesn't exist"})
    }
    const {name, grade} = req.body
    if(typeof name !== "string" || name.trim().length === 0){
        return res.status(400).json({error: " no name was defined"})
    }
    if(typeof grade !== "number"|| isNaN(Number(grade))){
        return res.status(400).json({error: " no grade was defined"})
    }
    if(grade < 0 || grade > 100){
        return res.status(400).json({error: " grade can't be above 100 or below 0"})
    }
    students[index].name = name
    students[index].grade = grade
    //console.log(students)


    return res.status(200).json({message: "student changed successfully",
        students: students[index]
    })
})
app.patch("/students/:id", (req, res) => {
    const parsedId = Number(req.params.id)
    let checkName = true
    let checkGrade = true
    let changedFields = []
    const allowedFields = ["name", "grade"]

    if(isNaN(parsedId)){
        return res.status(400).json({error:"ID is not valid"})
    }

    const index = students.findIndex(stu=>parsedId===stu.id)

    if(index === -1){
        return res.status(404).json({error: "student not found"})
    }
    if(typeof req.body === "undefined" || Object.keys(req.body).length===0){
        return res.status(400).json({error:"no valid data was given"})
    }
    const providedFields = Object.keys(req.body)
    const correctBody = providedFields.every((value) => allowedFields.includes(value))
    //console.log(correctBody)
    if(!correctBody){
        return res.status(400).json({error:"An invalid body was passed"})
    }
    const {name, grade} = req.body
    if(typeof name === "undefined"){
        checkName = false
    }
    if(typeof grade === "undefined"){
        checkGrade = false
    }
    if(checkName){
        if(typeof name !== "string" || name.trim().length === 0){
            return res.status(400).json({error: "name is invalid"})
        } 
    }
    //console.log(checkGrade)
    //console.log(checkName)
    if(checkGrade){
        if(!Number.isFinite(grade)){
            return res.status(400).json({error: "grade is invalid"})
        }
        if(grade < 0 || grade > 100){
        return res.status(400).json({error: " grade can't be above 100 or below 0"})
            }
        students[index].grade = grade
        changedFields.push(grade)
    }
    if(checkName){
        students[index].name = name
        changedFields.push(name)
    }

    return res.status(200).json({message:"Student has been changed Successfully",
        "Updated-Values": changedFields,
        "student":students[index]
    })
    // Return updated student
})
app.delete("/students/:id",(req,res)=>{
    const id = req.params.id
    console.log(req.params.id)
    if(!id || id.trim()===""){
        return res.status(400).json({error:"No valid ID provided"})
    }
    const parsedID = Number(id)
    if( parsedID <= 0 ||!Number.isInteger(parsedID)){
        return res.status(400).json({error:"ID is not valid"})
    }
    const index = students.findIndex(stu => stu.id === parsedID)
    if(index === -1){
        return res.status(404).json({error:"student not found"})
    }

    const [deletedStudent] = students.splice(index,1)

    return res.status(200).json({message:"sucessfully deleted student",deletedStudent:deletedStudent})
})

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});