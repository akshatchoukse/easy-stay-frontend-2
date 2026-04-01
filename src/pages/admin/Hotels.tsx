import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import AdminLayout from "@/components/AdminLayout";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, MapPin, Phone, MessageSquare, IndianRupee, Image as ImageIcon, Loader2, Star, Globe, Hotel as HotelIcon } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

interface HotelImage {
  url: string;
  public_id: string;
  isCover?: boolean;
}

interface Hotel {
  _id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  whatsappNumber: string;
  mapLink: string;
  images: HotelImage[];
  amenities: string[];
  startingPrice: number;
}

const HotelsManagement = () => {
  const { user, isAuthenticated, hasRole } = useAuth();
  const [hotelsList, setHotelsList] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Hotel | null>(null);
  const [saving, setSaving] = useState(false);
  
  const [form, setForm] = useState({ 
    name: "", 
    description: "", 
    address: "", 
    city: "", 
    state: "", 
    pincode: "", 
    phone: "", 
    whatsappNumber: "", 
    mapLink: "",
    startingPrice: "",
    amenities: ""
  });
  const [images, setImages] = useState<File[]>([]);
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [coverIndex, setCoverIndex] = useState<number>(0);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      const { data } = await api.get('/hotels');
      setHotelsList(data);
    } catch (error) {
      console.error('Error fetching hotels:', error);
      toast.error("Failed to load hotels");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!hasRole(["Admin"])) return <Navigate to="/dashboard" replace />;

  const resetForm = () => {
    setForm({ name: "", description: "", address: "", city: "", state: "", pincode: "", phone: "", whatsappNumber: "", mapLink: "", startingPrice: "", amenities: "" });
    setImages([]);
    setPreviewImages([]);
    setCoverIndex(0);
    setEditing(null);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setImages(prev => [...prev, ...files]);
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPreviewImages(prev => [...prev, ...newPreviews]);
  };

  const openAdd = () => { resetForm(); setDialogOpen(true); };
  
  const openEdit = (hotel: Hotel) => {
    setEditing(hotel);
    setForm({ 
      name: hotel.name, 
      description: hotel.description, 
      address: hotel.address || "", 
      city: hotel.city, 
      state: hotel.state || "", 
      pincode: hotel.pincode || "", 
      phone: hotel.phone || "", 
      whatsappNumber: hotel.whatsappNumber || "", 
      mapLink: hotel.mapLink || "",
      startingPrice: hotel.startingPrice.toString(),
      amenities: hotel.amenities ? hotel.amenities.join(", ") : ""
    });
    setPreviewImages(hotel.images.map(img => img.url));
    const idx = hotel.images.findIndex(img => img.isCover);
    setCoverIndex(idx >= 0 ? idx : 0);
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.description.trim()) { 
      toast.error("Name and description are required"); 
      return; 
    }

    setSaving(true);
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (key === 'amenities') {
        const ams = value.split(',').map(s => s.trim()).filter(s => s !== "");
        formData.append(key, JSON.stringify(ams));
      } else {
        formData.append(key, value);
      }
    });
    formData.append("coverIndex", coverIndex.toString());
    images.forEach(image => formData.append('images', image));

    try {
      if (editing) {
        await api.put(`/hotels/${editing._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success("Hotel updated successfully");
      } else {
        await api.post('/hotels', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success("Hotel created successfully");
      }
      fetchHotels();
      setDialogOpen(false);
      resetForm();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to save hotel");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this property?")) return;
    try {
      await api.delete(`/hotels/${id}`);
      setHotelsList(prev => prev.filter(h => h._id !== id));
      toast.success("Property removed");
    } catch (error) {
      toast.error("Failed to delete property");
    }
  };

  return (
    <AdminLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-4xl font-bold text-charcoal">Property Portfolio</h1>
            <p className="text-charcoal/40 font-body text-sm mt-1 uppercase tracking-widest font-semibold flex items-center gap-2">
              <HotelIcon size={14} className="text-gold" /> Total Properties: <span className="text-gold">{hotelsList.length}</span>
            </p>
          </div>
          
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openAdd} className="bg-gold text-charcoal hover:bg-gold-dark font-display font-bold px-8 h-12 rounded-full shadow-lg shadow-gold/20 flex items-center gap-2">
                <Plus size={18} /> Add New Property
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-ivory rounded-3xl border-gold/20 p-8 scrollbar-hide">
              <DialogHeader className="mb-6">
                <DialogTitle className="font-display text-3xl font-bold text-charcoal">
                  {editing ? "Refine Property" : "Establish New Property"}
                </DialogTitle>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-charcoal/40">Property Name</Label>
                    <Input 
                      value={form.name} 
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))} 
                      className="bg-white/50 border-muted focus:border-gold h-12"
                      placeholder="e.g. Castle Inn Luxury Resort"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-charcoal/40">Address Details</Label>
                    <Input 
                      value={form.address} 
                      onChange={e => setForm(f => ({ ...f, address: e.target.value }))} 
                      className="bg-white/50 border-muted focus:border-gold h-12"
                      placeholder="Street address"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold uppercase tracking-widest text-charcoal/40">City</Label>
                      <Input 
                        value={form.city} 
                        onChange={e => setForm(f => ({ ...f, city: e.target.value }))} 
                        className="bg-white/50 border-muted h-12"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold uppercase tracking-widest text-charcoal/40">Starting Price</Label>
                      <Input 
                        type="number"
                        value={form.startingPrice} 
                        onChange={e => setForm(f => ({ ...f, startingPrice: e.target.value }))} 
                        className="bg-white/50 border-muted h-12"
                        placeholder="₹"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact & Map */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-charcoal/40">Contact Number</Label>
                    <Input 
                      value={form.phone} 
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} 
                      className="bg-white/50 border-muted h-12"
                      placeholder="+44 ..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-charcoal/40">WhatsApp Number</Label>
                    <Input 
                      value={form.whatsappNumber} 
                      onChange={e => setForm(f => ({ ...f, whatsappNumber: e.target.value }))} 
                      className="bg-white/50 border-muted h-12"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-charcoal/40">Google Maps Embed Link</Label>
                    <Input 
                      value={form.mapLink} 
                      onChange={e => setForm(f => ({ ...f, mapLink: e.target.value }))} 
                      className="bg-white/50 border-muted h-12"
                    />
                  </div>
                </div>

                {/* Description & Amenities */}
                <div className="md:col-span-2 space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-charcoal/40">Property Description</Label>
                    <Textarea 
                      value={form.description} 
                      onChange={e => setForm(f => ({ ...f, description: e.target.value }))} 
                      rows={4}
                      className="bg-white/50 border-muted"
                      placeholder="Describe the luxury experience..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-charcoal/40">Highlights / Amenities (Comma separated)</Label>
                    <Input 
                      value={form.amenities} 
                      onChange={e => setForm(f => ({ ...f, amenities: e.target.value }))} 
                      className="bg-white/50 border-muted h-12"
                      placeholder="e.g. Michelin Star Restaurant, 45 Luxury Rooms, Historic Castle"
                    />
                  </div>
                </div>

                {/* Image Upload */}
                <div className="md:col-span-2 space-y-4">
                   <div className="space-y-1.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-charcoal/40">Visual Portfolio (Images)</Label>
                    <div className="flex items-center gap-4">
                      <Input 
                        type="file" 
                        multiple 
                        accept="image/*" 
                        onChange={handleImageChange} 
                        className="bg-muted/30 border-dashed border-2 grow"
                      />
                    </div>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mt-4">
                      {previewImages.map((src, i) => (
                        <div 
                          key={i} 
                          onClick={() => setCoverIndex(i)}
                          className={`relative aspect-square cursor-pointer overflow-hidden rounded-xl border-2 transition-all duration-300 ${coverIndex === i ? 'border-gold shadow-lg ring-2 ring-gold/20' : 'border-transparent opacity-60 hover:opacity-100'}`}
                        >
                          <img src={src} alt="Preview" className="w-full h-full object-cover" />
                          {coverIndex === i && (
                            <div className="absolute top-1 right-1 bg-gold text-charcoal text-[8px] font-black px-1.5 py-0.5 rounded shadow">COVER</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-10 pb-2">
                <Button 
                   variant="outline" 
                   onClick={() => setDialogOpen(false)} 
                   className="flex-1 h-14 rounded-2xl border-muted font-bold text-charcoal/40 hover:text-charcoal transition-all"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleSave} 
                  disabled={saving}
                  className="flex-[2] h-14 bg-charcoal text-ivory hover:bg-gold hover:text-charcoal font-bold text-lg rounded-2xl transition-all duration-500 shadow-xl shadow-black/10 flex items-center justify-center gap-2"
                >
                  {saving ? <Loader2 className="h-6 w-6 animate-spin" /> : editing ? "Update Strategy" : "Finalize Establishment"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {hotelsList.map((h, i) => (
              <motion.div
                key={h._id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group bg-white rounded-[2.5rem] overflow-hidden border border-muted shadow-sm hover:shadow-2xl hover:translate-y-[-8px] transition-all duration-500"
              >
                <div className="aspect-[16/10] relative overflow-hidden">
                  <img 
                    src={h.images.find(img => img.isCover)?.url || h.images[0]?.url || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80"} 
                    alt={h.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-1.5 rounded-full bg-charcoal/80 backdrop-blur-md text-gold text-[10px] font-black uppercase tracking-widest border border-gold/20 shadow-xl">
                      {h.city}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 gap-3">
                    <Button 
                       size="icon" 
                       onClick={() => openEdit(h)} 
                       className="h-12 w-12 rounded-2xl bg-white text-charcoal hover:bg-gold hover:text-charcoal transition-all shadow-xl"
                    >
                      <Pencil size={18} />
                    </Button>
                    <Button 
                       size="icon" 
                       onClick={() => handleDelete(h._id)} 
                       className="h-12 w-12 rounded-2xl bg-white text-destructive hover:bg-destructive hover:text-white transition-all shadow-xl"
                    >
                      <Trash2 size={18} />
                    </Button>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={10} className="text-gold fill-gold" />
                    ))}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-charcoal mb-4 line-clamp-1">{h.name}</h3>
                  <p className="text-charcoal/40 text-sm font-body leading-relaxed mb-6 line-clamp-2">{h.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-muted">
                    <div className="flex items-center gap-2 text-charcoal/60">
                      <Phone size={14} className="text-gold" />
                      <span className="text-[10px] font-bold tracking-wider uppercase truncate">{h.phone || "No contact"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-charcoal/60 justify-end">
                      <IndianRupee size={14} className="text-gold" />
                      <span className="text-[10px] font-black text-charcoal uppercase tracking-widest">From ₹{h.startingPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {hotelsList.length === 0 && !loading && (
          <div className="flex flex-col items-center justify-center py-32 bg-muted/20 border-2 border-dashed border-muted rounded-[3rem]">
            <div className="p-8 rounded-full bg-gold/5 mb-6 text-gold/20">
              <Globe size={100} strokeWidth={0.5} />
            </div>
            <h2 className="text-2xl font-display font-bold text-charcoal/50 mb-2">No Properties Established</h2>
            <p className="text-charcoal/30 text-center max-w-sm mb-8">Begin your luxury empire by establishing your first property portfolio.</p>
            <Button onClick={openAdd} className="bg-gold text-charcoal hover:bg-gold-dark font-bold rounded-full px-8 h-12 shadow-xl shadow-gold/20">
              Establish First Property
            </Button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-40">
            <Loader2 className="h-12 w-12 animate-spin text-gold mb-4" />
            <span className="text-charcoal/30 font-display text-lg tracking-widest uppercase animate-pulse">Synchronizing Portfolio</span>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default HotelsManagement;
