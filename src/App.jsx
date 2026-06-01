import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Info from './pages/Info';
import About from './pages/About';
import Galleria from './pages/Galleria';
import Tariffario from './pages/Tariffario';
import Contatti from './pages/Contatti';

function App() {
  return (
    <Router>
      <Routes>
        {/* Layout fisso */}
        <Route path="/" element={<Layout />}>
          {/* Pagine dentro il Layout */}
          <Route index element={<Info />} />
          <Route path="about" element={<About />} />
          <Route path="galleria" element={<Galleria />} />
          <Route path="tariffario" element={<Tariffario />} />
          <Route path="contatti" element={<Contatti />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;