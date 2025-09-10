const express = require("express");
const dotenv = require("dotenv");
const passport = require("./middleware/user_auth");
const connectdb = require("./database_connect/connectdb");
const userRoutes = require("./routes/userRoutes");
const createMatch = require("./routes/organizerRoute");
dotenv.config(); 

const app = express();

// Middleware
 app.use(passport.initialize());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const localAuthMiddleware = passport.authenticate('local',{session:false})

// Test route
app.get("/",(req, res) => {
  res.send("Home page");
});

// Routes
app.use("/user",localAuthMiddleware,userRoutes);
app.use("/createMatch",createMatch);

// Connect DB & Start Server
const PORT = process.env.PORT || 3000;

connectdb().then(() => {
  console.log("✅ Database connected, starting server...");
  app.listen(PORT, () => {
    console.log(`🚀 Server listening on port ${PORT}`);
  });
}).catch((err) => {
  console.error("❌ Failed to connect to database:", err.message);
});
