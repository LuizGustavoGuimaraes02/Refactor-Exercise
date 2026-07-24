const errorHandler = (error, req, res, next) => {
  let statusCode = 500;

  if (error.name === "ValidationError") {
    statusCode = 400;
  }

  if (error.name === "CastError") {
    statusCode = 400;
  }

  res.status(statusCode).json({
    status: "error",
    message: error.message || "Internal server error",
  });
};

module.exports = errorHandler;