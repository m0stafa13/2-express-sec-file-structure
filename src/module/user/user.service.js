//write api logic 
import fs, { read } from "fs"
import path from "path"
let readData = () => {
    return JSON.parse(fs.readFileSync(path.resolve('./src/data/user.json'), "utf-8"))
}
let writeData = (data) => {
    return fs.writeFileSync(path.resolve("./src/data/user.json"), JSON.stringify(data), "utf-8")
}
// get all users 
export let getAllData = () => {
    let allData = readData()
    return allData
}
// get user by id 
export let getUserById = (id) => {
    let data = readData()
    let findUser = data.find((user) => {
        return user.id == id
    })
    if (findUser) {
        return findUser
    } else {
        return {
            message: "user is not found "
        }
    }
}
// add new user 
export let addUser = (newUser) => {
    let { name, password, email, age } = newUser
    let data = readData()
    let findUser = data.find((user) => {
        return user.email == email
    })


    if (findUser) {
        return {
            message: "user already exists"
        }
    } else {
        let id = 2 + data.length
        data.push({ id, name, password, email, age })
        writeData(data)
        return data
    }
}
// delete user 
export let deleteUser = (id) => {
    let data = readData()
    let userIndex = data.findIndex((user) => {
        return user.id == id
    })
    console.log(userIndex);

    if (userIndex >= 0) {
        data.splice(userIndex, 1)
        writeData(data)
        return {
            message: "user deleted "
        }
    } else {
        return {
            message: "user not fund"
        }
    }
}
// update user 
export let updateUser = (id, oldData) => {
    let data = readData()
    let findUser = data.find((user) => {
        return user.id == id
    })
    if (findUser) {
        let { name, email, password, age } = oldData
        name ? findUser.name = name : null
        email ? findUser.email = email : null
        password ? findUser.password = password : null
        age ? findUser.age = age : null
        writeData(data)
        return {
            message: "user updated ",
            user: findUser
        }
    } else {
        return {
            message: "user not found"
        }
    }
}









