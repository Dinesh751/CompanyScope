const mongoose = require('mongoose');
const dotenv = require('dotenv');
const faker = require('faker'); 
const Company = require('../models/companyModel');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/companyscope';

const companyTypes = ['startup', 'private', 'public', 'ngo', 'enterprise'];
const industries = ['Technology', 'Finance', 'Healthcare', 'Education', 'Agriculture', 'Media', 'Retail'];

// Generate a single dummy company
const generateCompany = (index) => {
  const name = faker.company.companyName();
  const logoUrl = `https://picsum.photos/seed/building${index}/600/600`;

  return {
    name,
    type: companyTypes[Math.floor(Math.random() * companyTypes.length)],
    industry: industries[Math.floor(Math.random() * industries.length)],
    founded_year: faker.datatype.number({ min: 1990, max: 2025 }),
    website: faker.internet.url(),
    email: faker.internet.email(),
    phone: faker.phone.phoneNumber(),
    address: {
      street: faker.address.streetAddress(),
      city: faker.address.city(),
      state: faker.address.state(),
      country: faker.address.country(),
      postal_code: faker.address.zipCode()
    },
    location: {
      lat: parseFloat(faker.address.latitude()),
      lon: parseFloat(faker.address.longitude())
    },
    employees_count: faker.datatype.number({ min: 10, max: 2000 }),
    revenue: `${faker.datatype.number({ min: 1, max: 500 })}M USD`,
    ceo: faker.name.findName(),
    departments: [
      { id: 'd1', name: 'Engineering' },
      { id: 'd2', name: 'Marketing' },
      { id: 'd3', name: 'Sales' }
    ],
    description: faker.lorem.sentence(),
    logo: logoUrl
  };
};

// Function to connect to DB and seed companies
const seedCompanies = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB connected for seeding');

    await Company.deleteMany({}); // delete existing companies
    console.log('Existing companies deleted');

    const companies = [];
    for (let i = 0; i < 100; i++) {
      companies.push(generateCompany(i));
    }

    await Company.insertMany(companies);
    console.log('100 dummy companies added successfully!');
  } catch (err) {
    console.error('Error seeding companies:', err);
  }
};

module.exports = seedCompanies;
