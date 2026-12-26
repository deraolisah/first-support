import React from 'react';
import { ArrowUpRight, Menu } from "lucide-react";

const Header = () => {

  return (
    <nav className="flex h-20 items-center justify-between border-b border-line">
        <a href="/" aria-label="First Ring Support home" className="flex items-center gap-2 font-semibold text-navy no-underline">
            <img src="/first-ring-logo.webp" alt="" className="h-10 w-10 rounded-lg" />
            <span className="font-display text-base">
            First Ring <b>Support</b>
            </span>
        </a>

        <div className="flex items-center gap-4 max-md:hidden">
            <a className="text-sm text-ink no-underline" href="#product">Product</a>
            <a className="text-sm text-ink no-underline" href="#how-it-works">How it works</a>
            <a className="text-sm text-ink no-underline" href="#integrations">Integrations</a>
            <a className="text-sm text-ink no-underline" href="#pricing">Pricing</a>
        </div>

        <div className="md:flex items-center gap-5 hidden">
            <a className="text-sm text-ink no-underline" href="/login">Log in</a>
            <a href="/register" className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm font-bold text-white no-underline">
            Get started <ArrowUpRight size={16} />
            </a>
        </div>

        <button className="hidden border-0 bg-transparent text-navy max-md:block" aria-label="Open menu">
            <Menu />
        </button>
    </nav>
  )
}

export default Header;