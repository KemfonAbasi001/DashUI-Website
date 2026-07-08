// import { Routes, Route } from "react-router-dom";
// import RegisterPage from "./pages/register";
// import LoginPage from "./pages/login";
// import LandingPage from "./pages/index";
// import ForgotPasswordPage from "./pages/forgotPass";
// import DashboardPage from "./pages/dashboard";

// function App() {
//   return (
//     <>
//       <Routes>
//         <Route path="/" element={<LandingPage/>} />
//         <Route path="/register" element={<RegisterPage/>} />
//         <Route path="/login" element={<LoginPage/>} />
//         <Route path="/forgotPassword" element={<ForgotPasswordPage/>} />
//         <Route path="/dashboard" element={<DashboardPage/>} />
//       </Routes>
//     </>
//   );
// }

// export default App;






// import { Routes, Route } from "react-router-dom";
// import RegisterPage from "./pages/register";
// import LoginPage from "./pages/login";
// import LandingPage from "./pages/index";
// import ForgotPasswordPage from "./pages/forgotPass";
// import DashboardLayout from "./pages/dashboard/DashboardLayout";
// import DashboardHome from "./pages/dashboard/DashboardHome";
// import PlaceholderPage from "./pages/dashboard/PlaceholderPage";

// function App() {
//   return (
//     <>
//       <Routes>
//         <Route path="/" element={<LandingPage/>} />
//         <Route path="/register" element={<RegisterPage/>} />
//         <Route path="/login" element={<LoginPage/>} />
//         <Route path="/forgotPassword" element={<ForgotPasswordPage/>} />

//         {/* Dashboard layout renders once; only the nested route's
//             element swaps inside its <Outlet /> */}
//         <Route path="/dashboard" element={<DashboardLayout/>}>
//           <Route index element={<DashboardHome/>} />
//           <Route path="profile" element={<PlaceholderPage title="Profile" />} />
//           <Route path="activity" element={<PlaceholderPage title="Activity" />} />
//           <Route path="more" element={<PlaceholderPage title="More" />} />
//           <Route path="security" element={<PlaceholderPage title="Security" />} />
//           <Route path="deployment" element={<PlaceholderPage title="Deployment" />} />
//           <Route path="help" element={<PlaceholderPage title="Get Help" />} />
//           <Route path="settings" element={<PlaceholderPage title="Settings" />} />
//           <Route path="search" element={<PlaceholderPage title="Search" />} />

//           <Route path="templates/business-cards" element={<PlaceholderPage title="Business Cards" />} />
//           <Route path="templates/menus" element={<PlaceholderPage title="Menus" />} />
//           <Route path="templates/photo-collages" element={<PlaceholderPage title="Photo Collages" />} />
//           <Route path="templates/resumes" element={<PlaceholderPage title="Resumes and CVs" />} />
//           <Route path="templates/invitations" element={<PlaceholderPage title="Invitations" />} />
//           <Route path="templates/certificates" element={<PlaceholderPage title="Certificates" />} />
//         </Route>
//       </Routes>
//     </>
//   );
// }

// export default App;





// import { Routes, Route } from "react-router-dom";
// import RegisterPage from "./pages/register";
// import LoginPage from "./pages/login";
// import LandingPage from "./pages/index";
// import ForgotPasswordPage from "./pages/forgotPass";
// import DashboardLayout from "./pages/dashboard/DashboardLayout";
// import DashboardHome from "./pages/dashboard/DashboardHome";
// import PlaceholderPage from "./pages/dashboard/PlaceholderPage";
// import BusinessCards from "./pages/dashboard/templates/BusinessCards";
// import Menus from "./pages/dashboard/templates/Menus";
// import PhotoCollages from "./pages/dashboard/templates/PhotoCollages";
// import Resumes from "./pages/dashboard/templates/Resumes";
// import Invitations from "./pages/dashboard/templates/Invitations";
// import Certificates from "./pages/dashboard/templates/Certificates";

// function App() {
//   return (
//     <>
//       <Routes>
//         <Route path="/" element={<LandingPage/>} />
//         <Route path="/register" element={<RegisterPage/>} />
//         <Route path="/login" element={<LoginPage/>} />
//         <Route path="/forgotPassword" element={<ForgotPasswordPage/>} />

