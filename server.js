const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple route to test
app.get('/', (req, res) => {
  res.send('Welcome to my Portfolio application!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


const MONGO_URI = 'mongodb+srv://gpinedao:Assignment2@comp229-402.d1klooi.mongodb.net/Portfolio?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));


const contactRoutes = require('./backend/routes/contact.routes');
const projectRoutes = require('./backend/routes/project.routes');
const educationRoutes = require('./backend/routes/education.routes');
const userRoutes = require('./backend/routes/user.routes');
const authRoutes = require('./backend/routes/auth.routes');


app.use('/api/contacts', contactRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/educations', educationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
