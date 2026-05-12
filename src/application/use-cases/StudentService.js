export default class StudentService {
    constructor(studentRepository) {
        this.studentRepository = studentRepository;
    }

    async getAllStudents() {
        return await this.studentRepository.findAll();
    }

    async getStudentById(id) {
        const student = await this.studentRepository.findById(id);
        if (!student) throw new Error('NOT_FOUND');
        return student;
    }

    async createStudent({ name, age }) {
        if (!name || age === undefined) throw new Error('MISSING_FIELDS');
        if (age < 0 || age > 150) throw new Error('INVALID_AGE');
        return await this.studentRepository.create({ name, age });
    }

    async updateStudent(id, { name, age }) {
        if (name === undefined && age === undefined) {
            throw new Error('NO_FIELDS_PROVIDED');
        }
        const existing = await this.studentRepository.findById(id);
        if (!existing) throw new Error('NOT_FOUND');

        return await this.studentRepository.update(id, {
            name: name ?? existing.name,
            age: age ?? existing.age,
        });
    }

    async deleteStudent(id) {
        return await this.studentRepository.delete(id);
    }

    async searchByName(name) {
        if (!name) throw new Error('MISSING_FIELDS');
        return await this.studentRepository.findByName(name);
    }
}
