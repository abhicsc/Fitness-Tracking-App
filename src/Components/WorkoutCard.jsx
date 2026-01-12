import { Trash2 } from 'lucide-react';

export default function WorkoutCard({ workout, onDelete }) {
  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-100 shadow-sm animate-in fade-in slide-in-from-bottom-2">
      <div>
        <h4 className="font-bold text-slate-800">{workout.name}</h4>
        <p className="text-sm text-slate-500">{workout.date} • <span className="text-blue-600 font-medium">{workout.weight}kg</span></p>
      </div>
      <button 
        onClick={() => onDelete(workout.id)}
        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}