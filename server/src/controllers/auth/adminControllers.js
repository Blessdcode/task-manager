import asyncHandler from "express-async-handler";
import User from "../../model/userModel.js";
import TaskModel from "../../model/taskModel.js";
import Token from "../../model/token.js";
import Image from "../../model/imageModel.js";
import ErrorResponse from "../../helpers/errorResponse.js";

export const deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return next(new ErrorResponse("User not found", 404));
  }

  await Promise.all([
    TaskModel.deleteMany({ user: user._id }),
    Token.deleteMany({ userId: user._id }),
    Image.deleteMany({ userId: user._id }),
  ]);

  res.status(200).json({ message: "User deleted successfully" });
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({});
  res.status(200).json(users);
});
