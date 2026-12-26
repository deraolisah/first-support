import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronRight, Menu, X } from "lucide-react";
import { Link } from 'react-router-dom';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    // useEffect(() => {
    //     if (menuOpen) {
    //         document.body.style.overflow = "hidden";
    //     } else if (!menuOpen) {
    //         document.body.style.overflow = "auto";
    //     }
    // }, [menuOpen]);

  return (
    <>
        <nav className={`container flex h-18 items-center justify-between bg-white z-20 border-b border-line ${menuOpen ? "fixed top-0" : "relative"}`}>
            <Link to="/" aria-label="First Ring Support home" className="flex items-center gap-2 font-semibold text-navy">
                <img src="/first-ring-logo.webp" alt="" className="h-10 w-10 rounded-lg" />
                <span className="font-display text-base font-bold tracking-tight">
                    First Ring Support
                </span>
            </Link>

            <div className="flex items-center gap-4 max-md:hidden text-sm text-ink">
                <Link to="/about">About</Link>
                <a href="/#how-it-works">How it works</a>
                <Link to="/#services">Services</Link>
                <Link to="/pricing">Pricing</Link>
            </div>

            <div className="md:flex items-center gap-5 hidden">
                <Link to="/login" className="text-sm text-ink font-medium">Log in</Link>
                <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-yellow px-4 py-3 text-sm font-bold">
                    Get started 
                    <ArrowUpRight size={16} />
                </Link>
            </div>

            <button onClick={() => { setMenuOpen(prev => !prev); }} className="hidden border-0 bg-transparent text-navy max-md:block cursor-pointer" aria-label="Open menu">
                {menuOpen ? <X onClick={() =>{ scrollTo(0,0); }} /> : <Menu /> }
            </button>

        </nav>

        {menuOpen && (
            <div className="md:hidden w-full h-full flex flex-col gap-4 text-lg fixed z-100 top-18 left-0 bg-white overflow-y-auto container py-4">
                <Link onClick={() => {setMenuOpen(false)}} to="/about" className='flex items-center justify-between gap-2 py-2'>
                    About
                    <ChevronRight size={16} />
                </Link>
                <a onClick={() => {setMenuOpen(false)}} href="/#how-it-works" className='flex items-center justify-between gap-2 py-2'>
                    How it works
                    <ChevronRight size={16} />
                </a>
                <Link onClick={() => {setMenuOpen(false)}} to="/#services" className='flex items-center justify-between gap-2 py-2'>
                    Services
                    <ChevronRight size={16} />
                </Link>
                <Link onClick={() => {setMenuOpen(false)}} to="/pricing" className='flex items-center justify-between gap-2 py-2'>
                    Pricing
                    <ChevronRight size={16} />
                </Link>
            </div>
        )}
    </>
  )
}

export default Header;