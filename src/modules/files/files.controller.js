import File from "./file.model.js"
import asyncHandler from "../../utils/asyncHandler.js";

export const createFile = asyncHandler(async (req, res) => {
  const { filename, contentType, size } = req.body;

  const file = await File.create({
    userId: req.user.userId,
    filename,
    contentType,
    size,
  });

  res.status(201).json({
    success: true,
    message: "File created successfully",
    data: file,
  });
});

export const getAllFiles = asyncHandler(async (req, res) => {
  // Get query parameters
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(
    100,
    Math.max(1, parseInt(req.query.limit, 10) || 10)
  );

  // Calculate how many documents to skip
  const skip = (page - 1) * limit;

  // Fetch files and total count
  const [files, totalFiles] = await Promise.all([
    File.find({ userId : req.user.userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    File.countDocuments({userId:req.user.userId}),
  ]);

  // Calculate total pages 
  const totalPages = Math.ceil(totalFiles / limit);

  res.status(200).json({
    success: true,
    data: files,
    pagination: {
      totalFiles,
      totalPages,
      currentPage: page,
      limit,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1 && totalFiles > 0,
    },
  });
});

export const getFileById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const file = await File.findOne({
    _id: id,
    userId: req.user.userId,
  });

  if (!file) {
    return res.status(404).json({
      success: false,
      message: "File not found",
    });
  }

  res.status(200).json({
    success: true,
    data: file,
  });
});

export const updateFileStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const file = await File.findOneAndUpdate(
    {
      _id: id,
      userId: req.user.userId,
    },
    {
      status,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!file) {
    return res.status(404).json({
      success: false,
      message: "File not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "File status updated successfully",
    data: file,
  });
});

export const deleteFile = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const file = await File.findOneAndDelete({
    _id: id,
    userId: req.user.userId,
  });

  if (!file) {
    return res.status(404).json({
      success: false,
      message: "File not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "File deleted successfully",
  });
});



