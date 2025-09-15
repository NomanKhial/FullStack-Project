const express = require("express")
const cors = require('cors')
const path = require('path')
const router = require("./routes/home")
const app = express()



// middleware
app.use(cors({
    origin: 'http://localhost:5173/',
}))
app.use('/public', express.static(path.join(__dirname, "/public")))
app.use('/public/images', express.static(path.join(__dirname, "/public/images")))


// routes
app.use(["/", "/home", "/secret"], router)



app.listen(3000, ()=>console.log('server has started on port 3000'))