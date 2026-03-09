import { createHashRouter, RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { SettingsProvider } from './context/SettingsContext';
import Home from './pages/Home';
import NewGame from './pages/NewGame';
import ScoreBoard from './pages/ScoreBoard';
import EndGame from './pages/EndGame';
import History from './pages/History';
import Settings from './pages/Settings';
import ChooseAvatar from './pages/ChooseAvatar';

const router = createHashRouter([
  { path: '/', element: <Home /> },
  { path: '/NewGame', element: <NewGame /> },
  { path: '/ScoreBoard', element: <ScoreBoard /> },
  { path: '/EndGame', element: <EndGame /> },
  { path: '/History', element: <History /> },
  { path: '/Settings', element: <Settings /> },
  { path: '/ChooseAvatar', element: <ChooseAvatar /> },
]);

export default function App() {
  return (
    <SettingsProvider>
      <RouterProvider router={router} />
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 2500,
          style: {
            background: '#312651',
            color: '#ecf0f1',
            fontFamily: 'Font-Regular, sans-serif',
            fontSize: '14px',
          },
        }}
      />
    </SettingsProvider>
  );
}
