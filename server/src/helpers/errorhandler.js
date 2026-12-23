const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message;

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path}`;
  } else if (err.name === "MulterError") {
    statusCode = 400;
  } else if (err.code === 11000) {
    statusCode = 400;
    message = `${Object.keys(err.keyPattern || {}).join(", ")} already in use`;
  } else if (!err.statusCode) {
    // Unexpected error: log the details, don't send them to the client
    console.error(err);
    message = "Server error";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorHandler;
