const fs = require("fs")
const path = require("path")

const filePath = path.join(__dirname, '..', 'db', 'users.json')
const readData = () => JSON.parse(fs.readFileSync(filePath, "utf-8"))
const writeData = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2))

module.exports = { readData, writeData }