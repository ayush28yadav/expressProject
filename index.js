import express from "express";
import studentRoutes from "./Routes/studentRoutes.js";
import { logger } from "./middlewares/logger.js";

const app = express();
const PORT = 5000;

// 1) Basic Express: req, res, and response
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Express teaching app" });
});

// 2) Request body parsing
app.use(express.json());
// 5) Middleware example
app.use(logger);

// 3) Route example with req.query, req.params, req.body
app.get("/demo", (req, res) => {
  const number1 = Number(req.query.number1 || 0);
  const number2 = Number(req.query.number2 || 0);
  const sum = number1 + number2;

  res.json({
    message: "This route uses req.query values to do an operation",
    number1,
    number2,
    sum
  });
});

// 4) Example route with params
app.get("/hello/:name", (req, res) => {
  res.json({ message: `Hello ${req.params.name}` });
});



// 6) Mount routes
app.use("/api/students", studentRoutes);

// 7) 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`);
});

// 1. Start with app.get("/", (req, res) => { res.send("Hello") })
// 2. Introduce req and res
// 3. Add express.json() for req.body
// 4. Show req.query with /demo?name=Alice
// 5. Show req.params with /hello/Alice
// 6. Move logic into routes
// 7. Move logic into controllers
// 8. Add middlewares like logger
// 9. Show middleware chaining with multiple middleware functions
// 10. Cover GET, POST, PUT, PATCH, DELETE using an in-memory array
