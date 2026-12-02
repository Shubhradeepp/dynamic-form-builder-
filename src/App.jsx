import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/layout/NavBar';
import FormBuilderPage from './pages/FormBuilderPage';
import FormsListPage from './pages/FormsListPage';
import FormFillPage from './pages/FormFillPage';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <NavBar />
        <main className="app__content">
          <Routes>
            <Route path="/" element={<FormsListPage />} />
            <Route path="/builder" element={<FormBuilderPage />} />
            <Route path="/forms/:formId/fill" element={<FormFillPage />} />
            <Route path="/forms/:formId/fill/:submissionId" element={<FormFillPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}