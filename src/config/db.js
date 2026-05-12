import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { StudentSchema } from "../infrastructure/schemas/StudentSchema.js";

dotenv.config();

export const AppDataSource = new DataSource({
    type: "mongodb",
    url: process.env.MONGODB_URI,
    useNewUrlParser: true,
    useUnifiedTopology: true,
    synchronize: true,
    logging: true,
    entities: [StudentSchema],
});

export const initializeDB = async () => {
    try {
        await AppDataSource.initialize();
        console.log("✅ Data Source has been initialized!");
    } catch (err) {
        console.error("❌ Error during Data Source initialization", err);
    }
};
