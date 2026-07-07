import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Homepage from "./pages/homepage";
import ServicePage from "./pages/servicepage";
import ContactPage from "./pages/contactpage";
import AboutPage from "./pages/aboutpage";
import BookTable from "./components/BookTable";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import OurMenu from "./pages/OurMenu";
import ProtectedRoutes from "./ProtectedRoutes";
import Dashboard from "./components/Dashboard";
import AdminFood from "./admin/AdminFood";
import AdminFoodAdd from "./admin/AdminFoodAdd";
import FoodUpdatePage from "./admin/FoodUpdatePage";
import AdminPanel from "./admin/AdminPanel";
import { Footprints } from "lucide-react";
import OurFoods from "./pages/OurFoods";
import FoodDetailsPage from "./pages/FoodDetailsPage";
import OrderSuccess from "./pages/OrderSuccess";
import Table from "./admin/Table";
import AdminContact from "./admin/AdminContact";



function AppContent() {
  const location = useLocation();
  const isAdminRoue = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoue && <Navbar />}
      <div style={{ marginTop: isAdminRoue ? "0px" : "80px" }}>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/service" element={<ServicePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/booktable" element={<BookTable />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/ourmenu" element={<OurMenu />} />
          <Route path="/OurFoods" element={<OurFoods />} />
          <Route path="/FoodDetailsPage/:id" element={<FoodDetailsPage />} />
          <Route path="/OrderSuccess" element={<OrderSuccess/>} />

          <Route path="/admin" element={<ProtectedRoutes />}>
            <Route path="" element={<AdminPanel />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="food" element={<AdminFood />} />
              <Route path="add" element={<AdminFoodAdd />} />
              <Route path="update/:id" element={<FoodUpdatePage />} />
              <Route
                path="table"
                element={<Table />}
              />
              <Route
                path="table"
                element={<Table />}
              />
              <Route
                path="contact"
                element={<AdminContact />}
              />
            </Route>
          </Route>
        </Routes>
      </div>
      {!isAdminRoue && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App;