
const errorHandler = (err, req, res, next) => {
  console.error(err);

  // Mongoose validation errors
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: err.message
    });
  }

  // Invalid MongoDB ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid resource ID"
    });
  }

  // Duplicate key errors
  if (err.code === 11000) {
    return res.status(400).json({
      message: "Duplicate value"
    });
  }

  // Unexpected server errors
  res.status(500).json({
    message: "Internal Server Error"
  });
};

module.exports = errorHandler;
