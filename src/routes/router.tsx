import { Route, Routes } from 'react-router';
import HomePage from '../pages/Home';
import ButtonPage from '../pages/ButtonPage';
import CardPage from '@/pages/CardPage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/button" element={<ButtonPage />} />
      <Route path="/card" element={<CardPage />} />
    </Routes>
  );
}

export default AppRoutes;
