require('dotenv').config();

/* eslint-disable no-constant-binary-expression */
/* eslint-disable no-undef */
const express = require('express');
const userRoutes = require('./routes/user');
require('./db');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

app.use("/users", userRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on ${process.env.PORT}`);
}); 