import express from "express"
import routesProduct from "./routes/route"

const app = express()
const PORT = 3500

app.use(express.json())

app.use("/api/v2", routesProduct)

app.listen(PORT, () => {
    console.log("Server is Running")
})