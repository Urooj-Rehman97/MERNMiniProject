import express, { Router } from 'express'
import { login, signup } from '../Controllers/userController.mjs'
const myroutes = Router()

myroutes.post("/signup", signup)
myroutes.post("/login", login)

export default myroutes