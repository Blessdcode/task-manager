import ErrorResponse from "../helpers/errorResponse.js";

const SAFE_METHODS = ["GET", "HEAD", "OPTIONS"];

// The auth cookie is sameSite "none", so browsers attach it to requests from
// any site. Reject state-changing requests that come from another origin.
// Non-browser clients send no Origin header and are allowed through.
const originCheck = (req, res, next) => {
  const { origin } = req.headers;

  if (
    SAFE_METHODS.includes(req.method) ||
    !origin ||
    origin === process.env.FRONTEND_URL
  ) {
    return next();
  }

  return next(new ErrorResponse("Origin not allowed", 403));
};

export default originCheck;
