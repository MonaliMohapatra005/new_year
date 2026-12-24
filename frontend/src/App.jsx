import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import CreateSurprisePage from './pages/CreateSurprisePage';
import SurpriseExperiencePage from './pages/SurpriseExperiencePage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/create" element={<CreateSurprisePage />} />
          <Route path="/surprise/:id" element={<SurpriseExperiencePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

