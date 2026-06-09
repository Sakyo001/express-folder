import request from 'supertest';
import app from '../app.js';

describe("TODO Api", () => {
    test("GET /api/todos must return todo", async () => {
        const response = await request(app)
        .get("/api/todos");
        
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    test("POST /api/todos must create todo", async () => {
        const response = await request(app)
            .post("/api/todos")
            .set("Content-Type", "application/json")
            .send({
                "title": "supertest"
            })

        expect(response.status).toBe(201);
    });

});











