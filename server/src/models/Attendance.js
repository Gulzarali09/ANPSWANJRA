import mongoose from 'mongoose';
export default mongoose.model('Attendance', new mongoose.Schema({ studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' }, date: Date, status: { type: String, enum: ['present', 'absent', 'late'] } }, { timestamps: true }));
