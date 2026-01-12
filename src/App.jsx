import { useState, useEffect } from 'react';
import Container from './Components/Container.jsx';
import WorkoutForm from './Components/WorkoutForm.jsx';
import WorkoutCard from './Components/WorkoutCard.jsx';
import StatsChart from './Components/StatsChart.jsx';

export default function App() {
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem('fitness-data');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('fitness-data', JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (newWorkout) => setWorkouts([newWorkout, ...workouts]);
  const deleteWorkout = (id) => setWorkouts(workouts.filter(w => w.id !== id));

  return (
    <Container>
         <header className="text-center">
        <h1 className="text-2xl font-black text-slate-900">GAINS TRACKER</h1>
        <p className="text-slate-500">Log your progress, see your results.</p>
      </header>

      <StatsChart workouts={workouts} />
      <WorkoutForm onAdd={addWorkout} />
      
      <div className="space-y-3">
        {workouts.length > 0 ? (
          workouts.map(workout => (
            <WorkoutCard key={workout.id} workout={workout} onDelete={deleteWorkout} />
          ))
        ) : (
          <p className="text-center text-slate-400 py-10">No workouts logged yet. Get moving!</p>
        )}
      </div>
    </Container>
  );
}