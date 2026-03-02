import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-foreground text-background" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-1">
            <span className="font-display text-2xl tracking-luxe">LIORZA</span>
            <p className="mt-4 text-sm text-background/60 font-light leading-relaxed">
              Crafting extraordinary fragrances for the discerning. Each scent tells a story of artistry and passion.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-luxe uppercase mb-6">Shop</h4>
            <ul className="space-y-3">
              {["Collection", "New Arrivals", "Best Sellers", "Gift Sets"].map(item => (
                <li key={item}>
                  <Link href="/collection">
                    <span className="text-sm text-background/60 font-light cursor-pointer transition-colors" data-testid={`footer-link-${item.toLowerCase().replace(' ', '-')}`}>
                      {item}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-luxe uppercase mb-6">About</h4>
            <ul className="space-y-3">
              {["Our Story", "Craftsmanship", "Sustainability", "Press"].map(item => (
                <li key={item}>
                  <Link href="/about">
                    <span className="text-sm text-background/60 font-light cursor-pointer transition-colors" data-testid={`footer-link-${item.toLowerCase().replace(' ', '-')}`}>
                      {item}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-luxe uppercase mb-6">Contact</h4>
            <ul className="space-y-3">
              <li className="text-sm text-background/60 font-light">contact@liorza.com</li>
              <li className="text-sm text-background/60 font-light">+1 (800) LIORZA</li>
              <li className="text-sm text-background/60 font-light">Paris | Beirut | Muscat</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-background/40 font-light">
            &copy; {new Date().getFullYear()} LIORZA. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service", "Shipping"].map(item => (
              <span key={item} className="text-xs text-background/40 font-light cursor-pointer">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
