/** Small Express app that mounts the Task 3 router. Run: npm start */
const express = require("express");
const { usersRouter } = require("./usersRouter");

const app = express();
app.use(express.json());
app.use(usersRouter);

// Malformed JSON body -> 400 JSON instead of an HTML error page
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body must be valid JSON" });
  }
  return next(err);
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
}

module.exports = { app };
