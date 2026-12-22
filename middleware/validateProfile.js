function validateProfile(req, res, next) {
  const body = req.body || {};
  const fields = ["name", "email", "title", "bio"];
  const missing = [];

  for (const field of fields) {
    if (typeof body[field] !== "string" || body[field].trim() === "") {
      missing.push(field);
    }
  }

  if (missing.length > 0) {
    return res.status(400).json({
      error: "Missing or invalid required fields",
      fields: missing
    });
  }

  if (!body.email.includes("@") || !body.email.includes(".")) {
    return res.status(400).json({ error: "Email is not valid" });
  }

  next();
}

module.exports = validateProfile;