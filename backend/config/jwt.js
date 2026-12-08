function getJwtSecret() {
  if (process.env.NODE_ENV === "production" && !process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is required in production");
  }
  return process.env.JWT_SECRET || "dev_jwt_secret_change_me";
}

module.exports = { getJwtSecret };
