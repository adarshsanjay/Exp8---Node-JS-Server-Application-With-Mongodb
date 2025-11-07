import express from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import Apartment from '../models/Apartment.js';
import User from '../models/User.js';

const router = express.Router();

// All apartment routes require authentication
router.use(requireAuth);

// Get all apartments (admin only) or resident's apartment
router.get('/', async (req, res, next) => {
  try {
    if (req.user.role === 'admin') {
      const apartments = await Apartment.find().populate('resident', 'name email phone');
      res.json(apartments);
    } else {
      const apartment = await Apartment.findOne({ resident: req.user._id }).populate('resident', 'name email phone');
      if (!apartment) {
        return res.json([]);
      }
      res.json([apartment]);
    }
  } catch (err) {
    next(err);
  }
});

// Get single apartment by ID
router.get('/:id', async (req, res, next) => {
  try {
    const apartment = await Apartment.findById(req.params.id).populate('resident', 'name email phone');
    if (!apartment) {
      res.status(404);
      throw new Error('Apartment not found');
    }
    // Residents can only view their own apartment
    if (req.user.role === 'resident' && apartment.resident?.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Access denied');
    }
    res.json(apartment);
  } catch (err) {
    next(err);
  }
});

// Create apartment (admin only)
router.post('/', requireRole('admin'), async (req, res, next) => {
  try {
    const { apartmentNumber, floor, block, area, bedrooms, resident, status } = req.body;
    if (!apartmentNumber || !floor || !area) {
      res.status(400);
      throw new Error('apartmentNumber, floor, and area are required');
    }
    const apartment = await Apartment.create({
      apartmentNumber,
      floor,
      block,
      area,
      bedrooms: bedrooms || 2,
      resident: resident || null,
      status: status || 'vacant'
    });
    res.status(201).json(apartment);
  } catch (err) {
    next(err);
  }
});

// Update apartment (admin only)
router.put('/:id', requireRole('admin'), async (req, res, next) => {
  try {
    const { apartmentNumber, floor, block, area, bedrooms, resident, status } = req.body;
    const apartment = await Apartment.findByIdAndUpdate(
      req.params.id,
      { apartmentNumber, floor, block, area, bedrooms, resident, status },
      { new: true, runValidators: true }
    ).populate('resident', 'name email phone');
    if (!apartment) {
      res.status(404);
      throw new Error('Apartment not found');
    }
    res.json(apartment);
  } catch (err) {
    next(err);
  }
});

// Delete apartment (admin only)
router.delete('/:id', requireRole('admin'), async (req, res, next) => {
  try {
    const apartment = await Apartment.findByIdAndDelete(req.params.id);
    if (!apartment) {
      res.status(404);
      throw new Error('Apartment not found');
    }
    res.json({ message: 'Apartment deleted successfully' });
  } catch (err) {
    next(err);
  }
});

// Assign resident to apartment (admin only)
router.post('/:id/assign-resident', requireRole('admin'), async (req, res, next) => {
  try {
    const { residentId } = req.body;
    if (!residentId) {
      res.status(400);
      throw new Error('residentId is required');
    }
    const resident = await User.findById(residentId);
    if (!resident || resident.role !== 'resident') {
      res.status(404);
      throw new Error('Resident not found');
    }
    const apartment = await Apartment.findByIdAndUpdate(
      req.params.id,
      { resident: residentId, status: 'occupied' },
      { new: true }
    ).populate('resident', 'name email phone');
    if (!apartment) {
      res.status(404);
      throw new Error('Apartment not found');
    }
    res.json(apartment);
  } catch (err) {
    next(err);
  }
});

export default router;

