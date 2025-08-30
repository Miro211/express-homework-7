const { readData, writeData } = require("../helpers/helpers");
class UserModel{
    getAll(){
        return readData()
    }
    getById(id){
        return readData().find(u => u.id === id)
    }
    create(user){
        const users = readData()
        user.id = Number(users.length ? users[users.length -1].id + 1 : 1)
        users.push(user)
        writeData(users)
        return user
    }
    update(id,newUser){
        const users = readData()
        const index = users.findIndex(u => u.id === id)
        if(index === -1) return null;
        users[index] = {...users[index], ...newUser, id}
        writeData(users)
        return users[index]
    }
    remove(id){
        const users = readData()
        const index = users.findIndex(u => u.id === id)
        if(index === -1) return null;
        const deleted = users.splice(index,1)[0]
        writeData(users)
        return deleted
    }
}

module.exports = new UserModel()