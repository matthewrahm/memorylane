export const BUSINESS_NAME = "Memory Lane Collectibles";
export const CONTACT_EMAIL = "fitchowen619@gmail.com";
export const OFFER_HREF = `mailto:${CONTACT_EMAIL}?subject=Collection%20Offer%20Request`;

export const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "What We Buy", href: "#what-we-buy" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
] as const;

export const STEPS = [
  {
    number: 1,
    title: "Tell Us About Your Collection",
    description:
      "Fill out our quick form and let us know what you have. You can include photos and any details you know about the items.",
    icon: "Camera" as const,
  },
  {
    number: 2,
    title: "Receive a Cash Offer",
    description:
      "Our team reviews your items and provides a competitive cash offer based on current market values.",
    icon: "DollarSign" as const,
  },
  {
    number: 3,
    title: "Get Paid Fast",
    description:
      "If you accept the offer, we coordinate pickup or shipping and send payment quickly.",
    icon: "Banknote" as const,
  },
] as const;

export const CATEGORIES = [
  {
    title: "Sports Cards",
    description:
      "Baseball, basketball, football, hockey, and soccer cards from vintage to modern.",
    icon: "Trophy" as const,
    image: "/images/sports_cards_image.png",
  },
  {
    title: "Pokémon Cards",
    description:
      "Graded cards, rare holos, vintage sets, modern chase cards, and full collections.",
    icon: "Sparkles" as const,
    image: "/images/pokemon_cards_image.png",
  },
  {
    title: "Trading Card Collections",
    description:
      "Large collections, binder collections, sealed boxes, and complete sets.",
    icon: "Library" as const,
    image: "/images/trading_card_collection_image.png",
  },
  {
    title: "Sports Memorabilia",
    description:
      "Autographed jerseys, signed balls, game used items, and vintage memorabilia.",
    icon: "Award" as const,
    image: "/images/sports_memorabilia_image.png",
  },
  {
    title: "Vintage Collectibles",
    description: "Old toys, comics, rare collectibles, and specialty items.",
    icon: "Clock" as const,
    image: "/images/vintage_collectibles.png",
  },
  {
    title: "Sealed Product",
    description:
      "Unopened boxes, booster packs, and factory sealed collectibles.",
    icon: "Package" as const,
    image: "/images/sealed_product.png",
  },
] as const;

export const BENEFITS = [
  {
    title: "Fast Offers",
    description:
      "Get a response quickly so you know what your collection is worth.",
    icon: "Zap" as const,
  },
  {
    title: "No Fees",
    description:
      "Unlike auction sites and marketplaces, we never charge listing or selling fees.",
    icon: "BadgeDollarSign" as const,
  },
  {
    title: "Fair Market Pricing",
    description:
      "Our offers are based on current market data and collector demand.",
    icon: "Scale" as const,
  },
  {
    title: "All Collection Sizes",
    description: "From single high value cards to entire collections.",
    icon: "Layers" as const,
  },
  {
    title: "Trusted Buyers",
    description:
      "We work with collectors, investors, and hobbyists nationwide.",
    icon: "ShieldCheck" as const,
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "I had a huge binder of sports cards from the 90s and had no idea what they were worth. The process was incredibly easy and I got paid quickly.",
    author: "Verified Seller",
  },
  {
    quote:
      "I sent photos of my Pokémon collection and got an offer the same day. Smooth transaction and very professional.",
    author: "Verified Seller",
  },
  {
    quote:
      "Finally found a simple way to sell my collectibles without dealing with auctions and fees.",
    author: "Verified Seller",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "How do you determine the value of my cards?",
    answer:
      "We evaluate items based on recent sales data, condition, rarity, and demand in the collector market.",
  },
  {
    question: "Do I need graded cards to sell?",
    answer: "No. We purchase both graded and raw cards.",
  },
  {
    question: "What if I do not know what my collection is worth?",
    answer:
      "That is completely fine. Send us photos and we will help evaluate your items.",
  },
  {
    question: "Do you buy entire collections?",
    answer:
      "Yes. We specialize in purchasing full collections and large lots.",
  },
  {
    question: "How do I get paid?",
    answer:
      "Payment options vary but typically include electronic payment methods or other agreed upon options after the sale is finalized.",
  },
] as const;
