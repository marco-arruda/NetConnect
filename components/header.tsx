"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full bg-primary text-primary-foreground z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          <Link href="/" className="flex items-center">
            <Image
              src="/netconnect-logo-clean.png"
              alt="NetConnect Logo"
              width={120}
              height={40}
              className="h-10 w-auto"
            />
          </Link>

          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-accent transition-colors">
              Início
            </Link>
            <Link href="/quem-somos" className="hover:text-accent transition-colors">
              Quem Somos
            </Link>
            <Link href="/planos" className="hover:text-accent transition-colors">
              Planos
            </Link>
            <Link href="/contatos" className="hover:text-accent transition-colors">
              Contatos
            </Link>
          </nav>

          
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span className="text-sm">(11) 9999-9999</span>
            </div>
            <Button variant="secondary" size="sm">
              Contratar Agora
            </Button>
          </div>

          
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-primary-foreground/20">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="hover:text-accent transition-colors">
                Início
              </Link>
              <Link href="/quem-somos" className="hover:text-accent transition-colors">
                Quem Somos
              </Link>
              <Link href="/planos" className="hover:text-accent transition-colors">
                Planos
              </Link>
              <Link href="/contatos" className="hover:text-accent transition-colors">
                Contatos
              </Link>
              <div className="flex items-center space-x-2 pt-2">
                <Phone className="h-4 w-4" />
                <span className="text-sm">(11) 9999-9999</span>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
