import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Templates from './pages/Templates';
import AppBuilder from './pages/AppBuilder';
import ThemeTool from './pages/ThemeTool';
import Home from './pages/Home';
import AnimatedLogo from './components/AnimatedLogo';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [theme, setTheme] = useState('light');

  return (
    <div className={`app ${theme}`}>
      <Router>
        <AnimatedLogo />
        <ThemeToggle theme={theme} setTheme={setTheme} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/builder" element={<AppBuilder />} />
          <Route path="/theme" element={<ThemeTool />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
