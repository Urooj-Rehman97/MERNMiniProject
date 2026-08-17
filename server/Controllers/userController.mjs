import user from "../Models/user.mjs"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const SECRET_KEY = "abcdef"
//SignUp
//http://localhost:3000/project/signup

export const signup = async(req,res)=>{
    try {
       const {name, email,password} = req.body 
       const emailexists = await user.findOne({email:email})
       if(!emailexists){
        const newUser = new user({
            name: name,
            email: email,
            password: bcrypt.hashSync(password, 10),
            role: "User"
        })

        const userData = await newUser.save()
        res.send({message: "User Register Successfully"})
       
       }else{
        res.send({message: "Email Already Exists"})
       }
    } catch (error) {
        res.send({ErrorMessage: error})
    }
}

//http://localhost:3000/project/login
// install jwt token in server using command: nim i jsonwebtoken
export const login = async(req,res)=>{
    try {
       const {email, password} = req.body
       const login = await user.findOne({email: email})
       if(!login){
        res.send({message: "Email Not Found", "sts":1})
       } else{
        const token = jwt.sign({userId:login._id},SECRET_KEY,{expiresIn:'1hr'})
        const uname = login.name
        const role = login.role
        const expiresAt = new Date(Date.now()+(60*60*1000))
        const pwd = await bcrypt.compare(password, login.password)
        if(pwd){
          res.send({message: "Login Successfully", "sts":0, "UserName": uname, token, "Role": role})  
          res.send({login})
        }else{
            res.send({message: "Incorrect Password", "sts":1})
        }
       }
    } catch (error) {
        res.send({ErrorMessage: error.message})

    }
}


