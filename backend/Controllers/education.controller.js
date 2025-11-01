const Education = require('../models/education.model');

// Get all education records
exports.getAllEducations = async (req, res) => {
  try {
    const educations = await Education.find();
    res.json(educations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get education by ID
exports.getEducationById = async (req, res) => {
  try {
    const education = await Education.findById(req.params.id);
    if (!education) return res.status(404).json({ message: 'Education record not found' });
    res.json(education);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create new education record
exports.createEducation = async (req, res) => {
  const education = new Education(req.body);
  try {
    const newEducation = await education.save();
    res.status(201).json(newEducation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update education record by ID
exports.updateEducation = async (req, res) => {
  try {
    const updatedEducation = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedEducation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete education record by ID
exports.deleteEducation = async (req, res) => {
  try {
    await Education.findByIdAndDelete(req.params.id);
    res.json({ message: 'Education record deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// Delete all education records
exports.deleteAllEducations = async (req, res) => {
  try {
    await Education.deleteMany({});
    res.json({ message: 'All education records deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};