import { Routes, Route } from 'react-router-dom';
import Home from './components/home';
import Jobs from './components/jobs';
import Login from './components/login';
import NotFound from './components/notFound';
import ProtectedRoute from './components/protectedRoute';
import JobsItemDetails from './components/jobsItemDetails';

import './App.css'

function App() {

  return (
    <Routes>

      <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>}></Route>
      <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/jobs/:id" element={<JobsItemDetails />}></Route>
      <Route path="/*" element={<NotFound />}></Route>
    </Routes>
  )
}

export default App
