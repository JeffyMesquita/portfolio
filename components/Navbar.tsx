'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useState } from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { RiCloseLine } from 'react-icons/ri';

const navigation = [
  { href: '/servicos', label: 'Serviços' },
  { href: '/#servicos', label: 'Stack' },
  { href: '/#ferramentas', label: 'Ferramentas' },
  { href: '/#projetos', label: 'Projetos' },
  { href: '/#contato', label: 'Contato' },
];

export function Navbar() {
  const [showNavbar, setShowNavbar] = useState(false);

  return (
    <header className="mx-auto w-10/12 pt-4">
      <div className="flex w-full flex-nowrap items-center justify-between border-b-[1px] border-neutral-500 pb-3">
        <div className="inline-block text-xl font-bold sm:text-3xl">
          <Link href="/" className="inline-block" aria-label="Página inicial">
            Jeferson Mesquita
          </Link>
        </div>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={showNavbar}
          aria-label={showNavbar ? 'Fechar menu' : 'Abrir menu'}
          className="text-white hover:cursor-pointer md:hidden"
          onClick={() => setShowNavbar((current) => !current)}
          type="button"
        >
          {showNavbar ? (
            <RiCloseLine size={24} aria-hidden />
          ) : (
            <GiHamburgerMenu size={24} aria-hidden />
          )}
        </button>

        <nav aria-label="Navegação principal" className="max-md:hidden">
          <ul className="flex items-center justify-between">
            {navigation.map((item) => (
              <li
                className="mx-1 rounded py-1 transition delay-100 duration-300 ease-in hover:bg-neutral-700"
                key={item.href}
              >
                <Link href={item.href} className="px-2 hover:cursor-pointer">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <nav
        aria-label="Navegação principal no celular"
        className="h-auto w-full md:hidden"
        id="mobile-navigation"
      >
        <ul
          className={cn(
            'flex h-0 w-full flex-col overflow-hidden transition duration-300',
            {
              'hidden h-0': !showNavbar,
              'h-48': showNavbar,
            },
          )}
        >
          {navigation.map((item) => (
            <li
              className="w-full rounded px-4 py-1 transition delay-100 duration-300 ease-in hover:bg-neutral-700"
              key={item.href}
            >
              <Link
                href={item.href}
                className="block hover:cursor-pointer"
                onClick={() => setShowNavbar(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
