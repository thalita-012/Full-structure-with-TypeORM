import express from 'express';
import StudentRepository from '../../infrastructure/repositories/StudentRepository.js';
import StudentService from '../../application/use-cases/StudentService.js';
import StudentController from '../controllers/StudentController.js';

const router = express.Router();

// Dependency Injection
const studentRepository = new StudentRepository();
const studentService = new StudentService(studentRepository);
const studentController = new StudentController(studentService);

router.get('/students', (req, res) => studentController.getStudents(req, res));
router.get('/students/search', (req, res) => studentController.searchStudents(req, res));
router.get('/students/:id', (req, res) => studentController.getStudentById(req, res));
router.post('/students', (req, res) => studentController.createStudent(req, res));
router.put('/students/:id', (req, res) => studentController.updateStudent(req, res));
router.delete('/students/:id', (req, res) => studentController.deleteStudent(req, res));

export default router;
