import './App.css'
import IndexPage from './pages/IndexPage'
import LoginFormPage from './pages/LoginFormPage'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RegisterFormPage from './pages/RegisterFormPage'
import DashboardPage from './pages/DashboardPage'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import SettingsPage from './pages/SettingsPage'
import UpdateDataPage from './pages/UpdateDataPage'
import ChangePasswordPage from './pages/ChangePasswordPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import FirstTimeDashboardPage from './pages/DashboardCookiesPage'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<IndexPage />} />
          <Route path="sign-up" element={<RegisterFormPage />} />
          <Route path="/sign-in" element={<LoginFormPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/update" element={<UpdateDataPage />}/>
            <Route path="/change-password" element={<ChangePasswordPage />}/>
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />}/>
            <Route path="/first-time" element={<FirstTimeDashboardPage />}/>
          </Route>

          <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App