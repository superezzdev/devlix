//Making server for gateway
import express from "express";
import dotenv from "dotenv";
dotenv.config();

const port = process.env.PORT || 3000;

//Creating express app
const app = express();

app.listen(port, () => {
  console.log(`Gateway server is running on port ${port}`)});