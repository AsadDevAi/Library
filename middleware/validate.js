const { z } = require("zod");

const validate = (schema) => (req, res, next) => {
    try {
        
        schema.parse(req.body);
        next();
    } catch (error) {
        if (error instanceof z.ZodError) {

            const formatlanganXatolar = error.flatten().fieldErrors;

            return res.status(400).json({
                status: "Validation xatosi",
                xabarlar: formatlanganXatolar
            });
        }
        
        res.status(500).json({ message: "Serverda tekshirish xatosi" });
    }
};

module.exports = validate;
