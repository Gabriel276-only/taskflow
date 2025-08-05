// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Register from './pages/homeRegister';
import RoutineList from './pages/routineList';
import RoutineDetail from './pages/routineDetails';
import RoutineForm from './pages/routineForm';
import TaskForm from './pages/taskForm';
import RoutineTaskList from './pages/routineTaskList';

export default function App() {
  return (
    <Routes>
      <Route path="/auth/login" element={<Home />} />
      <Route path="/auth/register" element={<Register />} />
      <Route path="/routines" element={<RoutineList />} /> 
      <Route path="/routines/:routineId/tasks/new" element={<TaskForm />} />
      <Route path="/routines/:routineId/tasks/:taskId/edit" element={<TaskForm />} />
      <Route path="/routines/:routineId/tasks" element={<RoutineTaskList />} />
      <Route path="/routines/:id/routine" element={<RoutineForm />} />
      <Route path="/routines/:id" element={<RoutineDetail />} />
    </Routes>
  );
}