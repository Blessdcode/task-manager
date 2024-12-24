import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import User from "../model/userModel.js";
import ErrorResponse from "../helpers/errorResponse.js";

export const protect = asyncHandler(async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return next(new ErrorResponse("Not authorized, please login! ", 401));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return next(new ErrorResponse("No user found! ", 401));
    }

    req.user = user;
    next();
  } catch (error) {
    return next(new ErrorResponse("Not authorized, token failed! ", 401));
  }
});
