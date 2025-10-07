
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'

import CreateBookPage from './pages/CreateBookPage'
import EditBookPage from './pages/EditBookPage'
import SingleBookPage from './pages/SingleBookPage'
import HomePage from './pages/HomePage'

function App() {
  

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='create-book' element={<CreateBookPage/>}/>
      <Route path='/edit-book/:id' element={<EditBookPage/>}/>
      <Route path='/single-book/:id' element={<SingleBookPage/>}/>

      

    </Routes>
    </BrowserRouter>
  )
}

export default App
