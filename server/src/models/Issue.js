import mongoose from "mongoose";

const issueSchema = mongoose.Schema({
  membershipId: { type: String, required: true },
  serialNo: { type: String, required: true },
  bookName: { type: String, required: true },
  author: { type: String, required: true },
  issueDate: { type: Date, required: true },
  returnDate: { type: Date },
  actualReturnDate: Date,
  fine: { type: Number, default: 0 },
  status: { type: String, enum: ['issued', 'returned'], default: 'issued' },
  remarks: String
}, { timestamps: true });

export default mongoose.model('Issue', issueSchema);
