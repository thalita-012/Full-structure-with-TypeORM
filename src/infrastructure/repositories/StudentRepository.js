import BaseRepository from "./BaseRepository.js";
import { StudentSchema } from "../schemas/StudentSchema.js";

export default class StudentRepository extends BaseRepository {
    constructor() {
        super(StudentSchema);
    }

    async findByName(name) {
        return await this.repository.find({
            where: {
                name: { $regex: name, $options: 'i' }
            }
        });
    }
}
