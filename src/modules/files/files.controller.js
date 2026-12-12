import File from "./file.model.js"

export const createFile = async (req, res) => {
    try {
        const { filename, contentType, size } = req.body;

        const file = await File.create({
            filename,
            contentType,
            size
        })

        res.status(201).json({
            success: true,
            message: "File record created successfully",
            data: file
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getAllFiles = async (req, res) => {
    try {
        const files = await File.find()
        res.status(200).json({
            success: true,
            message: "Data fetched successfully",
            count: files.length,
            data: files
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getFileById = async (req, res) => {
    try {
        const id = req.params.id
        const file = await File.findById(id)

        if (!file) {
            return res.status(404).json({
                success: false,
                message: "File not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "File Fetched Successfully",
            data: file
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const updateFileStatus = async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body

        const file = await File.findByIdAndUpdate(
            id,
            { status },
            {
                new: true,
                runValidators: true
            }
        )

        if (!file) {
            return res.status(404).json({
                success: false,
                message: "File not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "File status has been updated successfully",
            data: file
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }

}

export const deleteFile = async (req, res) => {
    try {
        const { id } = req.params

        const file = await File.findByIdAndDelete(id)

        if(!file){
            return res.status(404).json({
                success:true,
                message:"File not found"
            })
        }

        res.status(200).json({
            success:true,
            message:"File record deleted successfully",
            data:file
        })

    } catch (error) {
        res.status(404).json({
            success: true,
            message: error.message
        })
    }
}