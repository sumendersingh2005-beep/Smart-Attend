require('dotenv').config(); // MUST be the first line

const mongoose = require('mongoose');
const express = require('express');
const chalk = require('chalk');
const backend = express();
const http = require('http').Server(backend);
const cors = require('cors');
const routess = require('./routes/index');

// Middleware
backend.use(express.json());
backend.use(cors({
    origin: '*', 
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

// Routes
backend.use(routess);

// Connect to database
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    const port = process.env.PORT || 5000;  
    http.listen(port, () => {
      console.log(`${chalk.green(' Server is running on port')} ${chalk.blue(port)}`);
      console.log(chalk.red('Connected to MongoDB'));

      // ✅ DEBUG ENV VARIABLES
      console.log("TWILIO SID:", process.env.TWILIO_ACCOUNT_SID);
      console.log("TWILIO TOKEN:", process.env.TWILIO_AUTH_TOKEN);
      console.log("TWILIO NUMBER:", process.env.TWILIO_WHATSAPP_NUMBER);
    });
  })
  .catch((err) => {
    console.error(chalk.red("❌ Failed to connect MongoDB: "), err.message);
  });
