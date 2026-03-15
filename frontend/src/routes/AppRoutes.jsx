import { Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

// Layouts
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';

// Pages
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Prediction from '../pages/Prediction';
import Analytics from '../pages/Analytics';
import IncidentsList from '../pages/IncidentsList';
import IncidentDetails from '../pages/IncidentDetails';
import ReportIncident from '../pages/ReportIncident';
import MapView from '../pages/MapView';

const AppRoutes = () => {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/report" element={<ReportIncident />} />
      </Route>

      {/* PROTECTED DASHBOARD ROUTES */}
      <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/incidents">
          <Route index element={<IncidentsList />} />
          <Route path=":id" element={<IncidentDetails />} />
        </Route>

        <Route path="/map" element={<MapView />} />
        <Route path="/prediction" element={<Prediction />} />

        {/* ADMIN ROUTE */}
        <Route
          path="/analytics"
          element={
            <ProtectedRoute roles={['ROLE_ADMIN']}>
              <Analytics />
            </ProtectedRoute>
          }
        />

      </Route>

    </Routes>
  );
};

export default AppRoutes;