//         {/* Dashboard layout renders once; only the nested route's
//             element swaps inside its <Outlet /> */}
//         <Route path="/dashboard" element={<DashboardLayout/>}>
//           <Route index element={<DashboardHome/>} />
//           <Route path="profile" element={<PlaceholderPage title="Profile" />} />
//           <Route path="activity" element={<PlaceholderPage title="Activity" />} />
//           <Route path="more" element={<PlaceholderPage title="More" />} />
//           <Route path="security" element={<PlaceholderPage title="Security" />} />
//           <Route path="deployment" element={<PlaceholderPage title="Deployment" />} />
//           <Route path="help" element={<PlaceholderPage title="Get Help" />} />
//           <Route path="settings" element={<PlaceholderPage title="Settings" />} />
//           <Route path="search" element={<PlaceholderPage title="Search" />} />

//           <Route path="templates/business-cards" element={<BusinessCards/>} />
//           <Route path="templates/menus" element={<Menus/>} />
//           <Route path="templates/photo-collages" element={<PhotoCollages/>} />
//           <Route path="templates/photo-collages/:templateId" element={<PhotoCollageEditor/>} />
//           <Route path="templates/resumes" element={<Resumes/>} />
//           <Route path="templates/invitations" element={<Invitations/>} />
//           <Route path="templates/certificates" element={<Certificates/>} />
//         </Route>
//       </Routes>
//     </>
//   );
// }

// export default App;




import { Routes, Route } from "react-router-dom";
import RegisterPage from "./pages/register";
import LoginPage from "./pages/login";
import LandingPage from "./pages/index";
import ForgotPasswordPage from "./pages/forgotPass";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import PlaceholderPage from "./pages/dashboard/PlaceholderPage";

// Category grid pages
import BusinessCards from "./pages/dashboard/templates/BusinessCards";
import Menus from "./pages/dashboard/templates/Menus";
import PhotoCollages from "./pages/dashboard/templates/PhotoCollages";
import Resumes from "./pages/dashboard/templates/Resumes";
import Invitations from "./pages/dashboard/templates/Invitations";
import Certificates from "./pages/dashboard/templates/Certificates";

// Individual template editors (one per category, templateId comes from the URL)
import BusinessCardEditor from "./pages/dashboard/templates/editor/BusinessCardEditor";
// import MenuEditor from "./pages/dashboard/templates/editor/MenuEditor";
import PhotoCollageEditor from "./pages/dashboard/templates/editor/PhotoCollageEditor";
// import ResumeEditor from "./pages/dashboard/templates/editor/ResumeEditor";
// import InvitationEditor from "./pages/dashboard/templates/editor/InvitationEditor";
// import CertificateEditor from "./pages/dashboard/templates/editor/CertificateEditor";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/register" element={<RegisterPage/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/forgotPassword" element={<ForgotPasswordPage/>} />

        {/* Dashboard layout renders once; only the nested route's
            element swaps inside its <Outlet /> */}
        <Route path="/dashboard" element={<DashboardLayout/>}>
          <Route index element={<DashboardHome/>} />
          <Route path="profile" element={<PlaceholderPage title="Profile" />} />
          <Route path="activity" element={<PlaceholderPage title="Activity" />} />
          <Route path="security" element={<PlaceholderPage title="Security" />} />
          <Route path="deployment" element={<PlaceholderPage title="Deployment" />} />
          <Route path="help" element={<PlaceholderPage title="Get Help" />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />
          <Route path="search" element={<PlaceholderPage title="Search" />} />

          {/* Each category: grid page, then editor page for a single template */}
          <Route path="templates/business-cards" element={<BusinessCards/>} />
          <Route path="templates/business-cards/:templateId" element={<BusinessCardEditor/>} />

          {/* <Route path="templates/menus" element={<Menus/>} />
          <Route path="templates/menus/:templateId" element={<MenuEditor/>} /> */}

          <Route path="templates/photo-collages" element={<PhotoCollages/>} />
          <Route path="templates/photo-collages/:templateId" element={<PhotoCollageEditor/>} />

          {/* <Route path="templates/resumes" element={<Resumes/>} />
          <Route path="templates/resumes/:templateId" element={<ResumeEditor/>} />

          <Route path="templates/invitations" element={<Invitations/>} />
          <Route path="templates/invitations/:templateId" element={<InvitationEditor/>} />

          <Route path="templates/certificates" element={<Certificates/>} />
          <Route path="templates/certificates/:templateId" element={<CertificateEditor/>} /> */}
        </Route>
      </Routes>
    </>
  );
}

export default App;