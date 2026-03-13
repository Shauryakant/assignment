import mongoose from "mongoose";
import { Project } from "../models/project.model.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";

const createProject = async (req, res) => {
  const { description, name } = req.body;

  if (!name || name.trim().length < 3 || name.trim().length > 80) {
    throw new ApiError(400, "Name must be between 3 and 80 characters");
  }
  if (
    !description ||
    description.trim().length < 10 ||
    description.trim().length > 500
  ) {
    throw new ApiError(400, "Description must be between 10 and 500 characters");
  }

  const project = await Project.create({
    description,
    name,
    createdBy: new mongoose.Types.ObjectId(req.user._id),
  });

  return res
    .status(201)
    .json(new ApiResponse(201, project, "Successfully created a project"));
};

const getProjects = async (req, res) => {
  const fetchedProjects = await Project.find()
    .populate("createdBy", "username email role")
    .sort({ createdAt: -1 });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        fetchedProjects,
        "Successfully fetched projects",
      ),
    );
};

const getProjectById = async (req, res) => {
  const { projectId } = req.params;

  if (!mongoose.isValidObjectId(projectId)) {
    throw new ApiError(400, "Invalid project id");
  }

  const project = await Project.findById(projectId).populate(
    "createdBy",
    "username email role",
  );

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, project, "Successfully fetched the project"));
};

const updateProjectById = async (req, res) => {
  const { projectId } = req.params;
  const { name, description } = req.body;

  if (!name || name.trim().length < 3 || name.trim().length > 80) {
    throw new ApiError(400, "Name must be between 3 and 80 characters");
  }
  if (
    !description ||
    description.trim().length < 10 ||
    description.trim().length > 500
  ) {
    throw new ApiError(400, "Description must be between 10 and 500 characters");
  }

  if (!mongoose.isValidObjectId(projectId)) {
    throw new ApiError(400, "Invalid project id");
  }

  const project = await Project.findByIdAndUpdate(
    projectId,
    {
      description,
      name,
    },
    { new: true },
  );

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, { project }, "Successfully updated the project"),
    );
};

const deleteProjectById = async (req, res) => {
  const { projectId } = req.params;

  if (!mongoose.isValidObjectId(projectId)) {
    throw new ApiError(400, "Invalid project id");
  }

  const project = await Project.findByIdAndDelete(projectId);
  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Successfully deleted the project"));
};

export {
  createProject,
  deleteProjectById,
  updateProjectById,
  getProjectById,
  getProjects,
};
