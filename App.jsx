import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Component/pages/Login.jsx'; 
import Dashboard from './Component/pages/Dashboard.jsx';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/" element={<Dashboard />} /> */}
        <Route path="/Dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;