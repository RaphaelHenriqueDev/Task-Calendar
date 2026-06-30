const path = require("path");

const storage = process.env.DATABASE_STORAGE || path.resolve(__dirname, "data", "database.sqlite");

module.exports = {
  development: {
    dialect: "sqlite",
    storage,
    logging: false
  },
  test: {
    dialect: "sqlite",
    storage: ":memory:",
    logging: false
  },
  production: {
    dialect: "sqlite",
    storage,
    logging: false
  }
};
