import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import OrgSetupPage from './pages/OrgSetupPage'
import DashboardPage from './pages/DashboardPage'
import ProjectsPage from './pages/ProjectsPage'
import FieldDataEntryPage from './pages/FieldDataEntryPage'
import ReportGeneratorPage from './pages/ReportGeneratorPage'
import ReportArchivePage from './pages/ReportArchivePage'
import PricingPage from './pages/PricingPage'
import SettingsPage from './pages/SettingsPage'

export default function App() {
  return (
    <Routes>
      {/* Auth routes — no sidebar */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/org-setup" element={<OrgSetupPage />} />

      {/* App routes — with sidebar layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/field-data" element={<FieldDataEntryPage />} />
        <Route path="/reports" element={<ReportGeneratorPage />} />
        <Route path="/reports/archive" element={<ReportArchivePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  )
}
