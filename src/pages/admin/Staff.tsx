import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import AdminLayout from "@/components/AdminLayout";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Users, Mail, Phone, IndianRupee, Loader2, Hotel, ShieldCheck, UserCheck, Briefcase, Calendar, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

interface Property {
  _id: string;
  name: string;
}

interface StaffMember {
  _id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Receptionist' | 'Housekeeping' | 'Chef' | 'Other';
  phone: string;
  salary: number;
  status: 'active' | 'inactive';
  hotelId?: Property;
}

const StaffManagement = () => {
  const { isAuthenticated, hasRole } = useAuth();
  const [staffList, setStaffList] = useState<StaffMember[]>([]);
  const [hotelsList, setHotelsList] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<StaffMember | null>(null);
  const [saving, setSaving] = useState(false);
  
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    role: "Receptionist", 
    phone: "", 
    salary: "0", 
    hotelId: "none",
    status: "active"
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [staffRes, hotelsRes] = await Promise.all([
        api.get('/staff'),
        api.get('/hotels')
      ]);
      setStaffList(staffRes.data);
      setHotelsList(hotelsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error("Failed to synchronize workforce data");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!hasRole(["Admin", "Manager"])) return <Navigate to="/dashboard" replace />;

  const resetForm = () => {
    setForm({ 
      name: "", 
      email: "", 
      password: "", 
      role: "Receptionist", 
      phone: "", 
      salary: "0", 
      hotelId: hotelsList[0]?._id || "", 
      status: "active"
    });
    setEditing(null);
  };

  const openAdd = () => { resetForm(); setDialogOpen(true); };
  
  const openEdit = (s: StaffMember) => {
    setEditing(s);
    setForm({ 
      name: s.name, 
      email: s.email, 
      password: "", // Don't show password
      role: s.role, 
      phone: s.phone || "", 
      salary: s.salary.toString(), 
      hotelId: typeof s.hotelId === 'string' ? (s.hotelId || "none") : (s.hotelId?._id || "none"),
      status: s.status
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.email || (!editing && !form.password)) { 
      toast.error("Name, Email and Password are required for new staff"); 
      return; 
    }

    setSaving(true);
    try {
      const payload = { ...form, hotelId: form.hotelId === "none" ? "" : form.hotelId };
      if (editing) {
        await api.put(`/staff/${editing._id}`, payload);
        toast.success("Personnel profile updated");
      } else {
        await api.post('/staff', payload);
        toast.success("New staff member authenticated");
      }
      fetchData();
      setDialogOpen(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to finalize workforce update");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to terminate this staff access?")) return;
    try {
      await api.delete(`/staff/${id}`);
      setStaffList(prev => prev.filter(s => s._id !== id));
      toast.success("Access revoked successfully");
    } catch (error) {
      toast.error("Failed to remove personnel from database");
    }
  };

  return (
    <AdminLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-4xl font-bold text-charcoal tracking-tight">Workforce Management</h1>
            <p className="text-charcoal/40 font-body text-sm mt-1 uppercase tracking-widest font-semibold flex items-center gap-2">
              <Users size={14} className="text-gold" /> Active Personnel: <span className="text-gold">{staffList.length} Members</span>
            </p>
          </div>
          
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openAdd} className="bg-gold text-charcoal hover:bg-gold-dark font-display font-bold px-8 h-12 rounded-full shadow-lg shadow-gold/20 flex items-center gap-2 transition-all hover:scale-105">
                <Plus size={18} /> Recruit New Member
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-ivory rounded-[3rem] border-gold/20 p-10 shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 text-gold/5 pointer-events-none">
                 <ShieldCheck size={180} />
              </div>
              <DialogHeader className="mb-8">
                <DialogTitle className="font-display text-3xl font-bold text-charcoal">
                  {editing ? "Refine Personnel Credentials" : "Recruit New Team Member"}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Form to {editing ? "edit" : "add"} staff member details including role, assigned property, and contact information.
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                <div className="space-y-1.5 md:col-span-2">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40 font-bold">Assigned Domain (Property)</Label>
                  <Select 
                    value={form.hotelId} 
                    onValueChange={val => setForm(f => ({ ...f, hotelId: val }))}
                  >
                    <SelectTrigger className="bg-white/50 border-muted h-12 rounded-xl focus:ring-gold">
                      <SelectValue placeholder="Which property portfolio?" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {hotelsList.filter(h => h._id).map(h => (
                        <SelectItem key={h._id} value={h._id}>{h.name}</SelectItem>
                      ))}
                      <SelectItem value="none">Independent / Corporate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40 font-bold">Full Name</Label>
                  <Input 
                    value={form.name} 
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))} 
                    className="bg-white/50 border-muted h-12 rounded-xl focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40 font-bold">Official Email</Label>
                  <Input 
                    type="email"
                    value={form.email} 
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))} 
                    className="bg-white/50 border-muted h-12 rounded-xl focus:border-gold"
                  />
                </div>

                {!editing && (
                  <div className="space-y-1.5">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40 font-bold">Access Password</Label>
                    <Input 
                      type="password"
                      value={form.password} 
                      onChange={e => setForm(f => ({ ...f, password: e.target.value }))} 
                      className="bg-white/50 border-muted h-12 rounded-xl focus:border-gold"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40 font-bold">Operational Role</Label>
                  <Select 
                    value={form.role} 
                    onValueChange={val => setForm(f => ({ ...f, role: val as any }))}
                  >
                    <SelectTrigger className="bg-white/50 border-muted h-12 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {['Admin', 'Manager', 'Receptionist', 'Housekeeping', 'Chef', 'Other'].map(r => (
                        <SelectItem key={r} value={r}>{r}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40 font-bold">Phone Connection</Label>
                  <Input 
                    value={form.phone} 
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} 
                    className="bg-white/50 border-muted h-12 rounded-xl focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40 font-bold">Salary Allocation</Label>
                  <div className="relative">
                    <IndianRupee size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
                    <Input 
                      type="number"
                      value={form.salary} 
                      onChange={e => setForm(f => ({ ...f, salary: e.target.value }))} 
                      className="bg-white/50 border-muted h-12 rounded-xl pl-10 focus:border-gold"
                    />
                  </div>
                </div>

                {editing && (
                  <div className="space-y-1.5 md:col-span-2">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40 font-bold">Current Status</Label>
                    <Select 
                      value={form.status} 
                      onValueChange={val => setForm(f => ({ ...f, status: val as any }))}
                    >
                      <SelectTrigger className="bg-white/50 border-muted h-12 rounded-xl capitalize">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="active">Active Duty</SelectItem>
                        <SelectItem value="inactive">On Leave / Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <div className="flex gap-4 mt-12">
                <Button 
                   variant="ghost" 
                   onClick={() => setDialogOpen(false)} 
                   className="flex-1 h-14 rounded-2xl font-bold text-charcoal/40 hover:text-charcoal transition-all"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleSave} 
                  disabled={saving}
                  className="flex-[2] h-14 bg-charcoal text-ivory hover:bg-gold hover:text-charcoal font-bold text-lg rounded-2xl transition-all duration-500 shadow-xl shadow-black/10 flex items-center justify-center gap-2"
                >
                  {saving ? <Loader2 className="h-6 w-6 animate-spin" /> : editing ? "Update Credentials" : "Finalize Recruitment"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Staff Cards View */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {staffList.map((s, i) => (
              <motion.div
                key={s._id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group bg-white rounded-[2.5rem] p-8 border border-muted shadow-sm hover:shadow-2xl hover:translate-y-[-8px] transition-all duration-500 flex flex-col relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 text-gold/5 pointer-events-none group-hover:text-gold/10 transition-colors">
                   <ShieldCheck size={140} />
                </div>
                
                <div className="flex items-center justify-between mb-8 relative z-10">
                   <div className="p-4 rounded-[1.5rem] bg-ivory border border-muted group-hover:border-gold transition-colors">
                      <UserCheck size={24} className="text-gold" />
                   </div>
                   <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${s.status === 'active' ? 'bg-green-50 border-green-100 text-green-600' : 'bg-destructive/5 border-destructive/10 text-destructive'}`}>
                      {s.status === 'active' ? 'Active' : 'Inactive'}
                   </div>
                </div>

                <div className="mb-8 relative z-10">
                   <h3 className="font-display text-2xl font-bold text-charcoal mb-1">{s.name}</h3>
                   <div className="flex items-center gap-2 text-charcoal/40 font-bold text-[10px] uppercase tracking-widest">
                      <Briefcase size={12} /> {s.role}
                   </div>
                </div>

                <div className="space-y-4 mb-8 relative z-10">
                   <div className="flex items-center gap-3 text-charcoal/60">
                      <Mail size={14} className="text-gold" />
                      <span className="text-[10px] font-bold tracking-wider truncate">{s.email}</span>
                   </div>
                   <div className="flex items-center gap-3 text-charcoal/60">
                      <Phone size={14} className="text-gold" />
                      <span className="text-[10px] font-bold tracking-wider">{s.phone || "No Connection"}</span>
                   </div>
                   <div className="flex items-center gap-3 text-charcoal/60">
                      <Hotel size={14} className="text-gold" />
                      <span className="text-[10px] font-bold tracking-wider uppercase truncate">{typeof s.hotelId === 'string' ? "Assigned" : (s.hotelId?.name || "Corporate / Independent")}</span>
                   </div>
                </div>

                <div className="mt-auto pt-6 border-t border-muted flex items-center justify-between relative z-10">
                   <div>
                      <span className="text-[9px] font-black text-charcoal/20 uppercase tracking-[0.2em] block">Monthly Allocation</span>
                      <div className="flex items-center gap-1 font-display font-bold text-charcoal">
                         <IndianRupee size={14} className="text-gold" /> {s.salary.toLocaleString()}
                      </div>
                   </div>
                   <div className="flex gap-2">
                      <Button size="icon" variant="ghost" onClick={() => openEdit(s)} className="h-10 w-10 rounded-xl hover:bg-gold/10 hover:text-gold transition-all">
                         <Pencil size={16} />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => handleDelete(s._id)} className="h-10 w-10 rounded-xl hover:bg-destructive/10 hover:text-destructive transition-all">
                         <Trash2 size={16} />
                      </Button>
                   </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {staffList.length === 0 && !loading && (
          <div className="flex flex-col items-center justify-center py-32 bg-white/50 border-2 border-dashed border-muted rounded-[3rem]">
            <div className="p-10 rounded-full bg-gold/5 mb-8 text-gold/10">
              <Users size={120} strokeWidth={0.5} />
            </div>
            <h2 className="text-2xl font-display font-bold text-charcoal/30 mb-8">No Personnel Registered</h2>
            <Button onClick={openAdd} className="bg-gold text-charcoal hover:bg-gold-dark font-bold rounded-full px-12 h-14 shadow-2xl shadow-gold/20">
              Recruit First Member
            </Button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-40">
            <Loader2 className="h-12 w-12 animate-spin text-gold mb-6" />
            <span className="text-charcoal/30 font-display text-xl tracking-[0.3em] uppercase animate-pulse">Synchronizing Workforce Link</span>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default StaffManagement;
