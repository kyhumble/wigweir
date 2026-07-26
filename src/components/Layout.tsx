import { Outlet, NavLink } from 'react-router-dom';
import { ShoppingBag, Camera, GraduationCap, Users, Store, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/', label: 'Shop', icon: ShoppingBag },
  { to: '/try-on', label: 'Try-On', icon: Camera },
  { to: '/school', label: 'Wig School', icon: GraduationCap },
  { to: '/community', label: 'Community', icon: Users },
  { to: '/seller', label: 'Seller Hub', icon: Store },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-cream">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-charcoal/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-semibold tracking-tight text-cream group-hover:text-rose transition-colors">
                Wig<span className="text-rose">Weir</span>
              </span>
            </NavLink>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-charcoal-light text-rose'
                        : 'text-cream-muted hover:text-cream hover:bg-charcoal-light/60'
                    }`
                  }
                >
                  <Icon size={16} />
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg text-cream-muted hover:text-cream hover:bg-charcoal-light"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-charcoal-light">
            <nav className="flex flex-col p-3 gap-1">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                      isActive
                        ? 'bg-charcoal text-rose'
                        : 'text-cream-muted hover:text-cream hover:bg-charcoal/50'
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-cream-muted">
          <p>© 2026 WigWeir. Luxury wigs, education & community.</p>
        </div>
      </footer>
    </div>
  );
}
