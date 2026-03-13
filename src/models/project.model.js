import mongoose, { Schema } from "mongoose";

const projectSchema = new Schema(
  {
    description: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

projectSchema.index({ createdBy: 1, createdAt: -1 });

export const Project = mongoose.model("Project", projectSchema);
