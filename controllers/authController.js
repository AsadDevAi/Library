const Librarian = require("../models/Librarian");
const User = require("../models/User");
const bcrypt = require("bcrypt");


exports.registerLibrarian = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newLibrarian = await Librarian.create({
            name, email, password: hashedPassword
        });
        
        res.status(201).json(newLibrarian);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


exports.createUser = async (req, res) => {
    try {
        const { name, email, password, librarianId } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name, email, password: hashedPassword, registeredBy: librarianId
        });

        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().populate('registeredBy', 'name email');
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
