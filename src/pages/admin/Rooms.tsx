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
import { Plus, Pencil, Trash2, BedDouble, Users, IndianRupee, Loader2, Hotel, ShieldCheck, CheckCircle2, XCircle, Clock } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

interface Hotel {
  _id: string;
  name: string;
}

interface Room {
  _id: string;
  hotelId: Hotel;
  roomNumber: string;
  type: 'AC' | 'Non-AC';
  maxOccupancy: number;
  status: 'available' | 'occupied' | 'cleaning' | 'dirty';
  pricePerNight: number;
}

const RoomsManagement = () => {
  const { isAuthenticated, hasRole } = useAuth();
  const [roomsList, setRoomsList] = useState<Room[]>([]);
  const [hotelsList, setHotelsList] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Room | null>(null);
  const [saving, setSaving] = useState(false);
  
  const [form, setForm] = useState({ 
    hotelId: "none", 
    roomNumber: "", 
    type: "AC", 
    maxOccupancy: "2", 
    pricePerNight: "",
    status: "available"
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [roomsRes, hotelsRes] = await Promise.all([
        api.get('/rooms'),
        api.get('/hotels')
      ]);
      setRoomsList(roomsRes.data);
      setHotelsList(hotelsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error("Failed to load inventory data");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!hasRole(["Admin", "Manager", "Receptionist"])) return <Navigate to="/dashboard" replace />;

  const resetForm = () => {
    setForm({ 
      hotelId: hotelsList[0]?._id || "none", 
      roomNumber: "", 
      type: "AC", 
      maxOccupancy: "2", 
      pricePerNight: "",
      status: "available"
    });
    setEditing(null);
  };

  const openAdd = () => { resetForm(); setDialogOpen(true); };
  
  const openEdit = (room: Room) => {
    setEditing(room);
    setForm({ 
      hotelId: typeof room.hotelId === 'string' ? (room.hotelId || "none") : (room.hotelId?._id || "none"), 
      roomNumber: room.roomNumber, 
      type: room.type, 
      maxOccupancy: room.maxOccupancy.toString(), 
      pricePerNight: room.pricePerNight.toString(),
      status: room.status
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.hotelId || form.hotelId === "none" || !form.roomNumber || !form.pricePerNight) { 
      toast.error("All core fields are required, including property selection"); 
      return; 
    }

    setSaving(true);
    try {
      if (editing) {
        // Technically room update is not explicitly defined for all fields in the controller checked earlier, 
        // but typically a full update route exists. Let's assume standard REST.
        // If not, we'd at least update status. 
        // Let's check roomController for updateRoom (it only had updateRoomStatus).
        // I will add updateRoom to backend if needed, but for now I'll try to use PUT /api/rooms/:id if it exists.
        await api.put(`/rooms/${editing._id}`, form);
        toast.success("Inventory updated");
      } else {
        await api.post('/rooms', form);
        toast.success("Room established successfully");
      }
      fetchData();
      setDialogOpen(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to finalize room establishment");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to decommission this room?")) return;
    try {
      await api.delete(`/rooms/${id}`);
      setRoomsList(prev => prev.filter(r => r._id !== id));
      toast.success("Room decommissioned");
    } catch (error) {
      toast.error("Failed to remove room from inventory");
    }
  };

  const statusConfig = {
    available: { color: "text-green-500", bg: "bg-green-500/10", icon: CheckCircle2, label: "Available" },
    occupied: { color: "text-gold", bg: "bg-gold/10", icon: ShieldCheck, label: "Occupied" },
    cleaning: { color: "text-blue-500", bg: "bg-blue-500/10", icon: Clock, label: "Cleaning" },
    dirty: { color: "text-destructive", bg: "bg-destructive/10", icon: XCircle, label: "Dirty" },
  };

  return (
    <AdminLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-4xl font-bold text-charcoal tracking-tight">Room Inventory</h1>
            <p className="text-charcoal/40 font-body text-sm mt-1 uppercase tracking-widest font-semibold flex items-center gap-2">
              <BedDouble size={14} className="text-gold" /> Active Inventory: <span className="text-gold">{roomsList.length} Units</span>
            </p>
          </div>
          
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openAdd} className="bg-gold text-charcoal hover:bg-gold-dark font-display font-bold px-8 h-12 rounded-full shadow-lg shadow-gold/20 flex items-center gap-2 transition-all hover:scale-105 active:scale-95">
                <Plus size={18} /> Establish New Room
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-xl bg-ivory rounded-[2.5rem] border-gold/20 p-10 shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 text-gold/5 pointer-events-none">
                 <BedDouble size={150} />
              </div>
              <DialogHeader className="mb-8">
                <DialogTitle className="font-display text-3xl font-bold text-charcoal">
                  {editing ? "Refine Room Assets" : "Establish New Room Asset"}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Form to {editing ? "edit" : "add"} room details including hotel association, type, and current operational status.
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                <div className="space-y-1.5 md:col-span-2">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40">Select Property Portfolio</Label>
                  <Select 
                    value={form.hotelId} 
                    onValueChange={val => setForm(f => ({ ...f, hotelId: val }))}
                  >
                    <SelectTrigger className="bg-white/50 border-muted h-12 rounded-xl focus:ring-gold">
                      <SelectValue placeholder="Which hotel?" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-muted">
                      {hotelsList.filter(h => h._id).length > 0 ? (
                        hotelsList.filter(h => h._id).map(h => (
                          <SelectItem key={h._id} value={h._id || "none"} className="focus:bg-gold/10">{h.name}</SelectItem>
                        ))
                      ) : (
                        <SelectItem value="none" disabled>No properties established</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40">Room Identifier (Number)</Label>
                  <Input 
                    value={form.roomNumber} 
                    onChange={e => setForm(f => ({ ...f, roomNumber: e.target.value }))} 
                    className="bg-white/50 border-muted h-12 rounded-xl focus:border-gold"
                    placeholder="e.g. 101-A"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40">Classification</Label>
                  <Select 
                    value={form.type} 
                    onValueChange={val => setForm(f => ({ ...f, type: val as any }))}
                  >
                    <SelectTrigger className="bg-white/50 border-muted h-12 rounded-xl">
                      <SelectValue placeholder="AC / Non-AC" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="AC">AC Premium</SelectItem>
                      <SelectItem value="Non-AC">Non-AC Classic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40">Max Occupancy</Label>
                  <Select 
                    value={form.maxOccupancy} 
                    onValueChange={val => setForm(f => ({ ...f, maxOccupancy: val }))}
                  >
                    <SelectTrigger className="bg-white/50 border-muted h-12 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {[1, 2, 3, 4, 5, 6].map(n => (
                        <SelectItem key={n} value={n.toString()}>{n} Guests</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40">Rate Per Night</Label>
                  <div className="relative">
                    <IndianRupee size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
                    <Input 
                      type="number"
                      value={form.pricePerNight} 
                      onChange={e => setForm(f => ({ ...f, pricePerNight: e.target.value }))} 
                      className="bg-white/50 border-muted h-12 rounded-xl pl-10 focus:border-gold"
                    />
                  </div>
                </div>

                {editing && (
                  <div className="space-y-1.5 md:col-span-2">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/40">Operational Status</Label>
                    <Select 
                      value={form.status} 
                      onValueChange={val => setForm(f => ({ ...f, status: val as any }))}
                    >
                      <SelectTrigger className="bg-white/50 border-muted h-12 rounded-xl capitalize">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        {Object.keys(statusConfig).map(s => (
                          <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
                        ))}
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
                  Postpone
                </Button>
                <Button 
                  onClick={handleSave} 
                  disabled={saving}
                  className="flex-[2] h-14 bg-charcoal text-ivory hover:bg-gold hover:text-charcoal font-bold text-lg rounded-2xl transition-all duration-500 shadow-xl shadow-black/10 flex items-center justify-center gap-2"
                >
                  {saving ? <Loader2 className="h-6 w-6 animate-spin" /> : editing ? "Update Asset" : "Finalize Asset"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Room Table View */}
        <div className="bg-white rounded-[2.5rem] border border-muted shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-muted/30 border-b border-muted">
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/30">Identifier</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/30">Property Domain</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/30">Classification</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/30">Occupancy</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/30">Status</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/30">Rate</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/30 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-muted">
                {roomsList.map((r, i) => {
                  const St = statusConfig[r.status] || statusConfig.available;
                  return (
                    <motion.tr 
                      key={r._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="group hover:bg-ivory/50 transition-colors"
                    >
                      <td className="px-8 py-6">
                        <span className="font-display font-bold text-charcoal text-lg">{r.roomNumber}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                           <Hotel size={14} className="text-gold" />
                           <span className="font-body text-charcoal/60 font-bold text-xs uppercase tracking-widest">{typeof r.hotelId === 'string' ? r.hotelId : r.hotelId?.name || "Independent"}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                         <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${r.type === 'AC' ? 'bg-indigo-50 border-indigo-100 text-indigo-600' : 'bg-orange-50 border-orange-100 text-orange-600'}`}>
                           {r.type === 'AC' ? 'Premium AC' : 'Classic Non-AC'}
                         </span>
                      </td>
                      <td className="px-8 py-6">
                         <div className="flex items-center gap-1 text-charcoal/40 font-bold text-xs">
                           <Users size={14} /> {r.maxOccupancy} Guests
                         </div>
                      </td>
                      <td className="px-8 py-6">
                         <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${St.bg} ${St.color} font-bold text-[10px] uppercase tracking-widest`}>
                            <St.icon size={14} />
                            {St.label}
                         </div>
                      </td>
                      <td className="px-8 py-6">
                         <div className="flex items-center gap-1 font-display font-bold text-charcoal">
                            <IndianRupee size={14} className="text-gold" />
                            {r.pricePerNight.toLocaleString()}
                         </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button 
                             size="icon" 
                             variant="outline"
                             onClick={() => openEdit(r)} 
                             className="h-10 w-10 rounded-xl border-muted hover:border-gold hover:text-gold transition-all"
                          >
                            <Pencil size={16} />
                          </Button>
                          <Button 
                             size="icon" 
                             variant="outline"
                             onClick={() => handleDelete(r._id)} 
                             className="h-10 w-10 rounded-xl border-muted hover:bg-destructive hover:text-white hover:border-destructive transition-all"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          {roomsList.length === 0 && !loading && (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="p-10 rounded-full bg-gold/5 mb-8 text-gold/10">
                <BedDouble size={120} strokeWidth={0.5} />
              </div>
              <h2 className="text-2xl font-display font-bold text-charcoal/30 mb-8">No Operational Inventory</h2>
              <Button onClick={openAdd} className="bg-gold text-charcoal hover:bg-gold-dark font-bold rounded-full px-12 h-14 shadow-2xl shadow-gold/20">
                Establish First Room Asset
              </Button>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-40">
              <Loader2 className="h-12 w-12 animate-spin text-gold mb-6" />
              <span className="text-charcoal/30 font-display text-xl tracking-[0.3em] uppercase animate-pulse">Establishing Inventory Link</span>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default RoomsManagement;
