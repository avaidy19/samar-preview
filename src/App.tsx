import { Navigate, Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout';
import { HomePage } from './pages/HomePage';
import { MicroscopyPage } from './pages/MicroscopyPage';
import { CoatingPage } from './pages/CoatingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ResourcesPage } from './pages/ResourcesPage';

export function App() {
  return <Routes><Route element={<SiteLayout />}>
    <Route index element={<HomePage />} />
    <Route path="home" element={<Navigate to="/" replace />} />
    <Route path="microscopy" element={<MicroscopyPage />} />
    <Route path="thin-film-coating" element={<CoatingPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="resources" element={<ResourcesPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes>;
}
