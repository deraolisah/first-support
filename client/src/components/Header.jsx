import React from 'react';
import { ArrowUpRight, Menu } from "lucide-react";
import { Link } from 'react-router-dom';

const Header = () => {

  return (
    <nav className="flex h-20 items-center justify-between border-b border-line">
        <Link to="/" aria-label="First Ring Support home" className="flex items-center gap-2 font-semibold text-navy no-underline">
            <img src="/first-ring-logo.webp" alt="" className="h-10 w-10 rounded-lg" />
            <span className="font-display text-base">
            First Ring <b>Support</b>
            </span>
        </Link>

        <div className="flex items-center gap-4 max-md:hidden">
            <Link to="#product" className="text-sm text-ink no-underline">Product</Link>
            <Link to="#how-it-works" className="text-sm text-ink no-underline">How it works</Link>
            <Link to="#services" className="text-sm text-ink no-underline">Services</Link>
            <Link to="#pricing" className="text-sm text-ink no-underline">Pricing</Link>
        </div>

        <div className="md:flex items-center gap-5 hidden">
            <Link to="/login" className="text-sm text-ink no-underline">Log in</Link>
            <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm font-bold text-white no-underline">
                Get started 
                <ArrowUpRight size={16} />
            </Link>
        </div>

        <button onClick={() => { console.log("Menu was clicked"); }} className="hidden border-0 bg-transparent text-navy max-md:block" aria-label="Open menu">
            <Menu />
        </button>
    </nav>
  )
}

export default Header;