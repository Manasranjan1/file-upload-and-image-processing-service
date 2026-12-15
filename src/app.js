import express from "express"
import cors from "cors"
import fileRoutes from "./modules/files/files.route.js";
import errorHandler from "./middleware/errorHandler.js"
import authRoutes from "./modules/auth/auth.routes.js"
import authMiddleware from "./middleware/auth.middleware.js"
const app = express()

app.use(express.json())
app.use(cors())

app.use("/api/v1/files", fileRoutes)
app.use("/api/v1/auth", authRoutes);

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "File Upload Service is running",
        timestamp: new Date().toISOString(),
    })
})

app.get("/api/v1/auth/protected", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "You have accessed a protected route",
    user: req.user,
  });
});


app.use(errorHandler);

export default app