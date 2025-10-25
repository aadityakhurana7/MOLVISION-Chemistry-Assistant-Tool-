import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import EqBalancer from './EqBalancer';
import Summarizer from './Summarizer';
import MolecularVis from './MolecularVis';
import About from './About';
import ContactPage from './ContactPage';

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/eq-balancer" element={<EqBalancer />} />
                <Route path="/text-summarizer" element={<Summarizer />} />
                <Route path="/molecular-visualizer" element={<MolecularVis />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<ContactPage />} />
            </Routes>
        </Router>
    );
};

export default App;
