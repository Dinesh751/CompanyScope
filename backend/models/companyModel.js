const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true }
}, { _id: false }); // prevent auto _id for subdocuments

const addressSchema = new mongoose.Schema({
  street: { type: String, default: '' },
  city: { type: String, default: '' },
  state: { type: String, default: '' },
  country: { type: String, default: '' },
  postal_code: { type: String, default: '' }
}, { _id: false });

const locationSchema = new mongoose.Schema({
  lat: { type: Number, default: 0 },
  lon: { type: Number, default: 0 }
}, { _id: false });

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['startup', 'private', 'public', 'ngo', 'enterprise'], 
    required: true 
  },
  industry: { type: String, default: '' },
  founded_year: { type: Number, default: null },
  website: { type: String, default: '' },
  email: { type: String, default: '' },
  phone: { type: String, default: '' },
  address: { type: addressSchema, default: {} },
  location: { type: locationSchema, default: {} },
  employees_count: { type: Number, default: 0 },
  revenue: { type: String, default: '' },
  ceo: { type: String, default: '' },
  departments: { type: [departmentSchema], default: [] },
  description: { type: String, default: '' },
  logo: { type: String, default: '' }
}, { timestamps: true });

const Company = mongoose.model('Company', companySchema);

module.exports = Company;
