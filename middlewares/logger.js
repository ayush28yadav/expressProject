export const logger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
};

export const validateStudentBody = (req, res, next) => {
  if (!req.body || !req.body.name || !req.body.email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  next();
};
