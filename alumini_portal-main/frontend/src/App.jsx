import { BrowserRouter, useLocation } from 'react-router-dom';
import Navbar from './components/ModernNavbar/Navbar';
import AllRoutes from './AllRoutes';

function AppContent() {
  const location = useLocation();
  const hideNavbarRoutes = ['/members/', '/login', '/signup'];

  const shouldHideNavbar = hideNavbarRoutes.some((route) =>
    location.pathname.startsWith(route)
  );

  return (
    <>
      {!shouldHideNavbar && <Navbar />}
      <AllRoutes />
    </>
  );
}
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
