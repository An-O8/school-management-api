const { body, query, validationResult } = require("express-validator");
const xss = require("xss");

const sanitizeText = (value) => {
  return typeof value === "string" ? xss(value) : value;
};

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }
  next();
};

const validateAddSchool = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 2, max: 255 }).withMessage("Name must be between 2 and 255 characters")
    .customSanitizer(sanitizeText),

  body("address")
    .trim()
    .notEmpty().withMessage("Address is required")
    .isLength({ min: 5, max: 500 }).withMessage("Address must be between 5 and 500 characters")
    .customSanitizer(sanitizeText),

  body("latitude")
    .notEmpty().withMessage("Latitude is required")
    .isFloat({ min: -90, max: 90 }).withMessage("Latitude must be a number between -90 and 90")
    .toFloat(),

  body("longitude")
    .notEmpty().withMessage("Longitude is required")
    .isFloat({ min: -180, max: 180 }).withMessage("Longitude must be a number between -180 and 180")
    .toFloat(),

  handleValidationErrors,
];

const validateListSchools = [
  query("latitude")
    .notEmpty().withMessage("Latitude is required")
    .isFloat({ min: -90, max: 90 }).withMessage("Latitude must be a number between -90 and 90")
    .toFloat(),

  query("longitude")
    .notEmpty().withMessage("Longitude is required")
    .isFloat({ min: -180, max: 180 }).withMessage("Longitude must be a number between -180 and 180")
    .toFloat(),

  handleValidationErrors,
];

module.exports = { validateAddSchool, validateListSchools };
