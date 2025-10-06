const express = require('express');
const dotenv = require('dotenv');
const errorHandler = require("./middleware/errorHandler")
const companyRoutes = require("./routes/companyRoutes")
const seedCompanies = require('./config/db');
const cors = require('cors')

dotenv.config();
seedCompanies()


const app = express();
app.use(express.json());

// CORS configuration
const allowedOrigins = ['http://localhost:3000', 'http://localhost:3001'];
app.use(cors({
  origin: function(origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = `The CORS policy for this site does not allow access from the specified Origin.`;
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true, // allow cookies/auth headers
}));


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