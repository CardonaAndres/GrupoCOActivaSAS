'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Building2, ChevronDown, Menu, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { AnnouncementBar } from './AnnouncementBar';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/nuestros-servicios/cobro-de-cartera', label: 'Cobro de cartera' },
  {
    href: '/nuestros-servicios/investigacion-deudores-y-clientes',
    label: 'Investigación de deudores',
  },
  { href: '/casos-de-exito', label: 'Casos de éxito' },
];

const companyLinks = [
  {
    href: '/quienes-somos-grupo-coactiva',
    label: 'Nosotros',
    description: 'Conoce nuestro equipo, trayectoria y metodología',
    icon: Building2,
  },
  {
    href: '/blog-grupo-coactiva',
    label: 'Blog',
    description: 'Guías jurídicas y artículos sobre recuperación de cartera',
    icon: BookOpen,
  },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [isMobileCompanyOpen, setIsMobileCompanyOpen] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCompanyOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCompanyOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <AnnouncementBar />
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-md py-3'
            : 'bg-white/95 backdrop-blur-sm py-4'
        }`}
      >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 group shrink-0"
            aria-label="Grupo Coactiva SAS - Inicio"
          >
            <Image
              src='/imgs/logos/logo-full.png'
              alt='Grupo Coactiva SAS | Casa de cobranza en Medellín y Bogotá'
              width={140}
              height={40}
              className="w-25 sm:w-30 md:w-32.5 h-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm xl:text-base text-gray-700 hover:text-cyan-600 font-medium transition-colors duration-200 relative group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-700 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}

            {/* Empresa Dropdown (Nosotros & Blog) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setIsCompanyOpen(true)}
              onMouseLeave={() => setIsCompanyOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsCompanyOpen((prev) => !prev)}
                aria-expanded={isCompanyOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 text-sm xl:text-base text-gray-700 hover:text-cyan-600 font-medium transition-colors duration-200 relative group cursor-pointer py-1 whitespace-nowrap"
              >
                Empresa
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isCompanyOpen ? 'rotate-180 text-cyan-700' : ''
                  }`}
                />
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-700 group-hover:w-full transition-all duration-300"></span>
              </button>

              <div
                role="menu"
                className={`absolute right-0 xl:left-0 top-full pt-2 w-72 transition-all duration-200 ${
                  isCompanyOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                }`}
              >
                <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-2 space-y-1">
                  {companyLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setIsCompanyOpen(false)}
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-cyan-50 transition-colors group"
                      >
                        <div className="w-9 h-9 rounded-lg bg-cyan-100 text-cyan-700 group-hover:bg-cyan-700 group-hover:text-white flex items-center justify-center shrink-0 transition-colors mt-0.5">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="block text-sm font-semibold text-gray-900 group-hover:text-cyan-800">
                            {item.label}
                          </span>
                          <span className="block text-xs text-gray-500 mt-0.5 leading-snug">
                            {item.description}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Contact & CTA Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/comunicate-con-grupo-coactiva"
              className="border border-cyan-700 text-cyan-700 hover:bg-cyan-50 px-4 py-2 rounded-lg text-sm xl:text-base font-medium transition-all duration-200 whitespace-nowrap"
            >
              Contáctanos
            </Link>
            <Link
              href="/comunicate-con-grupo-coactiva"
              className="bg-cyan-700 hover:bg-cyan-600 text-white px-5 py-2.5 rounded-lg text-sm xl:text-base font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              Solicitar Consulta
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-cyan-600 transition-colors"
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-[40rem] opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-2 border-t border-gray-200">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-gray-700 hover:text-cyan-600 font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Empresa Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setIsMobileCompanyOpen((prev) => !prev)}
                aria-expanded={isMobileCompanyOpen}
                className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-cyan-600 font-medium transition-colors"
              >
                <span>Empresa</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isMobileCompanyOpen ? 'rotate-180 text-cyan-700' : ''
                  }`}
                />
              </button>
              {isMobileCompanyOpen && (
                <div className="pl-3 mt-1 mb-2 space-y-1 border-l-2 border-cyan-100">
                  {companyLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-2 pl-3 text-sm text-gray-600 hover:text-cyan-700 font-medium transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 space-y-3 border-t border-gray-200">
              <Link
                href="/comunicate-con-grupo-coactiva"
                className="block w-full border border-cyan-700 text-cyan-700 hover:bg-cyan-50 text-center px-6 py-3 rounded-lg font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contáctanos
              </Link>
              <Link
                href="/comunicate-con-grupo-coactiva"
                className="block w-full bg-cyan-700 hover:bg-cyan-600 text-white text-center px-6 py-3 rounded-lg font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Solicitar Consulta
              </Link>
            </div>
          </div>
        </div>
      </div>
      </nav>
    </header>
  );
};
