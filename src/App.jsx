import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import BouquetBuilder from './pages/BouquetBuilder';

function App() {
  return (
    <div className="min-h-screen bg-white text-black font-mono selection:bg-black selection:text-cream">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bouquet" element={<BouquetBuilder />} />
      </Routes>
    </div>
  );
}

export default App;
