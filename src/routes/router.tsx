import { Route, Routes } from 'react-router';
import HomePage from '../pages/Home';
import ButtonPage from '../pages/ButtonPage';
import CardPage from '@/pages/CardPage';
import ToastPage from '@/pages/ToastPage';
import TablePage from '@/pages/TablePage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/button" element={<ButtonPage />} />
      <Route path="/card" element={<CardPage />} />
      <Route path="/toast" element={<ToastPage />} />
      <Route path="/table" element={<TablePage />} />
    </Routes>
  );
}

export default AppRoutes;
