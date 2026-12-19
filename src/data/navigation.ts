export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface FooterColumn {
  heading: string;
  links: Array<{ label: string; href: string }>;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "Surplus Rescue", href: "/surplus", badge: "Urgent" },
  { label: "Growers", href: "/growers" },
  { label: "Price Pulse", href: "/analytics" },
  { label: "List Harvest", href: "/sell" },
];

export const SRI_LANKAN_DISTRICTS: string[] = [
  "Dambulla",
  "Nuwara Eliya",
  "Kurunegala",
  "Anuradhapura",
  "Polonnaruwa",
  "Matale",
  "Badulla",
  "Hambantota",
  "Jaffna",
  "Kandy",
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Exchange",
    links: [
      { label: "Fresh Harvest Market", href: "/marketplace" },
      { label: "Surplus Flash Lots", href: "/surplus" },
      { label: "Verified Growers", href: "/growers" },
      { label: "Daily Price Pulse", href: "/analytics" },
    ],
  },
  {
    heading: "Key Hubs",
    links: [
      { label: "Dambulla Dedicated Hub", href: "/marketplace?hub=dambulla" },
      { label: "Nuwara Eliya Highlands", href: "/marketplace?hub=nuwara-eliya" },
      { label: "Kurunegala Coconut Belt", href: "/marketplace?hub=kurunegala" },
      { label: "Polonnaruwa Paddy Plains", href: "/marketplace?hub=polonnaruwa" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "Sell Your Harvest", href: "/sell" },
      { label: "Buyer Procurement", href: "/register?role=buyer" },
      { label: "Grading Standards", href: "/standards" },
      { label: "Sign In", href: "/login" },
    ],
  },
];
