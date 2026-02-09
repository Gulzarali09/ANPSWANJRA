import { motion } from 'framer-motion';
import { PublicPage } from '../../types';

export function PageTemplate({ title, description }: PublicPage) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto glass p-8"
    >
      <h1 className="text-4xl font-bold mb-4 text-accent">{title}</h1>
      <p className="text-emerald-100">{description}</p>
    </motion.section>
  );
}
