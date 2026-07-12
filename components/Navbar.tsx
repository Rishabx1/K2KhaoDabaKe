"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Search } from 'lucide-react';

interface NavbarProps {
  activePage: 'home' | 'menu' | 'about' | 'order';
}

export default function Navbar({ activePage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/', id: 'home' },
    { name: 'Menu', href: '/menu', id: 'menu' },
    { name: 'About', href: '/about', id: 'about' },
    { name: 'Order Online', href: '/order', id: 'order' },
  ];

  const getLinkClass = (id: string) => {
    if (activePage === id) {
      return "text-primary border-b-2 border-primary pb-1 font-bold text-body-md font-body-md transition-all";
    }
    return "text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md";
  };

  return (
    <header className="docked full-width top-0 sticky z-50 bg-surface-container/90 backdrop-blur-md border-b border-outline-variant shadow-md">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 w-full max-w-container-max mx-auto">
        {/* Logo */}
        <Link href="/" className="text-headline-md font-display-lg font-bold text-primary hover:opacity-90 transition-opacity">
          K2 Khao Daba Ke
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link key={link.id} href={link.href} className={getLinkClass(link.id)}>
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          {activePage === 'home' && (
            <button className="material-symbols-outlined text-primary p-2 hover:bg-surface-container-high rounded-full transition-all duration-300">
              search
            </button>
          )}
          <Link
            href="/order"
            className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-bold scale-95 active:scale-90 transition-transform hover:brightness-110 flex items-center justify-center"
          >
            Order Now
          </Link>
        </div>

        {/* Mobile Navigation Toggle and Action */}
        <div className="flex md:hidden items-center gap-2">
          {activePage === 'home' && (
            <button className="material-symbols-outlined text-primary p-2 hover:bg-surface-container-high rounded-full transition-all">
              search
            </button>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-primary p-2 hover:bg-surface-container-high rounded-full transition-all focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden glass-panel border-b border-outline-variant absolute top-full left-0 w-full z-40 transition-all duration-300 ease-in-out">
          <nav className="flex flex-col p-6 gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-lg py-2 ${
                  activePage === link.id
                    ? 'text-primary font-bold border-l-4 border-primary pl-3'
                    : 'text-on-surface-variant hover:text-primary pl-3'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-outline-variant/30 flex flex-col gap-4">
              <Link
                href="/order"
                onClick={() => setIsOpen(false)}
                className="bg-primary-container text-on-primary-container py-3 rounded-xl font-bold transition-transform active:scale-95 text-center flex items-center justify-center gap-2 shadow-lg"
              >
                Order Now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
