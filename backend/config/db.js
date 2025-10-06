const mongoose = require('mongoose');
const dotenv = require('dotenv');
const faker = require('faker'); 
const Company = require('../models/companyModel');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/companyscope';

// Company type and industry options
const companyTypes = ['startup', 'private', 'public', 'ngo', 'enterprise'];
const industries = ['Technology', 'Finance', 'Healthcare', 'Education', 'Agriculture', 'Media', 'Retail'];

// Fixed list of 8 company logos
const logoUrls = [
 'https://thumbs.dreamstime.com/b/contemporary-industrial-building-stands-fading-light-evening-highlighting-its-modern-design-modern-industrial-377360574.jpg',
 'https://images.pexels.com/photos/269077/pexels-photo-269077.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
 'https://archello.s3.eu-central-1.amazonaws.com/images/2020/01/20/Ellement-Pilana-Karbid-BoysPlayNice-01.1579517042.1075.jpg',
 'https://media.istockphoto.com/id/1958541858/photo/office-building-dusk.jpg?s=612x612&w=0&k=20&c=foJIkTuT63ak-Fg76ts-gc3gyz_3PwqrIZf_T2GHiTE=',
 'https://deq0lwah6h8rm.cloudfront.net/s3/images/kirksey-kentico-13-clean/hg/files/kirkseyarchitecture/bc/bcdb0bd2-18da-486f-88d1-c9d4a57b331a.jpg?crop=267.5,0,-267.5,-0&maxwidth=400',
 'https://i.pinimg.com/474x/5b/b2/c0/5bb2c01bab67fc81cc6345a7dc2e1edf.jpg',
 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT199kCRCmWwKN1uGpZrc7s7nMxGY1kfzYhVQ&s',
 'https://cdn.prod.website-files.com/66a08e07fa6352714fc1d6da/6738a643bc3d5351e6afdefc_66f561ae967a176001607ba4_66a0ae0c47e05300062d7a41_dfl_epitome.jpeg'
];

// Generate a single dummy company
const generateCompany = () => {
  return {
    name: faker.company.companyName(),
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
    logo: logoUrls[Math.floor(Math.random() * logoUrls.length)] // pick random logo from the fixed list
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

    // Delete existing companies
    await Company.deleteMany({});
    console.log('Existing companies deleted');

    // Generate 100 dummy companies
    const companies = [];
    for (let i = 0; i < 100; i++) {
      companies.push(generateCompany());
    }

    await Company.insertMany(companies);
    console.log('100 dummy companies added successfully!');
  
  } catch (err) {
    console.error('Error seeding companies:', err);
  }
};

module.exports = seedCompanies;
