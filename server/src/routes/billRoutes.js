import express from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import Bill from '../models/Bill.js';
import Apartment from '../models/Apartment.js';
import Payment from '../models/Payment.js';

const router = express.Router();

router.use(requireAuth);

// Get all bills (admin) or resident's bills
router.get('/', async (req, res, next) => {
  try {
    let bills;
    if (req.user.role === 'admin') {
      bills = await Bill.find()
        .populate('apartment', 'apartmentNumber floor block')
        .populate('resident', 'name email phone')
        .sort({ createdAt: -1 });
    } else {
      // Get resident's apartment first
      const apartment = await Apartment.findOne({ resident: req.user._id });
      if (!apartment) {
        return res.json([]);
      }
      bills = await Bill.find({ resident: req.user._id })
        .populate('apartment', 'apartmentNumber floor block')
        .populate('resident', 'name email phone')
        .sort({ createdAt: -1 });
    }
    res.json(bills);
  } catch (err) {
    next(err);
  }
});

// Get single bill by ID
router.get('/:id', async (req, res, next) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate('apartment', 'apartmentNumber floor block')
      .populate('resident', 'name email phone');
    if (!bill) {
      res.status(404);
      throw new Error('Bill not found');
    }
    // Residents can only view their own bills
    if (req.user.role === 'resident' && bill.resident?.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Access denied');
    }
    res.json(bill);
  } catch (err) {
    next(err);
  }
});

// Create bill (admin only)
router.post('/', requireRole('admin'), async (req, res, next) => {
  try {
    const {
      apartment,
      month,
      year,
      maintenanceAmount,
      waterCharges,
      electricityCharges,
      parkingCharges,
      otherCharges,
      dueDate,
      description
    } = req.body;

    if (!apartment || !month || !year || !dueDate) {
      res.status(400);
      throw new Error('apartment, month, year, and dueDate are required');
    }

    const apartmentDoc = await Apartment.findById(apartment);
    if (!apartmentDoc) {
      res.status(404);
      throw new Error('Apartment not found');
    }

    if (!apartmentDoc.resident) {
      res.status(400);
      throw new Error('Apartment has no assigned resident');
    }

    // Check if bill already exists for this apartment and month
    const existingBill = await Bill.findOne({ apartment, month, year });
    if (existingBill) {
      res.status(400);
      throw new Error('Bill already exists for this apartment and month');
    }

    const bill = await Bill.create({
      apartment,
      resident: apartmentDoc.resident,
      month,
      year,
      maintenanceAmount: maintenanceAmount || 0,
      waterCharges: waterCharges || 0,
      electricityCharges: electricityCharges || 0,
      parkingCharges: parkingCharges || 0,
      otherCharges: otherCharges || 0,
      dueDate: new Date(dueDate),
      description
    });

    const populatedBill = await Bill.findById(bill._id)
      .populate('apartment', 'apartmentNumber floor block')
      .populate('resident', 'name email phone');

    res.status(201).json(populatedBill);
  } catch (err) {
    next(err);
  }
});

// Update bill (admin only)
router.put('/:id', requireRole('admin'), async (req, res, next) => {
  try {
    const {
      month,
      year,
      maintenanceAmount,
      waterCharges,
      electricityCharges,
      parkingCharges,
      otherCharges,
      dueDate,
      status,
      description
    } = req.body;

    const updateData = {};
    if (month !== undefined) updateData.month = month;
    if (year !== undefined) updateData.year = year;
    if (maintenanceAmount !== undefined) updateData.maintenanceAmount = maintenanceAmount;
    if (waterCharges !== undefined) updateData.waterCharges = waterCharges;
    if (electricityCharges !== undefined) updateData.electricityCharges = electricityCharges;
    if (parkingCharges !== undefined) updateData.parkingCharges = parkingCharges;
    if (otherCharges !== undefined) updateData.otherCharges = otherCharges;
    if (dueDate !== undefined) updateData.dueDate = new Date(dueDate);
    if (status !== undefined) updateData.status = status;
    if (description !== undefined) updateData.description = description;

    const bill = await Bill.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true })
      .populate('apartment', 'apartmentNumber floor block')
      .populate('resident', 'name email phone');

    if (!bill) {
      res.status(404);
      throw new Error('Bill not found');
    }

    res.json(bill);
  } catch (err) {
    next(err);
  }
});

// Delete bill (admin only)
router.delete('/:id', requireRole('admin'), async (req, res, next) => {
  try {
    // Check if bill has payments
    const payments = await Payment.find({ bill: req.params.id });
    if (payments.length > 0) {
      res.status(400);
      throw new Error('Cannot delete bill with existing payments');
    }

    const bill = await Bill.findByIdAndDelete(req.params.id);
    if (!bill) {
      res.status(404);
      throw new Error('Bill not found');
    }
    res.json({ message: 'Bill deleted successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;

