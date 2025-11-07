import mongoose from 'mongoose';

const apartmentSchema = new mongoose.Schema(
  {
    apartmentNumber: { type: String, required: true, unique: true, trim: true },
    floor: { type: Number, required: true },
    block: { type: String, trim: true },
    area: { type: Number, required: true }, // in sqft
    bedrooms: { type: Number, required: true, default: 2 },
    resident: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    status: { type: String, enum: ['occupied', 'vacant'], default: 'vacant' }
  },
  { timestamps: true }
);

export default mongoose.model('Apartment', apartmentSchema);

