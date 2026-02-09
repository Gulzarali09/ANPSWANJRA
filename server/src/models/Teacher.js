import mongoose from 'mongoose';
export default mongoose.model('Teacher', new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, subject: String, qualifications: [String] }, { timestamps: true }));
