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

import authMiddleware from "../../middleware/auth.middleware.js"

import validateObjectId from "../../middleware/validate.js"

const router = express.Router();

router.post(
    "/", 
    authMiddleware,
    validate(createFileSchema), 
    createFile
);

router.get("/",authMiddleware, getAllFiles)

router.get("/:id", authMiddleware, validateObjectId, getFileById)

router.patch("/:id",authMiddleware, validateObjectId, validate(updateFileStatusSchema),updateFileStatus)

router.delete("/:id",authMiddleware, validateObjectId, deleteFile);

export default router