import mongoose from 'mongoose';
export default mongoose.model('Notice', new mongoose.Schema({ title: String, content: String, audience: [String] }, { timestamps: true }));
