import { useAuth } from "@/contexts/AuthContext";
import { 
  Hotel, 
  BedDouble, 
  Users, 
  CalendarCheck, 
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Wrench,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { motion } from "framer-motion";
import AdminLayout from "@/components/AdminLayout";

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    { label: "Total Hotels", value: "2", sub: "+1 this month", icon: Hotel, color: "text-gold", trend: "up" },
    { label: "Total Rooms", value: "24", sub: "85% occupancy", icon: BedDouble, color: "text-gold", trend: "up" },
    { label: "Active Bookings", value: "12", sub: "5 departing today", icon: CalendarCheck, color: "text-gold", trend: "down" },
    { label: "Revenue", value: "₹45,000", sub: "+12.5% vs last week", icon: TrendingUp, color: "text-green-500", trend: "up" },
    { label: "Expenses", value: "₹12,400", sub: "Mainly maintenance", icon: TrendingDown, color: "text-destructive", trend: "up" },
    { label: "Profit", value: "₹32,600", sub: "Healthy margins", icon: IndianRupee, color: "text-green-500", trend: "up" },
    { label: "Staff", value: "8", sub: "2 on leave", icon: Users, color: "text-gold", trend: "neutral" },
    { label: "Open Issues", value: "3", sub: "High priority", icon: Wrench, color: "text-destructive", trend: "neutral" },
  ];

  const roomStatuses = [
    { label: "Available", count: 18, color: "bg-green-500", percent: 75 },
    { label: "Occupied", count: 4, color: "bg-gold", percent: 16 },
    { label: "Cleaning", count: 2, color: "bg-blue-500", percent: 8 },
    { label: "Dirty", count: 0, color: "bg-destructive", percent: 0 },
  ];

  return (
    <AdminLayout>
      <div className="flex flex-col gap-8">
        {/* Welcome Section */}
        <div className="bg-charcoal rounded-[2rem] p-8 md:p-12 text-ivory relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[40%] h-full opacity-10 pointer-events-none">
            <Hotel size={300} strokeWidth={0.5} className="translate-x-1/4 translate-y-[-10%]" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10"
          >
            <span className="text-gold font-display text-sm tracking-[0.2em] uppercase mb-4 block">Elevate Stay Dashboard</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Welcome back, <span className="text-gold">{user?.name}</span>
            </h1>
            <p className="text-ivory/60 max-w-xl font-body text-sm md:text-base leading-relaxed">
              Your hospitality empire is performing exceptionally well today. 
              Review the latest metrics below or use the sidebar to manage specific properties.
            </p>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white/80 backdrop-blur-sm border border-muted p-6 rounded-3xl shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-2xl bg-muted/30 group-hover:bg-gold/10 transition-colors">
                  <s.icon className={`h-6 w-6 ${s.color}`} />
                </div>
                {s.trend !== "neutral" && (
                  <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${s.trend === 'up' ? 'text-green-500' : 'text-destructive'}`}>
                    {s.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {s.trend}
                  </div>
                )}
              </div>
              <div>
                <span className="text-[10px] font-bold text-charcoal/30 uppercase tracking-widest block mb-1">{s.label}</span>
                <p className="text-2xl font-bold font-display text-charcoal mb-1">{s.value}</p>
                <p className="text-[10px] text-charcoal/40 font-medium italic">{s.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Insights */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Room Occupancy */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-[2rem] border border-muted shadow-sm"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-display text-2xl font-bold text-charcoal outline-none">Room Status Breakdown</h3>
              <div className="px-3 py-1 rounded-full bg-gold/10 text-gold text-[10px] font-bold uppercase tracking-wider">Live Updates</div>
            </div>
            
            <div className="space-y-6">
              {roomStatuses.map((status) => (
                <div key={status.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-charcoal/60">{status.label}</span>
                    <span className="text-sm font-bold text-charcoal">{status.count} rooms ({status.percent}%)</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${status.percent}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full ${status.color}`} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Reports */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-ivory border-2 border-dashed border-gold/20 p-8 rounded-[2rem] relative overflow-hidden"
          >
            <div className="relative z-10 flex flex-col h-full">
              <h3 className="font-display text-2xl font-bold text-charcoal mb-4">Quick Financial Action</h3>
              <p className="text-charcoal/60 text-sm mb-8 leading-relaxed">
                Analyze your property performance with one click. Generated reports include occupancy trends, 
                staff efficiency, and detailed financial audits.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-auto">
                <button className="p-4 bg-charcoal text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-gold hover:text-charcoal transition-all duration-500 shadow-lg">
                  Weekly Audit
                </button>
                <button className="p-4 bg-white border border-charcoal/10 text-charcoal rounded-2xl font-bold text-xs uppercase tracking-widest hover:border-gold hover:text-gold transition-all duration-500 shadow-sm">
                  Full Report
                </button>
              </div>
            </div>
            
            {/* Visual decoration */}
            <div className="absolute bottom-[-20px] right-[-20px] p-8 text-gold/5 pointer-events-none">
              <TrendingUp size={200} strokeWidth={0.5} />
            </div>
          </motion.div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
