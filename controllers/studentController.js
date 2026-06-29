import students from "../data/students.js";

export const getAllStudents = (req, res) => {
  res.json(students);
};

export const searchStudents = (req, res) => {
  const { name, email } = req.query;

  let filteredStudents = students;

  if (name) {
    filteredStudents = filteredStudents.filter((student) =>
      student.name.toLowerCase().includes(String(name).toLowerCase())
    );
  }

  if (email) {
    filteredStudents = filteredStudents.filter((student) =>
      student.email.toLowerCase().includes(String(email).toLowerCase())
    );
  }

  res.json(filteredStudents);
};

export const getStudentById = (req, res) => {
  const student = students.filter((s) => s.id === Number(req.params.id))[0];

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
};

export const createStudent = (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    email: req.body.email
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
};

export const updateStudent = (req, res) => {
  const matchedStudents = students.filter((s) => s.id === Number(req.params.id));

  if (matchedStudents.length === 0) {
    return res.status(404).json({ message: "Student not found" });
  }

  const [student] = matchedStudents;
  student.name = req.body.name;
  student.email = req.body.email;

  res.json(student);
};

export const patchStudent = (req, res) => {
  const matchedStudents = students.filter((s) => s.id === Number(req.params.id));

  if (matchedStudents.length === 0) {
    return res.status(404).json({ message: "Student not found" });
  }

  const [student] = matchedStudents;

  if (req.body.name) student.name = req.body.name;
  if (req.body.email) student.email = req.body.email;

  res.json(student);
};

export const deleteStudent = (req, res) => {
  const remainingStudents = students.filter((s) => s.id !== Number(req.params.id));

  if (remainingStudents.length === students.length) {
    return res.status(404).json({ message: "Student not found" });
  }

  students.length = 0;
  students.push(...remainingStudents);

  res.json({ message: "Student deleted" });
};

export const getStudentErrorDemo = (req, res) => {
  try {
    const student = { name: "Alice" };
    const studentAge = student.profile.age;
    console.log(studentAge);

    res.json({ message: "No error occurred" });
  } catch (error) {
    res.status(500).json({
      message: "Error handled successfully",
      error: "The student profile data is incomplete"
    });
  }
};

