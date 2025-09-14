require("dotenv").config();
const express = require("express");
const cors = require("cors");

const whoisRoute = require("./routes/whois");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cors());

app.use("/api", whoisRoute);

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));