function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
}

function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.name === "ValidationError") {
    const errors = {};
    Object.keys(error.errors).forEach((key) => {
      errors[key] = error.errors[key].message;
    });
    return res.status(400).json({ success: false, message: "Validation failed.", errors });
  }

  if (error.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid resource ID." });
  }

  res.status(error.status || 500).json({
    success: false,
    message: error.status ? error.message : "An unexpected server error occurred."
  });
}

module.exports = { notFound, errorHandler };
