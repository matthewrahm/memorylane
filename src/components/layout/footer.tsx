import { BUSINESS_NAME, NAV_LINKS, OFFER_HREF } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-dark py-12 text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <span className="font-display text-lg font-bold text-white">
              {BUSINESS_NAME}
            </span>
            <p className="mt-3 text-sm leading-relaxed">
              We buy Pokémon cards, sports cards, and collectibles for cash.
              Collections purchased locally and nationwide.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={OFFER_HREF}
                className="text-sm transition-colors hover:text-white"
              >
                Get Your Offer
              </a>
            </nav>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              What We Buy
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li>Pokémon Cards</li>
              <li>Sports Cards</li>
              <li>Trading Card Collections</li>
              <li>Sports Memorabilia</li>
              <li>Vintage Collectibles</li>
              <li>Sealed Product</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm">
          &copy; {new Date().getFullYear()} {BUSINESS_NAME}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
