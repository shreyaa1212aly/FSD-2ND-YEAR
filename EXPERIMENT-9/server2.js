
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = 4000;

// Middleware to read JSON data
app.use(express.json());

// Temporary student database
let students = [
    { id: 1, name: "Rahul", age: 21, course: "CSE" },
    { id: 2, name: "Priya", age: 20, course: "IT" }
];

// POST /students - Add a new student
app.post('/students', (req, res) => {
    const { name, age, course } = req.body;

    if (!name || !age || !course) {
        return res.status(400).json({
            message: "Please provide name, age and course"
        });
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        age,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// GET /students - Retrieve all students
app.get('/students', (req, res) => {
    res.status(200).json({
        message: "Students retrieved successfully",
        students: students
    });
});

// PUT /students/:id - Update student by ID
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, age, course } = req.body;

    if (name !== undefined) student.name = name;
    if (age !== undefined) student.age = age;
    if (course !== undefined) student.course = course;

    res.status(200).json({
        message: "Student updated successfully",
        student: student
    });
});

// DELETE /students/:id - Delete student by ID
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});
app.get('/', (req, res) => {
    res.send("Welcome to Student REST API!");
});
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => console.log("MongoDB Connected Successfully!"))
    .catch(err => console.log("MongoDB Connection Error:", err));
mongoose.connection.once('open', () => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});
