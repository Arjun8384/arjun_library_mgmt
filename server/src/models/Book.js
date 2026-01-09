import mongoose from "mongoose";

const bookSchema = mongoose.Schema({
  serialNo: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, required: true },  // Science, Economics, Fiction, etc.
  status: { 
    type: String, 
    enum: ['available', 'issued'], 
    default: 'available' 
  },
  cost: { type: Number, required: true },
  procurementDate: { type: Date, required: true },
  type: { type: String, enum: ['book', 'movie'], default: 'book' }  // from Excel
}, { timestamps: true });

export default mongoose.model('Book', bookSchema);
