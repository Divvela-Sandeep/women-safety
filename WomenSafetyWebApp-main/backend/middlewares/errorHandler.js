const { constants } = require('../constants');

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  const response = {
    title: "Server Error",
    message: err.message,
  };

  // Include stack trace only in development
  if (process.env.NODE_ENV === 'development') {
    response.stackTrace = err.stack;
  }

  switch (statusCode) {
    case constants.VALIDATION_ERROR:
      response.title = "Validation Error";
      break;
    case constants.NOT_FOUND:
      response.title = "Not Found";
      break;
    case constants.UNAUTHORIZED:
      response.title = "Unauthorized Error";
      break;
    case constants.FORBIDDEN:
      response.title = "Forbidden Error";
      break;
    case constants.SERVER:
      response.title = "Server Error";
      break;
    default:
      response.title = "Server Error";
      break;
  }

  res.status(statusCode).json(response);
};

module.exports = errorHandler;
