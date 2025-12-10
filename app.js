import express from "express";
import customersRoute from "./routes/customersRoute.js";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.redirect("/customers");
});

app.use("/customers", customersRoute);

app.listen(port, () => {
  console.log("Server running at http://127.0.0.1:" + port);
});
