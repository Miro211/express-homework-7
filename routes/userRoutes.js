const express = require('express')
const router = express.Router()
const controllers = require('../controllers/controllers');
router.post("/", controllers.createUser)
router.get('/', controllers.getUsers)
router.get('/:id', controllers.getUserById)
router.put('/:id', controllers.updateUser)
router.delete("/:id", controllers.deleteUser)

module.exports = router
