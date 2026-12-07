function getJwtSecret() {
  return process.env.JWT_SECRET || "dev_jwt_secret_change_me";
}

module.exports = { getJwtSecret };
