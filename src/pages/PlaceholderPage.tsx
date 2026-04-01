import { motion } from "framer-motion";
import AdminLayout from "@/components/AdminLayout";
import { LayoutDashboard } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage = ({ title }: PlaceholderPageProps) => {
  return (
    <AdminLayout>
      <div className="mb-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-gold font-display text-sm tracking-widest uppercase mb-2"
        >
          <LayoutDashboard size={14} /> Admin / {title}
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl font-bold text-charcoal"
        >
          {title}
        </motion.h1>
      </div>

      <div className="flex flex-col items-center justify-center p-20 bg-muted/20 border border-dashed border-muted rounded-3xl min-h-[400px]">
        <div className="p-6 rounded-full bg-gold/5 mb-6 text-gold/30">
          <LayoutDashboard size={80} strokeWidth={0.5} />
        </div>
        <h2 className="text-2xl font-display font-bold text-charcoal/50 mb-2">{title} Management</h2>
        <p className="text-charcoal/30 text-center max-w-sm">This module is currently being optimized for luxury hospitality management. Check back soon for full integration.</p>
      </div>
    </AdminLayout>
  );
};

export default PlaceholderPage;
