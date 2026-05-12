import { EntitySchema } from "typeorm";
import { Student } from "../../domain/entities/Student.js";

export const StudentSchema = new EntitySchema({
    name: "Student",
    target: Student,
    columns: {
        id: {
            primary: true,
            type: "mongodb-oid",
            objectId: true,
        },
        name: {
            type: "string",
        },
        age: {
            type: "int",
        },
    },
});
