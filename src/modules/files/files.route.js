import express from "express"
import {
    createFile,
    getAllFiles,
    getFileById,
    updateFileStatus,
    deleteFile
} from "./files.controller.js"

const router = express.Router();

router.post("/", createFile)

router.get("/", getAllFiles)

router.get("/:id", getFileById)

router.patch("/:id",updateFileStatus)
router.delete("/:id", deleteFile);

export default router