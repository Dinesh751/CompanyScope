const express = require('express');
const dotenv = require('dotenv');
const errorHandler = require("./middleware/errorHandler")
const companyRoutes = require("./routes/companyRoutes")
const seedCompanies = require('./config/db');

dotenv.config();
seedCompanies()


const app = express();
app.use(express.json());

// Routes
app.use('/api/companies', companyRoutes); 

app.use((req, res, next) => {
  res.status(404);
  const error = new Error(`Page not found - ${req.originalUrl}`);
  next(error); 
});


app.use(errorHandler);
const port = process.env.PORT || 8080;

app.listen(port, () => 
    console.log(`App is running on ${port}`)
)