const { body, validationResult } = require("express-validator");

const jobValidation = [
  body("title")
    .notEmpty()
    .withMessage("Job title is required"),

  body("company")
    .notEmpty()
    .withMessage("Company name is required"),

  body("location")
    .notEmpty()
    .withMessage("Location is required"),

  body("salary")
    .isNumeric()
    .withMessage("Salary must be a number")
    .isFloat({ min: 1 })
    .withMessage("Salary must be greater than 0"),

  body("description")
    .notEmpty()
    .withMessage("Description is required"),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }

  next();
};

module.exports = {
  jobValidation,
  validate,
};