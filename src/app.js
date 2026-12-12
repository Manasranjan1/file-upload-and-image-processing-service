import express from "express"
import cors from "cors"
import fileRoutes from "./modules/files/files.route.js"
import errorHandler from "./middleware/errorHandler.js"
const app = express()

app.use(express.json())
app.use(cors())

app.use("/api/v1/files", fileRoutes)

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "File Upload Service is running",
        timestamp: new Date().toISOString(),
    })
})
app.use(errorHandler);

export default app