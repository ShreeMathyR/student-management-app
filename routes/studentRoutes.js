const express = require('express');
const router = express.Router();

let students = [
  { id: 1, name: 'Sri', dept: 'CSE', grade: 'O' },
  { id: 2, name: 'Anu', dept: 'CSE', grade: 'A' },
  { id: 3, name: 'Priya', dept: 'ECE', grade: 'B' }
];


//READ//
router.get('/', (req, res) => {
  res.json(students);
});

//CREATE//

router.post('/', (req, res) => {
  const { id, name, dept, grade } = req.body;

  students.push({ id, name, dept, grade });

  res.status(201).json({
    message: 'Student added successfully',
    students
  });
});
//UPDATE//
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, dept, grade } = req.body;

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  student.name = name;
  student.dept = dept;
  student.grade = grade;

  res.json({
    message: 'Student updated successfully',
    student
  });
});


//DELETE//
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);

  students = students.filter(s => s.id !== id);

  res.json({
    message: 'Student deleted successfully',
    students
  });
});

module.exports = router;