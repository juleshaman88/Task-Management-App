import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import HomePage from './components/HomePage';
import PageLayout from './components/PageLayout';
import ProfilePage from './components/ProfilePage';
import ProtectedPage from './components/ProtectedPage';
import RegistrationPage from './components/RegistrationPage';
import TaskCreation from './components/TaskCreation';
import TaskEditing from './components/TaskEditing';
import TaskList from './components/TaskList';
import Auth0ProviderWithNavigate from './authentication/Auth0Provider';
import CallbackPage from './authentication/CallbackPage';
import AuthenticationGuard from './authentication/AuthenticationGuard';
import { TaskProvider } from './context/TaskContext';

function App() {
  return (
    <BrowserRouter>
      <Auth0ProviderWithNavigate>
        <TaskProvider>
          <Routes>
            <Route element={<PageLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/register" element={<RegistrationPage />} />
              <Route path="/callback" element={<CallbackPage />} />

              <Route path="/profile" element={<AuthenticationGuard component={ProfilePage} />} />
              <Route path="/protected" element={<AuthenticationGuard component={ProtectedPage} />} />
              <Route path="/tasks" element={<AuthenticationGuard component={TaskList} />} />
              <Route path="/tasks/new" element={<AuthenticationGuard component={TaskCreation} />} />
              <Route path="/tasks/:id/edit" element={<AuthenticationGuard component={TaskEditing} />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </TaskProvider>
      </Auth0ProviderWithNavigate>
    </BrowserRouter>
  );
}

export default App;