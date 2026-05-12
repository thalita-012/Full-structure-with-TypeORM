import BaseController from "./BaseController.js";

const ERROR_STATUS = {
    NOT_FOUND: { status: 404, message: 'Student not found' },
    MISSING_FIELDS: { status: 400, message: 'Name and age are required' },
    INVALID_AGE: { status: 400, message: 'Age must be between 0 and 150' },
    NO_FIELDS_PROVIDED: { status: 400, message: 'At least one field required' },
    DELETE_FAILED: { status: 500, message: 'Failed to delete student' },
};

export default class StudentController extends BaseController {
    constructor(studentService) {
        super();
        this.studentService = studentService;
    }

    #handleError(res, error) {
        const known = ERROR_STATUS[error.message];
        return known
            ? this.error(res, known.message, known.status)
            : this.error(res, error.message, 500);
    }

    async getStudents(req, res) {
        try {
            const students = await this.studentService.getAllStudents();
            this.success(res, students, 'Students fetched successfully');
        } catch (e) { this.#handleError(res, e); }
    }

    async getStudentById(req, res) {
        try {
            const student = await this.studentService.getStudentById(req.params.id);
            this.success(res, student, 'Student fetched successfully');
        } catch (e) { this.#handleError(res, e); }
    }

    async createStudent(req, res) {
        try {
            const student = await this.studentService.createStudent(req.body);
            this.success(res, student, 'Student created successfully', 201);
        } catch (e) { this.#handleError(res, e); }
    }

    async updateStudent(req, res) {
        try {
            const student = await this.studentService.updateStudent(req.params.id, req.body);
            this.success(res, student, 'Student updated successfully');
        } catch (e) { this.#handleError(res, e); }
    }

    async deleteStudent(req, res) {
        try {
            await this.studentService.deleteStudent(req.params.id);
            this.success(res, null, 'Student deleted successfully');
        } catch (e) { this.#handleError(res, e); }
    }

    async searchStudents(req, res) {
        try {
            const students = await this.studentService.searchByName(req.query.name);
            this.success(res, students, 'Search results');
        } catch (e) { this.#handleError(res, e); }
    }
}
