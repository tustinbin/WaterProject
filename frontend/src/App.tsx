import './App.css'
import DonatePage from './pages/DonatePage';
import ProjectsPage from './pages/ProjectsPage';
import CartPage from './pages/CartPage';
import AdminProjectsPage from './pages/AdminProjectsPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

function App() {


  return (
    <>
      <CartProvider>
        <Router>
        <Routes>
          <Route path='/' element={<ProjectsPage/>}/>
          <Route path='/projects' element={<ProjectsPage/>}/>
          <Route path='/donate/:projectName/:projectId' element={<DonatePage/>}/>
          <Route path='/cart' element={<CartPage/>}/>
          <Route path='/adminProjects' element={<AdminProjectsPage />}/>
        </Routes>
      </Router>
      </CartProvider>

    </>
  )
}

export default App;
