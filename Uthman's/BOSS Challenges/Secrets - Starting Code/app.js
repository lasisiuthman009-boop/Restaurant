require("dotenv").config()
const express = require("express")
const bodyParser = require("body-parser")
const mongoose = require("mongoose")
const md5 = require("md5")
// const encrypt = require("mongoose-encryption")




const app = express()

app.use(bodyParser.urlencoded({extended: true}))

app.set("view engine", "ejs")

app.use(express.static("public"))

mongoose.connect("mongodb://localhost:27017/secretsDB")

const userSchema = new mongoose.Schema({
    email: String,
    password: String
})

// const secret = process.env.SECRET
// userSchema.plugin(encrypt, {secret: secret, encryptedFields: ["password"]})

const User = mongoose.model("User", userSchema)



app.get("/", (req, res)=>{
    res.render("home")
})

app.get("/login", (req, res)=>{
    res.render("login")
})

app.post("/login", (req, res)=>{
    async function checking() {
        try{
            const finding = await User.findOne({email: req.body.useremail})
             console.log(finding.password)
            if (finding.password === md5(req.body.userpassword)){
                res.render("secrets")   
            } else{
               res.send("Incorrect username or password")
            }
            
        } catch(err){
            console.log(err)
        }
    }

    checking()
})

app.get("/register", (req, res)=>{
    res.render("register")
})

app.post("/register", (req, res)=>{

    async function register() {
        try{
            const finding = await User.findOne({email: req.body.useremail})
            if (!finding) {
               await User.insertOne({email: req.body.useremail, password: md5(req.body.userpassword)})
               res.render("secrets") 
            } else{
                res.send("Already registered")
            }
            
        }
        catch(err){
            console.log("Sorry couldn't register")
        }
    }

    register()
})



app.listen(3000, function () {
    console.log("Server started on port 3000")
})
