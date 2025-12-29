import React, { useState } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { useAuth } from "./AuthProvider";
import { Menu} from "lucide-react";
import { X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      navigate("/login");
      setDropdown(false);
    } catch (err) {
      console.error("Logout failed", err);
      toast.error("Logout failed!");
    }
  };

  return (
    <nav  className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
        {/*desktop*/}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="text-2xl font-bold text-blue-600">Fitcipline</Link>

        <div className="hidden md:flex items-center gap-6 font-medium">
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/workouts">Workouts</Link>
          <Link to="/analytics">Analytics</Link>

          {!user ? (
            <>
              <button to="/login" className="bg-blue-400 btn btn-primary">Login</button>
              <button to="/register" className="bg-blue-400 btn btn-primary">Register</button>
            </>
          ) : (
            <div className="relative">
               <button onClick={()=>setDropdown(!dropdown)}> 
                <img src={user.photoURL || "default-profile.png"} alt="profile" className="w-8 h-8 rounded-full object-cover">
                </img>
                <span>{user.displayName|| "user"}</span>
               </button>
               {dropdown &&(
                <div>
                    <Link>MyProfile</Link>
                    <Link>charts</Link>
                    <button onClick={handleLogout}>Logout</button>
                </div>
               )}
            </div>
          )}
        </div>
        {/*mobile menu*/}
        <button className="md:hidden" onClick={()=>setOpen(!open)}>
           {open?<X size={28}></X>: <Menu size={28}></Menu>}
        </button>
      </div>
      {/*mobile*/}
      {open &&(
        <div className="md:hidden bg-white shadow-lg flex flex-col py-4 px-4 gap-4 text-lg font-medium">
          <Link to="/" onClick={()=>setOpen(false)}>Home</Link>
          <Link to="/features" onClick={()=>setOpen(false)}>Features</Link>
          <Link to="/workouts" onClick={()=>setOpen(false)}>Workouts</Link>
          <Link to="/analytics" onClick={()=>setOpen(false)}>Analytics</Link>
          {!user?(
            <>
            <Link to="/login" onClick={()=>setOpen(false)} className="bg-blue-400 btn btn-primary">Login</Link>
            <Link to="/" onClick={()=>setOpen(false)} className="bg-blue-400 btn btn-primary">Register</Link>
            </>
          ):(
            <>
            <Link to="/login" onClick={()=>setOpen(false)}>Myprofile</Link>
            <Link to="/" onClick={()=>setOpen(false)}>Chart</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
