import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Service", href: "/service" },
  { label: "News", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="page-container py-14 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          <div>
            <h3 className="text-xl font-black mb-3">Angel&apos;s World</h3>
            <p className="text-white/75 text-[15px] leading-relaxed">International Academy focused on academic excellence and holistic growth.</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3">Quick Links</h4>
            <ul className="space-y-2.5 text-white/75 text-sm">
              {links.map((link) => (
                <li key={link.href}><Link href={link.href} className="hover:text-aqua transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3">Contact</h4>
            <ul className="space-y-2.5 text-white/75 text-sm">
              <li>Kathmandu, Nepal</li>
              <li>+977-01-1234567</li>
              <li>info@awia.edu.np</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3">Hours</h4>
            <p className="text-white/75 text-sm">Sunday – Friday</p>
            <p className="text-white/75 text-sm">7:00 AM – 4:00 PM</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="page-container py-4 text-center text-white/65 text-sm">© 2026 Angel&apos;s World International Academy. All rights reserved.</div>
      </div>
    </footer>
  );
}
