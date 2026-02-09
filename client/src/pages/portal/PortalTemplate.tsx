import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export function PortalTemplate({ title, widgets }: { title: string; widgets: string[] }) {
  return (
    <section className="max-w-6xl mx-auto space-y-6">
      <div className="glass p-6"><h1 className="text-3xl font-bold text-accent">{title}</h1></div>
      <div className="grid lg:grid-cols-2 gap-4">
        {widgets.map((widget) => (
          <div key={widget} className="glass p-5">
            <h2 className="font-semibold">{widget}</h2>
            <p className="text-sm mt-1 text-slate-200">AI-assisted and realtime synced module.</p>
          </div>
        ))}
      </div>
      <div className="glass p-6 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={[{ name: 'Mon', value: 87 }, { name: 'Tue', value: 92 }, { name: 'Wed', value: 95 }]}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#0b8f65" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
