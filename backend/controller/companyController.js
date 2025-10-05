const Company = require('../models/companyModel');


const getCompanies = async (req, res, next) => {
  try {
    // fetch all companies
    const companies = await Company.find(); 
    res.status(200).json(companies);
  } catch (error) {
    next(error); 
  }
};

module.exports = { getCompanies };
