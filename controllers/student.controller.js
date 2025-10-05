const Student = require('../models/student.model');

// Create and Save a new Student
exports.create = async (req, res) => {
    // Validate request
    if (!req.body.name || !req.body.age || !req.body.course) {
        return res.status(400).send({
            message: "Student name, age and course can not be empty"
        });
    }

    // Create a Student
    const student = new Student({
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    });

    // Save Student in the database
    try {
        const data = await student.save();
        res.status(201).send(data);
    } catch (err) {
        res.status(500).send({
            message: err.message || "Some error occurred while creating the Student."
        });
    }
};

// Retrieve and return all students from the database.
exports.findAll = async (req, res) => {
    try {
        const students = await Student.find();
        res.send(students);
    } catch (err) {
        res.status(500).send({
            message: err.message || "Some error occurred while retrieving students."
        });
    }
};

// Find a single student with a studentId
exports.findOne = async (req, res) => {
    try {
        const student = await Student.findById(req.params.studentId);
        if (!student) {
            return res.status(404).send({
                message: "Student not found with id " + req.params.studentId
            });
        }
        res.send(student);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(404).send({
                message: "Student not found with id " + req.params.studentId
            });
        }
        return res.status(500).send({
            message: "Error retrieving student with id " + req.params.studentId
        });
    }
};

// Update a student identified by the studentId in the request
exports.update = async (req, res) => {
    // Validate Request
    if (!req.body.name || !req.body.age || !req.body.course) {
        return res.status(400).send({
            message: "Student content can not be empty"
        });
    }

    try {
        const student = await Student.findByIdAndUpdate(req.params.studentId, {
            name: req.body.name,
            age: req.body.age,
            course: req.body.course
        }, { new: true });

        if (!student) {
            return res.status(404).send({
                message: "Student not found with id " + req.params.studentId
            });
        }
        res.send(student);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(404).send({
                message: "Student not found with id " + req.params.studentId
            });
        }
        return res.status(500).send({
            message: "Error updating student with id " + req.params.studentId
        });
    }
};

// Delete a student with the specified studentId in the request
exports.delete = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.studentId);
        if (!student) {
            return res.status(404).send({
                message: "Student not found with id " + req.params.studentId
            });
        }
        res.send({ message: "Student deleted successfully!", student: student });
    } catch (err) {
        if (err.kind === 'ObjectId' || err.name === 'NotFound') {
            return res.status(404).send({
                message: "Student not found with id " + req.params.studentId
            });
        }
        return res.status(500).send({
            message: "Could not delete student with id " + req.params.studentId
        });
    }
};
