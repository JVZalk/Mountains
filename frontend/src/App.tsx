import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryProvider } from './providers/QueryProvider';
import { MountainsPage } from './pages/MountainsPage';
import { MountainDetailPage } from './pages/MountainDetailPage';
import './App.css';

function App() {
  return (
    <QueryProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MountainsPage />} />
          <Route path="/mountains" element={<MountainsPage />} />
          <Route path="/mountains/:id" element={<MountainDetailPage />} />
        </Routes>
      </Router>
    </QueryProvider>
  );
}

export default App;
