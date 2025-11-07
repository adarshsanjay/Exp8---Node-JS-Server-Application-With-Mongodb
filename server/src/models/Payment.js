import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    bill: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill', required: true },
    apartment: { type: mongoose.Schema.Types.ObjectId, ref: 'Apartment', required: true },
    resident: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    paymentNumber: { type: String, unique: true },
    amount: { type: Number, required: true },
    paymentDate: { type: Date, required: true, default: Date.now },
    paymentMethod: { type: String, enum: ['cash', 'bank_transfer', 'cheque', 'online', 'upi'], required: true },
    transactionId: { type: String, trim: true },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
    notes: { type: String, trim: true }
  },
  { timestamps: true }
);

// Auto-generate payment number
paymentSchema.pre('save', async function (next) {
  if (!this.paymentNumber) {
    const count = await mongoose.model('Payment').countDocuments();
    this.paymentNumber = `PAY-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

export default mongoose.model('Payment', paymentSchema);

