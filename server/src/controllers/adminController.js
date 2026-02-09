export const dashboardStats = async (_req, res) => {
  res.json({ students: 280, teachers: 24, attendanceRate: 94, feeCollectionRate: 88 });
};
