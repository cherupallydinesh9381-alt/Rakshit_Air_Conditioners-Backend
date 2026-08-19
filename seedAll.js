const mongoose = require('mongoose');
const Product = require('./models/products');
const Project = require('./models/projects');
const Category = require('./models/Category');
const Branch = require('./models/Branch');
const Client = require('./models/Client');
const Achievement = require('./models/achievements');
const Testimonial = require('./models/Testimonial');

const seedData = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/rakshit-air-conditioners');
    console.log('Connected to DB');

    // Create Categories
    await Category.deleteMany({});
    const cats = await Category.create([
      { name: 'Room AC', description: 'Room Air Conditioners', status: 'active' },
      { name: 'Commercial AC', description: 'Commercial Air Conditioners', status: 'active' },
      { name: 'VRV System', description: 'VRV Systems', status: 'active' }
    ]);
    console.log(`Seeded ${cats.length} categories`);

    // Create Products
    await Product.deleteMany({});
    const productsData = [
      {
        name: 'Daikin FTL 3-Star Fixed Speed',
        category: 'Room AC',
        shortDescription: 'Reliable cooling for consistent environments.',
        price: 32500,
        priority: 1
      },
      {
        name: 'Daikin VRV X System',
        category: 'Commercial AC',
        shortDescription: 'State-of-the-art Variable Refrigerant Volume technology.',
        price: 250000,
        priority: 2
      },
      {
        name: 'Daikin FTKL 3-Star Inverter',
        category: 'Room AC',
        shortDescription: 'The Smart choice for energy efficiency.',
        price: 36800,
        priority: 3
      }
    ];
    const createdProducts = await Product.create(productsData);
    console.log(`Seeded ${createdProducts.length} products`);

    // Create Projects
    await Project.deleteMany({});
    const projectsData = [
      {
        title: 'Wipro Corporate Office',
        category: cats[1]._id,
        location: 'Hyderabad',
        status: 'Completed',
        hvacSystemType: 'VRV System',
        totalCapacity: '500 TR',
        description: 'Complete HVAC solution for a large corporate space.',
        priority: 1
      },
      {
        title: 'Apollo Hospitals',
        category: cats[2]._id,
        location: 'Bangalore',
        status: 'In Progress',
        hvacSystemType: 'Chiller Plant',
        totalCapacity: '1200 TR',
        description: 'Critical cooling setup for healthcare facilities.',
        priority: 2
      },
      {
        title: 'GVK One Mall',
        category: cats[1]._id,
        location: 'Hyderabad',
        status: 'Planning',
        hvacSystemType: 'Centralized AC',
        totalCapacity: '800 TR',
        description: 'Large scale commercial cooling.',
        priority: 3
      }
    ];
    const createdProjects = await Project.create(projectsData);
    console.log(`Seeded ${createdProjects.length} projects`);

    // Create Branches
    await Branch.deleteMany({});
    const branchesData = [
      { name: 'Hyderabad Head Office', badge: 'HQ', address: 'Jubilee Hills, Hyderabad', mapEmbed: 'https://maps.google.com', navUrl: 'https://maps.google.com', priority: 1 },
      { name: 'Bangalore Branch', badge: 'Regional', address: 'Indiranagar, Bangalore', mapEmbed: 'https://maps.google.com', navUrl: 'https://maps.google.com', priority: 2 }
    ];
    const createdBranches = await Branch.create(branchesData);
    console.log(`Seeded ${createdBranches.length} branches`);

    // Create Clients
    await Client.deleteMany({});
    const clientsData = [
      { name: 'Infosys', location: 'Multiple', image: '/placeholder.jpg', priority: 1, category: cats[1]._id },
      { name: 'TCS', location: 'Hyderabad', image: '/placeholder.jpg', priority: 2, category: cats[1]._id }
    ];
    const createdClients = await Client.create(clientsData);
    console.log(`Seeded ${createdClients.length} clients`);

    // Create Achievements
    await Achievement.deleteMany({});
    const achievementsData = [
      { title: 'Best HVAC Contractor', year: '2023', description: 'Awarded by Indian HVAC Association', priority: 1 },
      { title: '10,000+ Installations', year: '2022', description: 'Milestone reached for commercial projects', priority: 2 }
    ];
    const createdAchievements = await Achievement.create(achievementsData);
    console.log(`Seeded ${createdAchievements.length} achievements`);

    // Create Testimonials
    await Testimonial.deleteMany({});
    const testimonialsData = [
      { image: '/placeholder.jpg', priority: 1 },
      { image: '/placeholder.jpg', priority: 2 }
    ];
    const createdTestimonials = await Testimonial.create(testimonialsData);
    console.log(`Seeded ${createdTestimonials.length} testimonials`);

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
