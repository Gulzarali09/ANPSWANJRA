import mongoose from 'mongoose';
export default mongoose.model('Homework', new mongoose.Schema({ className: String, title: String, description: String, dueDate: Date, teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' } }, { timestamps: true }));
