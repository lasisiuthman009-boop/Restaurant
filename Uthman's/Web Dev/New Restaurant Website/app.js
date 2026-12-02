const express = require("express")
const bodyParser = require("body-parser")


const app = express()


let orders = []



app.set("view engine", "ejs")

app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static("public"))


app.get("/", (req, res) => {
    res.render("home")
})
app.post("/", (req, res) => {
    let order = {
        orderImg: req.body.foodImg,
        orderBody: req.body.food,
        orderQty: req.body.quantity,
        foodPrice: req.body.price,
    }
    orders.push(order)
    res.redirect("/cart")
    console.log(order);
    
    
    

})



app.get("/order", (req, res) => {
    res.render("order")
})
app.post("/order", (req, res)=>{
    let userName = req.body.userName
    let userAddress = req.body.userAddress
    let userNo = req.body.userNo
    if (express.response.statusCode === 200){
        res.redirect("/success")
    } else{
        res.redirect("/failure")
    }
    console.log(userName + " " + userAddress + " " + userNo)
})
app.get("/about", (req, res) => {
    res.render("about")
})
app.get("/contact", (req, res) => {
    res.render("contact")
})
app.get("/cart", (req, res) => {

    res.render("cart", {
        userOrders: orders,
    })

})
app.post("/remove", (req, res) => {
    let i = req.body.remove
    orders.splice(i, 1)
    res.redirect("/cart")

})
app.get("/foods", (req, res)=>{
    res.render("foods")
})

app.get("/success", (req, res)=>{
    res.render("success")
})

app.get("/failure", (req, res)=>{
    res.render("failure")
})





app.listen(3000, () => {
    console.log("server started on port 3000")
})




