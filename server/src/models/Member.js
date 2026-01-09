import mongoose from "mongoose";

const memberSchema = mongoose.Schema({
  membershipId: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  contactNumber: { type: String, required: true },
  contactAddress: { type: String, required: true },
  aadharCardNo: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  pendingFine: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Member', memberSchema);
