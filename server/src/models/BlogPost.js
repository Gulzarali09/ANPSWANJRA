import mongoose from 'mongoose';
export default mongoose.model('BlogPost', new mongoose.Schema({ title: String, slug: { type: String, unique: true }, content: String, authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } }, { timestamps: true }));
