import express from "express"
import {
    createFile,
    getAllFiles,
    getFileById,
    updateFileStatus,
    deleteFile
} from "./files.controller.js"

import validate from "../../middleware/validate.js"
import {
    createFileSchema,
    updateFileStatusSchema
}from "./file.validation.js"

import validateObjectId from "../../middleware/validate.js"

const router = express.Router();

router.post("/", validate(createFileSchema), createFile)

router.get("/", getAllFiles)

router.get("/:id", validateObjectId, getFileById)

router.patch("/:id",validateObjectId, validate(updateFileStatusSchema),updateFileStatus)
router.delete("/:id",validateObjectId, deleteFile);

export default router