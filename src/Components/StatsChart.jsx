import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function StatsChart({ workouts }) {
  // We reverse the array to show progress from left to right
  const data = [...workouts].reverse();

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 h-48">
      <h3 className="text-sm font-semibold text-slate-500 mb-2 uppercase tracking-wider">Weight Trend</h3>
      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={data}>
          <Line type="monotone" dataKey="weight" stroke="#2563eb" strokeWidth={3} dot={{ fill: '#2563eb' }} />
          <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
          <XAxis dataKey="date" hide />
          <YAxis hide domain={['auto', 'auto']} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}