const { z } = require("zod");

const registerSchema = z.object({
    name: z.string().min(2, "Ism juda qisqa"),
    email: z.string().email("Noto'g'ri email"),
    password: z.string().min(6, "Parol kamida 6 ta belgidan iborat bo'lsin")
});

module.exports = { registerSchema };
