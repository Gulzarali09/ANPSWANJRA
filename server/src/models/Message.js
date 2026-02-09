import mongoose from 'mongoose';
export default mongoose.model('Message', new mongoose.Schema({ fromUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, toUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, content: String }, { timestamps: true }));
