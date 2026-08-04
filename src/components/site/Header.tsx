import { Link, NavLink } from "react-router";
import { useState } from "react";
import { Menu, X, Heart, ChevronDown } from "lucide-react";
import logoAsset from "../../assets/Logo.png";
import logoAsset2 from "../../assets/Logo2.jpeg";


const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/causes", label: "Causes" },
  { to: "/membership", label: "Membership" },
  { to: "/forms", label: "Forms" },
  {
    label: "Media",
    children: [
      { to: "/gallery", label: "Gallery" },
      { to: "/events", label: "Recent Events" },
      { to: "/archives", label: "Archives" },
      { to: "/awards", label: "Awards & Honors" },
    ],
  },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/85 border-b border-border">




      <div className="hidden lg:block border-b border-border">
        <div className="container-page grid grid-cols-[80px_1fr_120px] items-center py-3">

          <Link to="/" className="flex justify-center">
            <img
              src={logoAsset}
              alt="ISSER Logo"
              className="h-16 w-16 rounded-full object-contain bg-white"
            />
          </Link>

          <div className="px-4">

            <h1 className="text-3xl font-bold uppercase tracking-wide">
              International Society of Skill Education & Research (ISSER)
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Education • Health • Skill Development • Dignity for All
            </p>

          </div>

          {/* Future Logo */}
          <div className="w-24 h-16">

            <img
              src={logoAsset2}
              alt="ISSER Logo"
              className="h-16 w-16 rounded-full object-contain bg-white"
            />
          </div>

        </div>
      </div>

      {/* ================= MOBILE HEADER ================= */}

      <div className="lg:hidden border-b border-border bg-background">

        <div className="container-page flex items-center justify-between py-3">

          <Link to="/" className="flex items-center gap-3">

            <img
              src={logoAsset}
              alt="ISSER Logo"
              className="h-12 w-12 rounded-full object-contain bg-white"
            />

            <div>

              <h2 className="text-lg font-bold leading-tight">
                ISSER International
              </h2>

              <p className="text-xs text-muted-foreground">
                Education • Health • Skill Development
              </p>

            </div>

          </Link>

          <button
            className="h-10 w-10 rounded-md border border-border flex items-center justify-center"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

        </div>

      </div>


      <div className="hidden lg:block border-b border-border bg-background">

        <div className="container-page flex items-center justify-between h-16">

          <nav className="flex items-center gap-2">
            {NAV.map((n) => {
              if ("children" in n) {
                return (
                  <div key={n.label} className="relative group">
                    <button
                      onClick={() => setMediaOpen((v) => !v)}
                      className="flex items-center gap-1 px-4 py-2 rounded-md text-foreground/80 font-medium hover:bg-muted transition">
                      {n.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${mediaOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    <div
                      className={`absolute left-0 mt-2 bg-white rounded-xl shadow-lg border
  min-w-[220px] overflow-hidden z-50 transition-all duration-200
  ${mediaOpen
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0"
                        }`}
                    >

                      {n.children?.map((item) => (
                        <Link
                        onClick={() => setMediaOpen(false)}
                          key={item.to}
                          to={item.to}
                          className="block px-5 py-3 hover:bg-gray-100"
                        >
                          {item.label}
                        </Link>
                      ))}

                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={n.to}
                  to={n.to}
                  className={({ isActive }) =>
                    isActive
                      ? "px-4 py-2 rounded-md bg-brand-blue-soft text-primary font-semibold"
                      : "px-4 py-2 rounded-md text-foreground/80 font-medium hover:bg-muted transition"
                  }
                >
                  {n.label}
                </NavLink>
              );
            })}
          </nav>

          <Link
            to="/donate"
            className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-warm)] px-6 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition"
          >
            <Heart className="h-4 w-4 fill-white" />
            Donate
          </Link>

        </div>

      </div>

      {open && (
        <div className="lg:hidden bg-background border-t border-border shadow-lg">

          <div className="container-page py-4">

            <nav className="flex flex-col">

              {NAV.map((n) => {
                if ("children" in n) {
                  return (
                    <div key={n.label} className="border-b border-border">

                      <div className="py-3 font-medium">
                        {n.label}
                      </div>

                      <div className="pl-4 pb-3 flex flex-col">

                        {n.children?.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setOpen(false)}
                            className="py-2 text-sm text-muted-foreground"
                          >
                            {item.label}
                          </Link>
                        ))}

                      </div>

                    </div>
                  );
                }

                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="py-3 border-b border-border text-foreground font-medium"
                  >
                    {n.label}
                  </Link>
                );
              })}

            </nav>

            <Link
              to="/donate"
              onClick={() => setOpen(false)}
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[image:var(--gradient-warm)] py-3 font-semibold text-white"
            >
              <Heart className="h-4 w-4 fill-white" />
              Donate Now
            </Link>

          </div>

        </div>
      )}
    </header>
  );
} 