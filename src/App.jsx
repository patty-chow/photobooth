import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Booth from './pages/Booth';
import About from './pages/About';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/booth" element={<Booth />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
