const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "GDPR", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border/35 pt-14 pb-10">
      <div className="container-main">
        <div className="mb-14 grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold/25 bg-gold/10">
                <span className="font-serif text-xs font-bold text-gold">LR</span>
              </div>
              <span className="text-[15px] font-medium tracking-tight text-primary">
                Lowkey<span className="text-gold">-Reach</span>
              </span>
            </div>
            <p className="max-w-[240px] text-sm leading-relaxed text-muted">
              Thoughtful outbound that sounds human, scales cleanly, and protects trust.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-secondary transition-colors duration-200 hover:text-gold">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/30 pt-7 md:flex-row">
          <p className="text-[11px] tracking-wide text-muted">
            &copy; {new Date().getFullYear()} Lowkey-Reach. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Twitter", "LinkedIn", "GitHub"].map((social) => (
              <a key={social} href="#" className="text-[11px] tracking-wide text-muted transition-colors duration-200 hover:text-gold">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
