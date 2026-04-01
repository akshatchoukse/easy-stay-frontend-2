import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Hotel, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const success = await login(email, password);
      if (success) {
        toast.success("Login successful!");
        navigate("/dashboard");
      } else {
        toast.error("Invalid credentials");
      }
    } catch (error) {
      toast.error("An error occurred during login");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-charcoal flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-gold blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-gold blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="h-20 w-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6 border border-gold/20"
          >
            <Hotel className="h-10 w-10 text-gold" />
          </motion.div>
          <h1 className="font-display text-4xl font-bold text-ivory mb-2">Staff Login</h1>
          <p className="text-ivory/60 font-body text-sm">Access your hotel management dashboard</p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-ivory rounded-xl p-8 shadow-2xl space-y-6"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-charcoal font-semibold">Email</Label>
              <Input 
                id="email" 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                placeholder="admin@hotels.com" 
                required 
                className="bg-white border-muted focus:border-gold focus:ring-gold h-12"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" university-font-semibold className="text-charcoal font-semibold">Password</Label>
              </div>
              <Input 
                id="password" 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="••••••••" 
                required 
                className="bg-white border-muted focus:border-gold focus:ring-gold h-12"
              />
            </div>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-gold text-charcoal hover:bg-gold-dark font-display text-lg font-bold h-12 transition-all duration-300 shadow-lg shadow-gold/20"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  <Lock className="h-5 w-5 mr-2" /> Sign In
                </>
              )}
            </Button>
          </form>

          <div className="pt-4 border-t border-muted">
            <p className="text-charcoal/50 text-xs font-semibold mb-3 uppercase tracking-wider text-center">Demo Credentials</p>
            <div className="grid grid-cols-2 gap-3 text-[10px] text-charcoal/70">
              <div className="bg-muted/30 p-2 rounded">
                <span className="font-bold block text-gold-dark">Admin</span>
                admin@hotels.com / admin123
              </div>
              <div className="bg-muted/30 p-2 rounded">
                <span className="font-bold block text-gold-dark">Manager</span>
                manager@hotels.com / manager123
              </div>
            </div>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8 text-ivory/40 text-sm"
        >
          © 2026 Elevate Stay Nexus. All rights reserved.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;
