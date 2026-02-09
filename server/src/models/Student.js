import mongoose from 'mongoose';
export default mongoose.model('Student', new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, className: String, guardianName: String }, { timestamps: true }));
