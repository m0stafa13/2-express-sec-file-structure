import { Router } from "express";
import { addUser, deleteUser, getAllData, getUserById, updateUser } from "./user.service.js";

const router = Router()
//! handle get all data 
router.get("/", (req, res) => {
    let data = getAllData()
    res.json(data)
})
//! handle get user by id 
router.get("/get-user-by-id", (req, res) => {
    let { id } = req.query
    let data = getUserById(id)
    res.json(data)
})
//! add new user 
router.post('/users/add-user', (req, res) => {

    let newUser = req.body
    let data = addUser(newUser)
    res.json(data)
})
//! delete user by id 
router.delete("/delete/user/:id", (req, res) => {
    let { id } = req.params
    let data = deleteUser(id)
    res.json(data)
})
//! update user
router.patch("/update-user", (req, res) => {
    let { id } = req.query
    let body = req.body
    let data = updateUser(id, body)
    res.json(data)
})

























export default router