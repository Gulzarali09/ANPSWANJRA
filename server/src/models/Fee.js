import mongoose from 'mongoose';
export default mongoose.model('Fee', new mongoose.Schema({ studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' }, amount: Number, dueDate: Date, paid: Boolean }, { timestamps: true }));
