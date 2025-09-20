import express from 'express'
import {registerUser, loginUser, userCredits} from "../controller/userController.js"
import userAuth from '../middleware/auth.js'


const userRouter = express.Router()

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.get('/credits', userAuth, userCredits, (req, res)=>{
   res.send("Credits route working");

})
export default userRouter

//localhost:4000/api/user/register
//http://localhost:4000/api/user/login
