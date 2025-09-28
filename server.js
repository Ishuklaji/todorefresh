const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
const colors = require("colors");
const cors = require("cors");

//env config

dotenv.config();

//rest object
const app = express();

//middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

//routes
app.use("/api/v1/test", require("./routes/testRouter"));
// app.get("/", (req, res) => {
//   res.status(200).send("<h1>Wilkommen</h1>");
// });

//port
const PORT = process.env.PORT || 8080;

//listen

app.listen(
  PORT,
  console.log(
    `Server running on ${process.env.DEV_MODE} mode at http://localhost:${PORT}/api/v1/test`
      .white.bgMagenta
  )
);
