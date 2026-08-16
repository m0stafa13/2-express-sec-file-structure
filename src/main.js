import express from "express"
const app = express()
// importing router from user controller 
import userRouter from "./module/user/user.controller.js"
// user express as json 
app.use(express.json())
app.use( "/api/v1/users", userRouter)


app.listen(3000, () => {
    console.log("server is funning on port 3000");
})