import User from "../../model/userModel.js";
import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import ErrorResponse from "../../helpers/errorResponse.js";
import crypto from "node:crypto";
import hashToken from "../../helpers/hashToken.js";
import generateToken from "../../helpers/generateToken.js";
import bcrypt from "bcryptjs";
import Token from "../../model/token.js";
import sendEmail from "../../helpers/sendEmail.js";

// register users
export const registerUser = asyncHandler(async (req, res, next) => {
  const { name, username, email, password } = req.body;

  if (!name || !username || !email || !password) {
    return next(new ErrorResponse("Please provide all fields", 400));
  }

  if (typeof email !== "string" || typeof password !== "string") {
    return next(new ErrorResponse("Invalid email or password format", 400));
  }

  if (password.length < 6) {
    return next(
      new ErrorResponse("Password must be at least 6 characters", 400)
    );
  }

  const userExists = await User.findOne({ email });

  if (userExists) {
    return next(new ErrorResponse("User already exists", 400));
  }

  const user = await User.create({
    name,
    username,
    email,
    password,
  });

  const token = generateToken(user._id);

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 30 * 24 * 60 * 60 * 1000,
    sameSite: "none",
    secure: true,
  });

  if (user) {
    const { _id, name, username, email, role, photo, bio, isVerified } = user;
    res.status(201).json({
      _id,
      name,
      username,
      email,
      role,
      photo,
      bio,
      isVerified,
    });
  } else {
    return next(new ErrorResponse("Invalid user data", 400));
  }
});

// login users
export const loginUser = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorResponse("All fields are required", 400));
  }

  // Reject objects such as { "$ne": null } before they reach the query
  if (typeof email !== "string" || typeof password !== "string") {
    return next(new ErrorResponse("Invalid email or password format", 400));
  }

  // Find user and include password in query
  const userExists = await User.findOne({ email }).select("+password");

  // Same response as a wrong password, so emails can't be probed
  if (!userExists) {
    return next(new ErrorResponse("Invalid email or password", 401));
  }

  const isMatch = await bcrypt.compare(password, userExists.password);

  if (!isMatch) {
    return next(new ErrorResponse("Invalid email or password", 401));
  }

  // generate token with user id
  const token = generateToken(userExists._id);

  if (userExists && isMatch) {
    const { _id, name, username, email, role, photo, bio, isVerified } =
      userExists;

    res.cookie("token", token, {
      path: "/",
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: "none",
      secure: true,
    });

    res.status(200).json({
      _id,
      name,
      username,
      email,
      role,
      photo,
      bio,
      isVerified,
    });
  } else {
    res.status(400).json({ message: "Invalid email or password" });
  }
});

// logout users
export const logoutUser = asyncHandler(async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "none",
    secure: true,
    path: "/",
  });

  res.status(200).json({ message: "User logged out successfully!" });
});

// get users
export const getUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user._id).select("-password");

  if (user) {
    res.status(200).json(user);
  } else {
    return next(new ErrorResponse("No user found!", 400));
  }
});

// users status
export const userLoginStatus = asyncHandler(async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Not authorized, please login!" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.status(200).json(true);
  } catch (error) {
    res.status(401).json(false);
  }
});

export const verifyEmail = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    return res.status(400).json({ message: "User is already verified" });
  }

  if (user.isVerified) {
    return next(new ErrorResponse("Email already verified!", 400));
  }

  let token = await Token.findOne({ userId: user._id });

  if (token) {
    await token.deleteOne();
  }

  const verificationToken = crypto.randomBytes(32).toString("hex") + user._id;

  const hashedToken = hashToken(verificationToken);

  await new Token({
    userId: user._id,
    verificationToken: hashedToken,
    createdAt: Date.now(),
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
  }).save();

  const verificationLink = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;

  const subject = "Email Verification - AuthKit";
  const send_to = user.email;
  const reply_to = "noreply@gmail.com";
  const template = "emailVerification";
  const send_from = "TO-DO";
  const name = user.name;
  const url = verificationLink;

  try {
    await sendEmail(subject, send_to, send_from, reply_to, template, name, url);
    console.log("Email sent successfully!");
    return res.status(200).json({ message: "Email sent!" });
  } catch (error) {
    console.log("Error sending email: ", error);
    return next(new ErrorResponse("Email not sent", 500));
  }
});

export const verifyUser = asyncHandler(async (req, res, next) => {
  const { verificationToken } = req.params;

  if (!verificationToken) {
    return next(new ErrorResponse("Invalid token", 400));
  }

  const hashedToken = hashToken(verificationToken);

  const userToken = await Token.findOne({
    verificationToken: hashedToken,

    expiresAt: { $gt: Date.now() },
  });

  if (!userToken) {
    return next(new ErrorResponse("Invalid or expired token", 400));
  }

  const user = await User.findById(userToken.userId);

  if (!user) {
    return next(new ErrorResponse("No user found!", 400));
  }

  if (user.isVerified) {
    return next(new ErrorResponse("Email already verified", 400));
  }

  user.isVerified = true;
  await user.save();
  await userToken.deleteOne();

  res.status(200).json({ message: "Email verified successfully!" });
});

export const updatePassword = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user._id).select("+password");

  if (!user) {
    return next(new ErrorResponse("No user found!", 400));
  }

  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return next(new ErrorResponse("Please provide all fields", 400));
  }

  if (typeof currentPassword !== "string" || typeof newPassword !== "string") {
    return next(new ErrorResponse("Invalid password format", 400));
  }

  if (newPassword.length < 6) {
    return next(
      new ErrorResponse("Password must be at least 6 characters", 400)
    );
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);

  if (!isMatch) {
    return next(new ErrorResponse("Invalid credentials", 400));
  }
  if (currentPassword == newPassword) {
    return next(
      new ErrorResponse(
        "New password cannot be the same with old password",
        400
      )
    );
  }

  if (isMatch) {
    user.password = newPassword;
    await user.save();
    res.status(200).json({ message: "Password updated successfully!" });
  } else {
    return next(new ErrorResponse("Invalid credentials", 400));
  }
});

export const updateUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user._id).select("+password");

  if (!user) {
    return next(new ErrorResponse("No user found!", 400));
  }

  const { name, email, bio, username, currentPassword, newPassword } = req.body;

  if (!name || !username || !email || !bio) {
    return next(new ErrorResponse("Please provide all fields", 400));
  }

  // Changing the password is optional
  if (newPassword) {
    if (
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string"
    ) {
      return next(new ErrorResponse("Current password is required", 400));
    }

    if (newPassword.length < 6) {
      return next(
        new ErrorResponse("Password must be at least 6 characters", 400)
      );
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return next(new ErrorResponse("Invalid credentials", 400));
    }

    if (currentPassword === newPassword) {
      return next(
        new ErrorResponse(
          "New password cannot be the same with old password",
          400
        )
      );
    }

    user.password = newPassword;
  }

  user.name = name;
  user.email = email;
  user.username = username;
  user.bio = bio;

  // A new address has to be verified again
  const emailChanged = user.isModified("email");
  if (emailChanged) {
    user.isVerified = false;
  }

  await user.save();

  if (emailChanged) {
    // Links sent to the old address must not verify the new one
    await Token.deleteMany({ userId: user._id });
  }

  const { password: _password, ...safeUser } = user.toObject();
  res.status(200).json(safeUser);
});
