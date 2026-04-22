import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from './components/Homepage.jsx';
import Gallery from './components/Gallery.jsx';
import PersonaDetail from './components/PersonaDetail.jsx';
import EditPersona from './components/EditPersona.jsx';
import Sidebar from './components/Sidebar.jsx';

const App = () => {
    return (
        <BrowserRouter>
            <div className="main">
                <Sidebar />
                <Routes>
                    <Route path="/" element={<Homepage />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/gallery/:id" element={<PersonaDetail />} />
                    <Route path="/gallery/:id/edit" element={<EditPersona />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
};

export default App;
