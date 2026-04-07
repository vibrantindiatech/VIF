export interface AwardCategory {
  id: string;
  name: string;
  icon: string;
  awards: string[];
}

export const categories: AwardCategory[] = [
  {
    id: "manufacturers",
    name: "Manufacturers",
    icon: "Factory",
    awards: [
      "Best Manufacturer of the Year",
      "Most Innovative Manufacturing Unit",
      "Excellence in Quality Manufacturing",
      "Best Green Manufacturing Initiative",
      "Emerging Manufacturer of the Year",
    ],
  },
  {
    id: "distributors",
    name: "Distributors",
    icon: "Truck",
    awards: [
      "Best Distributor of the Year",
      "Most Efficient Distribution Network",
      "Excellence in Supply Chain Management",
      "Best Regional Distributor",
      "Emerging Distributor of the Year",
    ],
  },
  {
    id: "traders",
    name: "Traders & Wholesalers",
    icon: "ShoppingCart",
    awards: [
      "Best Trader of the Year",
      "Most Trusted Wholesaler",
      "Excellence in B2B Trading",
      "Best Commodity Trader",
      "Emerging Trader of the Year",
    ],
  },
  {
    id: "retailers",
    name: "Retailers",
    icon: "Store",
    awards: [
      "Best Retailer of the Year",
      "Most Innovative Retail Concept",
      "Excellence in Customer Experience",
      "Best Multi-Brand Retailer",
      "Emerging Retailer of the Year",
    ],
  },
  {
    id: "corporate",
    name: "Corporate",
    icon: "Building2",
    awards: [
      "Best Corporate Brand of the Year",
      "Excellence in Corporate Governance",
      "Most Admired Company",
      "Best CSR Initiative",
      "Emerging Corporate Leader",
    ],
  },
  {
    id: "horeca",
    name: "HoReCa Suppliers",
    icon: "UtensilsCrossed",
    awards: [
      "Best HoReCa Supplier of the Year",
      "Excellence in Food Service Supply",
      "Most Reliable HoReCa Partner",
      "Best Kitchen Equipment Supplier",
      "Emerging HoReCa Supplier",
    ],
  },
  {
    id: "special",
    name: "Special Recognition",
    icon: "Star",
    awards: [
      "Lifetime Achievement Award",
      "Industry Pioneer Award",
      "Social Impact Award",
      "Women Entrepreneur of the Year",
      "Young Business Leader Award",
    ],
  },
  {
    id: "individual",
    name: "Individual Awards",
    icon: "User",
    awards: [
      "CEO of the Year",
      "Entrepreneur of the Year",
      "Best Business Leader",
      "Most Influential Professional",
      "Rising Star Award",
    ],
  },
  {
    id: "product",
    name: "Product-Based Awards",
    icon: "Package",
    awards: [
      "Best Product Innovation",
      "Product of the Year",
      "Best Packaging Design",
      "Most Sustainable Product",
      "Consumer's Choice Award",
    ],
  },
];

export const PRICE_PER_AWARD = 1000;
