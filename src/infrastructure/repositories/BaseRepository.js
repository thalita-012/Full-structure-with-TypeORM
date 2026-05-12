import { AppDataSource } from "../../config/db.js";

export default class BaseRepository {
    constructor(entitySchema) {
        this.repository = AppDataSource.getRepository(entitySchema);
    }

    async findAll() {
        return await this.repository.find();
    }

    async findById(id) {
        return await this.repository.findOneBy({ id });
    }

    async create(data) {
        const entity = this.repository.create(data);
        return await this.repository.save(entity);
    }

    async update(id, data) {
        await this.repository.update(id, data);
        return await this.findById(id);
    }

    async delete(id) {
        return await this.repository.delete(id);
    }
}
