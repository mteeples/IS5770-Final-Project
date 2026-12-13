const postgres = require("./app-data-source");
const mongoose = require("mongoose");

// Only start listening once the database connection is ready
async function runServer(app, PORT = 3000) {
  const postgresPromise = postgres.initialize();
  const mongoosePromise = mongoose.connect(process.env.MONGODB_URI);

  // Wait for both postgres and mongoose to init
  await Promise.all([postgresPromise, mongoosePromise]);

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = { runServer };
