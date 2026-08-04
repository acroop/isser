import { Link } from "react-router";
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";
// import logoAsset from "../assets/logo.png";
import logoAsset from "../../assets/Logo.png"

export function Footer() {
  return (
    <footer className="mt-24 bg-[oklch(0.18_0.04_250)] text-[oklch(0.9_0.01_250)]">
      <div className="container-page py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logoAsset} alt="ISSER" className="h-12 w-12 rounded-full bg-white p-1" />
            <div>
              <div className="font-display font-extrabold text-white text-lg">ISSER International</div>
              <div className="text-xs text-white/70">Education, Health and Dignity for All</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70 max-w-md">
            International Society for Skill Education and Research — a social welfare organization
            working on education, healthcare, child welfare, women's empowerment and community development.
          </p>
          <form className="mt-6 flex gap-2 max-w-sm" onSubmit={(e) => e.preventDefault()}>
            <input type="email" required placeholder="Your email"
              className="flex-1 rounded-md bg-white/10 border border-white/15 px-3 py-2.5 text-sm placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-brand-orange" />
            <button className="rounded-md bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110">Subscribe</button>
          </form>
        </div>

        <FooterCol title="Explore" links={[["About","/about"],["Programs","/programs"],["Membership","/membership"],["Gallery","/gallery"]]} />
        <FooterCol title="Get Involved" links={[["Donate","/donate"],["Causes","/causes"],["Forms","/forms"],["Contact","/contact"]]} />
        <div>
          <h4 className="font-display font-bold text-white">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-brand-orange" /> Sayak Bhavan, Saharpur (Vidyasagar Lane), P.O: Jugberia, Kolkata-700110 </li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-brand-orange" /> +91 98045 75365</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-brand-orange" /> isserkolkata@gmail.com,</li>
          </ul>
          <div className="mt-5 flex gap-2">
            {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="h-9 w-9 grid place-items-center rounded-full bg-white/10 hover:bg-brand-orange transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-5 flex flex-col sm:flex-row gap-2 items-center justify-between text-xs text-white/60">
          <p>© {new Date().getFullYear()} ISSER International. All rights reserved.</p>
          <p>Registered Indian NGO · 80G Tax Benefits Available</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string,string][] }) {
  return (
    <div>
      <h4 className="font-display font-bold text-white">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map(([label, to]) => (
          <li key={to}><Link to={to} className="text-white/75 hover:text-brand-orange transition">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
