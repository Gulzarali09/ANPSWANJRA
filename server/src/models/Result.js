import mongoose from 'mongoose';
export default mongoose.model('Result', new mongoose.Schema({ studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' }, examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' }, marks: Number, grade: String }, { timestamps: true }));
