import dotenv from 'dotenv';
import app from './app.js';
import { connectDb } from './config/db.js';

dotenv.config();
const port = process.env.PORT || 5000;

connectDb()
  .then(() => app.listen(port, () => console.log(`Server running on ${port}`)))
  .catch((err) => {
    console.error('DB connection failed', err);
    process.exit(1);
  });
