import { Link } from "wouter";
import { Package, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { useState } from "react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-lg -ml-2">
            <Package className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold font-serif">SmartSlot</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-home">
              Home
            </Link>
            <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-dashboard">
              Dashboard
            </Link>
            <Link href="/schedule" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-schedule">
              Schedule Delivery
            </Link>
            <Link href="/agent" className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-agent">
              Agent Portal
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="hidden md:flex items-center gap-2">
              <Button variant="ghost" data-testid="button-login">Login</Button>
              <Button data-testid="button-signup">Sign Up</Button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="px-4 py-4 space-y-3">
            <Link href="/" className="block text-sm font-medium py-2" data-testid="link-mobile-home">
              Home
            </Link>
            <Link href="/dashboard" className="block text-sm font-medium py-2" data-testid="link-mobile-dashboard">
              Dashboard
            </Link>
            <Link href="/schedule" className="block text-sm font-medium py-2" data-testid="link-mobile-schedule">
              Schedule Delivery
            </Link>
            <Link href="/agent" className="block text-sm font-medium py-2" data-testid="link-mobile-agent">
              Agent Portal
            </Link>
            <div className="pt-3 space-y-2">
              <Button variant="ghost" className="w-full" data-testid="button-mobile-login">Login</Button>
              <Button className="w-full" data-testid="button-mobile-signup">Sign Up</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
