require("reflect-metadata");
require("dotenv").config();
const express = require("express");
const path = require("path");
const Home = require("./controllers/Home");
const gearRoutes = require("./routes/Gear");
const memberRoutes = require("./routes/Member");
const checkoutRoutes = require("./routes/Checkout");
const { requestLogger } = require("./middleware/logger");
const { runServer, mongoosePromise } = require("./startApp");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");

const app = express();
const PORT = process.env.PORT || 3000;

// Configure sessions
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      clientPromise: mongoosePromise.then((m) => m.connection.getClient()),
    }),
    rolling: true,
    cookie: { maxAge: 60 * 60 * 1000 },
  }),
);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(requestLogger);

// Dashboard
app.get("/", Home.index);

app.use("/gear", gearRoutes);
app.use("/members", memberRoutes);
app.use("/checkouts", checkoutRoutes);

// Anything that didn't match a route above
app.use((req, res) => {
  res
    .status(404)
    .render("404", { title: "Not Found", message: "That page doesn't exist." });
});

runServer(app, PORT).catch((e) => console.log(e));
