const userModel = require("../models/userModel");

class userController {
    createUser = (req, res) => {
        const { name, email, age, password } = req.body
        if (!name || !email || !age || !password) {
            return res.status(400).json({ message: 'All fields are required' })
        }
        const user = userModel.create({ name, email, age, password })
        res.status(201).json(user)
    }
    getUsers = (req, res) => {
        res.json(userModel.getAll())
    }
    getUserById = (req, res) => {
        const user = userModel.getById(Number(req.params.id))
        if (!user) return res.status(404).json({ message: 'User not found' })
        res.json(user)
    }
    updateUser = (req,res) => {
        const user = userModel.update(Number(req.params.id), req.body)
        if (!user) return res.status(404).json({ message: 'User not found' })
        res.json(user)
    }
    deleteUser = (req,res) => {
        const user = userModel.remove(Number(req.params.id))
        if (!user) return res.status(404).json({ message: 'User not found' })
        res.json(user)
    }
}

module.exports = new userController()