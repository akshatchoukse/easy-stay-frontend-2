import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import HotelDetails from "./pages/HotelDetails.tsx";
import Login from "./pages/Login.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Hotels from "./pages/admin/Hotels.tsx";
import Rooms from "./pages/admin/Rooms.tsx";
import Staff from "./pages/admin/Staff.tsx";
import PlaceholderPage from "./pages/PlaceholderPage.tsx";
import NotFound from "./pages/NotFound.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/hotel/:id" element={<HotelDetails />} />
            <Route path="/login" element={<Login />} />
            
            {/* Protected Dashboard Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/dashboard/hotels" element={<ProtectedRoute allowedRoles={["Admin"]}><Hotels /></ProtectedRoute>} />
            <Route path="/dashboard/rooms" element={<ProtectedRoute allowedRoles={["Admin", "Manager", "Receptionist"]}><Rooms /></ProtectedRoute>} />
            <Route path="/dashboard/bookings" element={<ProtectedRoute><PlaceholderPage title="Bookings" /></ProtectedRoute>} />
            <Route path="/dashboard/staff" element={<ProtectedRoute allowedRoles={["Admin", "Manager"]}><Staff /></ProtectedRoute>} />
            <Route path="/dashboard/inventory" element={<ProtectedRoute><PlaceholderPage title="Inventory" /></ProtectedRoute>} />
            <Route path="/dashboard/expenses" element={<ProtectedRoute allowedRoles={["Admin", "Manager"]}><PlaceholderPage title="Expenses" /></ProtectedRoute>} />
            <Route path="/dashboard/maintenance" element={<ProtectedRoute><PlaceholderPage title="Maintenance" /></ProtectedRoute>} />
            <Route path="/dashboard/housekeeping" element={<ProtectedRoute allowedRoles={["Housekeeping"]}><PlaceholderPage title="Housekeeping" /></ProtectedRoute>} />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;



