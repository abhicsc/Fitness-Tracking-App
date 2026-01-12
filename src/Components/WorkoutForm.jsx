import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

export default function WorkoutForm({ onAdd }) {
  const [exercise, setExercise] = useState('');
  const [weight, setWeight] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!exercise || !weight) return;

    onAdd({
      id: crypto.randomUUID(), // Generates a unique ID
      name: exercise,
      weight: parseFloat(weight),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    });

    setExercise('');
    setWeight('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Exercise (e.g. Bench Press)"
          className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
          value={exercise}
          onChange={(e) => setExercise(e.target.value)}
        />
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Weight (kg)"
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-colors">
            <PlusCircle size={24} />
          </button>
        </div>
      </div>
    </form>
  );
}