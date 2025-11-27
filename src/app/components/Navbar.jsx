"use client";

import { useState, useContext } from "react";
import Link from "next/link";
import { Menu, X, LogOut } from "lucide-react";
import { Data } from "../context/contextfile";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { data, setdata } = useContext(Data);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/Logout", { method: "POST" });
      await res.json();

      setdata(null); // context se user hatao
      setOpen(false); // mobile menu close
      router.push("/"); // home page par bhejo
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="w-full bg-black text-white shadow-md">
      <div className="flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          MyLogo
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-lg font-medium">

          <li><Link href="/pages/order" className="hover:text-yellow-400">Orders</Link></li>

          <li><Link href="/pages/userDeatils" className="hover:text-yellow-400">User Details</Link></li>

          <li><Link href="/pages/Contact" className="hover:text-yellow-400">Contact Us</Link></li>

          {!data ? (
            <>
              <li><Link href="/pages/Login" className="hover:text-yellow-400">Login</Link></li>
              <li><Link href="/pages/Signup" className="hover:text-yellow-400">Signup</Link></li>
            </>
          ) : (
            <li
              onClick={handleLogout}
              className="flex items-center gap-1 cursor-pointer hover:text-red-500"
            >
              <LogOut size={18} /> Logout
            </li>
          )}

        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <ul className="md:hidden bg-black border-t border-gray-700 px-6 py-4 flex flex-col gap-6 text-lg">

          <li><Link href="/pages/order" onClick={() => setOpen(false)}>Orders</Link></li>

          <li><Link href="/pages/userDeatils" onClick={() => setOpen(false)}>User Details</Link></li>

          <li><Link href="/pages/Contact" onClick={() => setOpen(false)}>Contact Us</Link></li>

          {!data ? (
            <>
              <li><Link href="/pages/Login" onClick={() => setOpen(false)}>Login</Link></li>
              <li><Link href="/pages/Signup" onClick={() => setOpen(false)}>Signup</Link></li>
            </>
          ) : (
            <li
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-400 cursor-pointer"
            >
              <LogOut size={20} /> Logout
            </li>
          )}

        </ul>
      )}
    </nav>
  );
}
