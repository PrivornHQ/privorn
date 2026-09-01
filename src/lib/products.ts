import posImage from "@/assets/product-pos.jpg";
import schoolImage from "@/assets/product-school.jpg";
import pharmacyImage from "@/assets/product-pharmacy.jpg";
import enterpriseImage from "@/assets/product-enterprise.jpg";

export type Product = {
  slug: string;
  name: string;
  status: string;
  tagline: string;
  short: string;
  image: string;
  overview: string;
  features: { title: string; description: string }[];
  audience: { title: string; description: string }[];
  screenshots: string[];
};

export const products: Product[] = [
  {
    slug: "pos",
    name: "Privorn POS",
    status: "Available Now",
    tagline: "Unified retail and hospitality operations.",
    short: "Unified retail management with real-time inventory and analytics.",
    image: posImage,
    overview:
      "Privorn POS is a complete point-of-sale platform for retail stores, restaurants and multi-branch businesses. It handles sales, inventory, staff and reporting from one interface, online or offline, on any device.",
    features: [
      { title: "Fast checkout", description: "Barcode, touch and keyboard-first billing built for busy counters." },
      { title: "Real-time inventory", description: "Stock levels, transfers and purchase orders synced across branches." },
      { title: "Multi-branch control", description: "Central pricing, permissions and reporting for every location." },
      { title: "Payments & receipts", description: "Card, cash and digital wallet support with printed or digital receipts." },
      { title: "Staff & shifts", description: "Role-based access, cashier sessions and end-of-day reconciliation." },
      { title: "Analytics", description: "Margins, best sellers and daily performance in clear dashboards." },
    ],
    audience: [
      { title: "Retail stores", description: "Supermarkets, boutiques and specialty shops with growing catalogues." },
      { title: "Restaurants & cafés", description: "Table, counter and takeaway service with kitchen routing." },
      { title: "Multi-branch chains", description: "Businesses that need one source of truth across locations." },
    ],
    screenshots: ["Checkout screen", "Inventory overview", "Sales analytics"],
  },
  {
    slug: "school-management",
    name: "School Management System",
    status: "Coming Soon",
    tagline: "A complete operating system for schools.",
    short: "A complete operating system for modern educational environments.",
    image: schoolImage,
    overview:
      "The Privorn School Management System brings admissions, academics, attendance, fees and communication into one connected platform, giving administrators, teachers and parents the information they need without paperwork.",
    features: [
      { title: "Student records", description: "Admissions, profiles, documents and academic history in one place." },
      { title: "Attendance", description: "Daily and period-wise attendance with automated parent alerts." },
      { title: "Exams & grading", description: "Assessment setup, grade books and printable report cards." },
      { title: "Fees & billing", description: "Fee structures, invoices, receipts and outstanding balance tracking." },
      { title: "Timetables", description: "Class, teacher and room scheduling with conflict detection." },
      { title: "Parent portal", description: "Results, attendance and announcements available to families." },
    ],
    audience: [
      { title: "Schools", description: "Primary and secondary institutions managing hundreds of students." },
      { title: "Colleges & institutes", description: "Programs with structured terms, exams and fee cycles." },
      { title: "Education groups", description: "Organizations operating several campuses under one administration." },
    ],
    screenshots: ["Admin dashboard", "Attendance register", "Fee collection"],
  },
  {
    slug: "pharmacy-management",
    name: "Pharmacy Management System",
    status: "In Development",
    tagline: "Precision inventory and compliance for pharmacies.",
    short: "Precision compliance and supply chain tracking for pharmacies.",
    image: pharmacyImage,
    overview:
      "The Privorn Pharmacy Management System combines dispensing, stock control and regulatory record-keeping. Batch and expiry tracking, supplier management and automated reordering keep shelves accurate and audits straightforward.",
    features: [
      { title: "Batch & expiry tracking", description: "Every unit tracked by batch with expiry alerts before losses occur." },
      { title: "Prescription handling", description: "Dispensing records linked to patients, doctors and medication history." },
      { title: "Supplier management", description: "Purchase orders, goods receipt and supplier price comparison." },
      { title: "Automated reordering", description: "Reorder points that trigger purchase suggestions automatically." },
      { title: "Billing & insurance", description: "Fast counter billing with insurance and discount handling." },
      { title: "Audit-ready reports", description: "Stock movement and controlled-substance reporting on demand." },
    ],
    audience: [
      { title: "Retail pharmacies", description: "Independent and chain pharmacies handling high daily volume." },
      { title: "Hospital pharmacies", description: "In-house dispensaries connected to patient records." },
      { title: "Distributors", description: "Wholesalers managing large batch-tracked inventories." },
    ],
    screenshots: ["Dispensing counter", "Stock & expiry board", "Supplier orders"],
  },
  {
    slug: "enterprise-hub",
    name: "Enterprise Hub",
    status: "Available Now",
    tagline: "Internal tools for growing organizations.",
    short: "Customizable internal toolsets for growing organizations.",
    image: enterpriseImage,
    overview:
      "Enterprise Hub is Privorn's configurable internal platform. Teams get dashboards, approvals, records and workflow automation tailored to how the organization actually works, without commissioning a system from scratch.",
    features: [
      { title: "Custom modules", description: "Build the records and workflows your operation depends on." },
      { title: "Approvals", description: "Multi-step approval chains with full audit history." },
      { title: "Dashboards", description: "Operational metrics assembled from your own data sources." },
      { title: "Integrations", description: "Connect ERPs, payment platforms and third-party APIs." },
      { title: "Role-based access", description: "Granular permissions for departments, teams and individuals." },
      { title: "Automation", description: "Scheduled and event-driven tasks that remove manual work." },
    ],
    audience: [
      { title: "Growing companies", description: "Teams outgrowing spreadsheets and disconnected tools." },
      { title: "Organizations & NGOs", description: "Groups needing structured records and reporting." },
      { title: "Operations teams", description: "Departments running repeatable, approval-heavy processes." },
    ],
    screenshots: ["Operations dashboard", "Workflow builder", "Reporting view"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
