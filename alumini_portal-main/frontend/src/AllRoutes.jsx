import { Routes, Route } from 'react-router-dom';
import { Login, Signup } from './auth/index.js'
import Home from './Pages/Home/Home';
import AboutUs from './Pages/About_Us/About_Us';
import Policy from './Pages/Policy/Policy';
import Members from './Pages/Members/Members';
import UploadPage from './Pages/Upload/Upload.jsx';
import MemberDetails from './Pages/Dashboard/Dashboard';
import PageNotFound from './Pages/PageNotFound/PageNotFound';
export default function AllRoutes() {   
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/policy" element={<Policy />} />
      <Route path="/members" element={<Members />} />
      <Route path='/members/:id' element={<MemberDetails/>}/>
      <Route path="/upload" element={<UploadPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}
