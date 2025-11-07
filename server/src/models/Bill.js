import mongoose from 'mongoose';

const billSchema = new mongoose.Schema(
  {
    apartment: { type: mongoose.Schema.Types.ObjectId, ref: 'Apartment', required: true },
    resident: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    billNumber: { type: String, unique: true },
    month: { type: String, required: true }, // Format: "YYYY-MM"
    year: { type: Number, required: true },
    maintenanceAmount: { type: Number, required: true, default: 0 },
    waterCharges: { type: Number, default: 0 },
    electricityCharges: { type: Number, default: 0 },
    parkingCharges: { type: Number, default: 0 },
    otherCharges: { type: Number, default: 0 },
    totalAmount: { type: Number },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ['pending', 'paid', 'overdue'], default: 'pending' },
    description: { type: String, trim: true }
  },
  { timestamps: true }
);

// Auto-generate bill number and calculate total amount
billSchema.pre('save', async function (next) {
  // Calculate total amount first (before validation)
  this.totalAmount = (this.maintenanceAmount || 0) + (this.waterCharges || 0) + 
                     (this.electricityCharges || 0) + (this.parkingCharges || 0) + (this.otherCharges || 0);
  
  // Auto-generate bill number if not provided
  if (!this.billNumber) {
    const count = await mongoose.model('Bill').countDocuments();
    this.billNumber = `BILL-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

export default mongoose.model('Bill', billSchema);

