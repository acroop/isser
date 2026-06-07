import { Link, NavLink } from "react-router";
import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import logoAsset from "../../assets/Logo.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/causes", label: "Causes" },
  { to: "/membership", label: "Membership" },
  { to: "/forms", label: "Forms" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-background/85 border-b border-border">
      <div className="container-page flex items-center justify-between h-18 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoAsset} alt="ISSER International logo" className="h-11 w-11 rounded-full ring-1 ring-border bg-white object-contain" />
          <div className="leading-tight">
            <div className="font-display font-extrabold text-foreground text-base sm:text-lg">ISSER International</div>
            <div className="text-[11px] sm:text-xs text-muted-foreground">Education, Health and Dignity for All</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <NavLink
              to={n.to}
              className={({ isActive }) =>
                isActive
                  ? "px-3 py-2 text-sm font-semibold text-primary rounded-md bg-brand-blue-soft"
                  : "px-3 py-2 text-sm font-medium text-foreground/80 rounded-md hover:text-foreground hover:bg-muted transition"
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/donate"
            className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-soft)] bg-[image:var(--gradient-warm)] hover:brightness-110 transition"
          >
            <Heart className="h-4 w-4 fill-white" /> Donate
          </Link>
          <button
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-border"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-page py-3 flex flex-col">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2.5 text-sm font-medium text-foreground/90">
                {n.label}
              </Link>
            ))}
            <Link to="/donate" onClick={() => setOpen(false)} className="mt-2 inline-flex justify-center rounded-full px-5 py-3 text-sm font-semibold text-white bg-[image:var(--gradient-warm)]">
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
