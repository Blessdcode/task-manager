import { rateLimit } from "express-rate-limit";
import ErrorResponse from "../helpers/errorResponse.js";

// Only failed logins count towards the limit.
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) =>
    next(
      new ErrorResponse("Too many login attempts, please try again later", 429)
    ),
});
