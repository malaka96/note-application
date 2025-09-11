import React from 'react'
import { Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import NoteDetailsPage from './pages/NoteDetailsPage';
import toast from 'react-hot-toast';

const App = () => {
  return (
    <div>
      <button class="btn btn-error" onClick={()=> toast.error("Fucking error")}>Error</button>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/create' element={<CreatePage/>} />
        <Route path='/:id' element={<NoteDetailsPage/>} />
      </Routes>
    </div>
  )
}

export default App;
