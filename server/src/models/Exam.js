import mongoose from 'mongoose';
export default mongoose.model('Exam', new mongoose.Schema({ className: String, subject: String, date: Date, maxMarks: Number }, { timestamps: true }));
