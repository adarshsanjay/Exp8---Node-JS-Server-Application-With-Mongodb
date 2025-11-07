import express from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import Payment from '../models/Payment.js';
import Bill from '../models/Bill.js';
import Apartment from '../models/Apartment.js';

const router = express.Router();

router.use(requireAuth);

// Get all payments (admin) or resident's payments
router.get('/', async (req, res, next) => {
  try {
    let payments;
    if (req.user.role === 'admin') {
      payments = await Payment.find()
        .populate('bill', 'billNumber month year totalAmount')
        .populate('apartment', 'apartmentNumber floor block')
        .populate('resident', 'name email phone')
        .sort({ createdAt: -1 });
    } else {
      payments = await Payment.find({ resident: req.user._id })
        .populate('bill', 'billNumber month year totalAmount')
        .populate('apartment', 'apartmentNumber floor block')
        .populate('resident', 'name email phone')
        .sort({ createdAt: -1 });
    }
    res.json(payments);
  } catch (err) {
    next(err);
  }
});

// Get single payment by ID
router.get('/:id', async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('bill', 'billNumber month year totalAmount')
      .populate('apartment', 'apartmentNumber floor block')
      .populate('resident', 'name email phone');
    if (!payment) {
      res.status(404);
      throw new Error('Payment not found');
    }
    // Residents can only view their own payments
    if (req.user.role === 'resident' && payment.resident?.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Access denied');
    }
    res.json(payment);
  } catch (err) {
    next(err);
  }
});

// Create payment (both admin and resident can create)
router.post('/', async (req, res, next) => {
  try {
    const { billId, amount, paymentDate, paymentMethod, transactionId, notes } = req.body;

    if (!billId || !amount || !paymentMethod) {
      res.status(400);
      throw new Error('billId, amount, and paymentMethod are required');
    }

    const bill = await Bill.findById(billId).populate('apartment');
    if (!bill) {
      res.status(404);
      throw new Error('Bill not found');
    }

    // Residents can only pay their own bills
    if (req.user.role === 'resident' && bill.resident?.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Access denied');
    }

    // Check if payment amount exceeds bill amount
    const existingPayments = await Payment.find({ bill: billId, status: 'completed' });
    const totalPaid = existingPayments.reduce((sum, p) => sum + p.amount, 0);
    if (totalPaid + amount > bill.totalAmount) {
      res.status(400);
      throw new Error('Payment amount exceeds bill total');
    }

    const payment = await Payment.create({
      bill: billId,
      apartment: bill.apartment._id,
      resident: bill.resident,
      amount,
      paymentDate: paymentDate ? new Date(paymentDate) : new Date(),
      paymentMethod,
      transactionId,
      notes,
      status: 'completed'
    });

    // Update bill status if fully paid
    if (totalPaid + amount >= bill.totalAmount) {
      await Bill.findByIdAndUpdate(billId, { status: 'paid' });
    } else {
      // Check if overdue
      const now = new Date();
      if (new Date(bill.dueDate) < now) {
        await Bill.findByIdAndUpdate(billId, { status: 'overdue' });
      }
    }

    const populatedPayment = await Payment.findById(payment._id)
      .populate('bill', 'billNumber month year totalAmount')
      .populate('apartment', 'apartmentNumber floor block')
      .populate('resident', 'name email phone');

    res.status(201).json(populatedPayment);
  } catch (err) {
    next(err);
  }
});

// Update payment (admin only)
router.put('/:id', requireRole('admin'), async (req, res, next) => {
  try {
    const { amount, paymentDate, paymentMethod, transactionId, status, notes } = req.body;

    const updateData = {};
    if (amount !== undefined) updateData.amount = amount;
    if (paymentDate !== undefined) updateData.paymentDate = new Date(paymentDate);
    if (paymentMethod !== undefined) updateData.paymentMethod = paymentMethod;
    if (transactionId !== undefined) updateData.transactionId = transactionId;
    if (status !== undefined) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;

    const payment = await Payment.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true })
      .populate('bill', 'billNumber month year totalAmount')
      .populate('apartment', 'apartmentNumber floor block')
      .populate('resident', 'name email phone');

    if (!payment) {
      res.status(404);
      throw new Error('Payment not found');
    }

    res.json(payment);
  } catch (err) {
    next(err);
  }
});

// Delete payment (admin only)
router.delete('/:id', requireRole('admin'), async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) {
      res.status(404);
      throw new Error('Payment not found');
    }

    await Payment.findByIdAndDelete(req.params.id);

    // Update bill status after payment deletion
    const bill = await Bill.findById(payment.bill);
    if (bill) {
      const remainingPayments = await Payment.find({ bill: bill._id, status: 'completed' });
      const totalPaid = remainingPayments.reduce((sum, p) => sum + p.amount, 0);
      
      if (totalPaid >= bill.totalAmount) {
        await Bill.findByIdAndUpdate(bill._id, { status: 'paid' });
      } else {
        const now = new Date();
        if (new Date(bill.dueDate) < now) {
          await Bill.findByIdAndUpdate(bill._id, { status: 'overdue' });
        } else {
          await Bill.findByIdAndUpdate(bill._id, { status: 'pending' });
        }
      }
    }

    res.json({ message: 'Payment deleted successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;

