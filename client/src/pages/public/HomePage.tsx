import { motion } from 'framer-motion';
import { Hero3D } from '../../components/Hero3D';

export function HomePage() {
  return (
    <section className="max-w-6xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-8">
        <h1 className="text-5xl font-bold text-accent">Modern Education + Islamic Values + Discipline + Technology</h1>
        <p className="mt-4 text-emerald-100">Nursery to 1st | Jamila Complex, Wanjra | Director: Dr. Ahtesham Ali</p>
      </motion.div>
      <Hero3D />
      <div className="grid md:grid-cols-3 gap-4">
        {['AI Student Support', 'Secure Parent Access', 'Smart Admin Analytics'].map((item) => (
          <article key={item} className="glass p-5">
            <h3 className="font-semibold text-xl">{item}</h3>
            <p className="text-sm text-slate-200 mt-2">Production-grade school intelligence with role-based visibility and predictive reporting.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
