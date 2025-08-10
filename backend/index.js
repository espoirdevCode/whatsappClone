import express from "express"
import bodyParser from "body-parser"
import categorieRoute from "./routes/categorieRoute.js"
import citationRoute from "./routes/citationRoute.js"
import cors from "cors"

const app = express()
app.use(cors());



app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

app.use(express.static("public"))

app.use("/categorie", categorieRoute)
app.use("/citation", citationRoute)

app.get("/", (req, res) => {
    res.status(200).send("sur la route serveur")
})

app.post("/login", (req, res)=>{
    res.status(200).send(req.body)
})




app.listen(8000)