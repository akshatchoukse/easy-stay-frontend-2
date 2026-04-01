import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  Hotel, LayoutDashboard, BedDouble, Users, Package, IndianRupee,
  Wrench, ClipboardList, LogOut, ChevronLeft, ChevronRight, CalendarCheck, SprayCan
} from "lucide-react";
import Header from "./Header";

interface NavItem {
  to: string;
  label: string;
  icon: React.ElementType;
  roles: string[];
}

const navItems: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["Admin", "Manager", "Receptionist"] },
  { to: "/dashboard/hotels", label: "Hotels", icon: Hotel, roles: ["Admin"] },
  { to: "/dashboard/rooms", label: "Rooms", icon: BedDouble, roles: ["Admin", "Manager", "Receptionist"] },
  { to: "/dashboard/bookings", label: "Bookings", icon: CalendarCheck, roles: ["Admin", "Manager", "Receptionist"] },
  { to: "/dashboard/staff", label: "Staff", icon: LayoutDashboard, roles: ["Admin", "Manager"] },
  { to: "/dashboard/inventory", label: "Inventory", icon: Package, roles: ["Admin", "Manager", "Housekeeping"] },
  { to: "/dashboard/expenses", label: "Expenses", icon: IndianRupee, roles: ["Admin", "Manager"] },
  { to: "/dashboard/maintenance", label: "Maintenance", icon: Wrench, roles: ["Admin", "Manager", "Receptionist"] },
  { to: "/dashboard/housekeeping", label: "Housekeeping", icon: SprayCan, roles: ["Housekeeping"] },
];

const AdminLayout = ({ children }: { children: ReactNode }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout, hasRole } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const filteredNav = navItems.filter(n => 
    user && (user.role === "Admin" || n.roles.includes(user.role))
  );

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      {/* Reusing the existing Header */}
      <Header />

      <div className="flex flex-1 pt-20">
        {/* Sidebar */}
        <aside
          className={`fixed left-0 bottom-0 top-20 z-40 bg-charcoal border-r border-gold/10 transition-all duration-300 ${
            collapsed ? "w-20" : "w-64"
          }`}
        >
          <div className="flex flex-col h-full py-6">
            <div className="px-4 mb-6 flex items-center justify-between">
              {!collapsed && (
                <span className="text-gold text-xs font-bold uppercase tracking-widest px-2">
                  Admin Panel
                </span>
              )}
              <button
                onClick={() => setCollapsed(!collapsed)}
                className="text-ivory/40 hover:text-gold p-2 transition-colors rounded-lg hover:bg-gold/5"
              >
                {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </button>
            </div>

            <nav className="flex-1 space-y-1 px-3">
              {filteredNav.map(item => {
                const isActive = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                      isActive
                        ? "bg-gold text-charcoal shadow-lg shadow-gold/20 font-bold"
                        : "text-ivory/60 hover:text-gold hover:bg-gold/5"
                    }`}
                  >
                    <item.icon className={`h-5 w-5 flex-shrink-0 ${isActive ? "text-charcoal" : "group-hover:text-gold transition-colors"}`} />
                    {!collapsed && <span className="text-sm tracking-wide">{item.label}</span>}
                    {isActive && !collapsed && (
                      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-charcoal" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="px-3 pt-6 border-t border-gold/10 mt-6">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 text-sm text-ivory/40 hover:text-destructive rounded-xl hover:bg-destructive/5 transition-all group"
              >
                <LogOut className="h-5 w-5 flex-shrink-0 group-hover:text-destructive" />
                {!collapsed && <span className="font-medium">Logout</span>}
              </button>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main 
          className={`flex-1 transition-all duration-500 min-h-[calc(100vh-80px)] ${
            collapsed ? "ml-20" : "ml-64"
          }`}
        >
          <div className="p-8 h-full">
            <div className="bg-white/50 backdrop-blur-sm border border-muted rounded-3xl p-8 min-h-full shadow-sm">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
