import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  Bath,
  BedDouble,
  Car,
  ChevronRight,
  Facebook,
  Heart,
  Home,
  Instagram,
  Mail,
  MapPin,
  Maximize,
  Menu,
  Phone,
  Star,
  TrendingUp,
  Twitter,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const PHONE = "323-555-0109";
const EMAIL = "info@HarmonyBarkerLuxury.com";
const DOMAIN = "HarmonyBarkerLuxury.com";
const ADDRESS = "4200 West Vinewood Blvd, West Vinewood, Los Santos, LS 90028";

// ─── Featured Listings ────────────────────────────────────────────────────────
const listings = [
  {
    id: 1,
    title: "The Mansion at Rockford Hills",
    address: "12 Palomino Ave, Rockford Hills",
    price: "$8,500,000",
    beds: 7,
    baths: 9,
    sqft: "12,400",
    tag: "Featured",
    image: "/assets/generated/gta-mansion-hero.dim_1200x700.jpg",
    description:
      "An architectural masterpiece perched atop Rockford Hills offering sweeping panoramic views. This ultra-modern estate features a resort-style pool, home cinema, wine cellar, and five-car garage.",
  },
  {
    id: 2,
    title: "Downtown LS Penthouse",
    address: "1 Alta St, Downtown Los Santos",
    price: "$4,200,000",
    beds: 3,
    baths: 4,
    sqft: "4,800",
    tag: "New Listing",
    image: "/assets/generated/property-downtown-condo.dim_800x600.jpg",
    description:
      "Sky-high sophistication in the heart of Los Santos. Floor-to-ceiling glass walls frame breathtaking city views. Premium finishes throughout, private rooftop terrace, and direct concierge service.",
  },
  {
    id: 3,
    title: "Vespucci Beachfront Villa",
    address: "Ocean Ave, Vespucci Beach",
    price: "$6,750,000",
    beds: 5,
    baths: 6,
    sqft: "7,200",
    tag: "Exclusive",
    image: "/assets/generated/property-beachfront-villa.dim_800x600.jpg",
    description:
      "Wake up to the Pacific every morning in this stunning beachfront retreat. Infinity pool flowing to the horizon, chef's kitchen, and direct beach access. The ultimate Los Santos lifestyle.",
  },
];

// ─── GTA Mansions ─────────────────────────────────────────────────────────────
const mansions = [
  {
    id: 1,
    title: "The Rockford Grand Estate",
    address: "1 Cougar Ave, Rockford Hills, LS",
    price: "$22,000,000",
    beds: 10,
    baths: 14,
    sqft: "24,000",
    garage: 8,
    tag: "Trophy Estate",
    image: "/assets/generated/gta-mansion-hero.dim_1200x700.jpg",
    description:
      "The crown jewel of Rockford Hills. This palatial Mediterranean compound commands the ridgeline with 270-degree city views. Features an Olympic pool, private cinema, panic room, helipad, and a 8-car climate-controlled garage for your supercar collection.",
    highlights: ["Private Helipad", "Panic Room", "Home Cinema", "Wine Cave"],
  },
  {
    id: 2,
    title: "Vinewood Hills Glass Fortress",
    address: "Vinewood Hills Dr, Vinewood Hills, LS",
    price: "$17,500,000",
    beds: 8,
    baths: 10,
    sqft: "18,600",
    garage: 6,
    tag: "Ultra Modern",
    image: "/assets/generated/mansion-vinewood-hills.dim_800x600.jpg",
    description:
      "A stunning all-glass contemporary fortress cantilevered over the Vinewood canyon. The entire south wall opens to an infinity deck with panoramic sunset views over the Pacific. Smart home automation, recording studio, and private gym.",
    highlights: [
      "Smart Home",
      "Recording Studio",
      "Infinity Deck",
      "Canyon Views",
    ],
  },
  {
    id: 3,
    title: "Chumash Pacific Mega-Compound",
    address: "1 Pacific Coast Hwy, Chumash, LS",
    price: "$31,000,000",
    beds: 12,
    baths: 16,
    sqft: "32,500",
    garage: 10,
    tag: "Most Expensive",
    image: "/assets/generated/mansion-chumash-beach.dim_800x600.jpg",
    description:
      "Los Santos' most exclusive beachfront compound. 300 feet of private Pacific Ocean frontage, guesthouse, beach volleyball court, a fleet garage for watercraft and supercars, and direct private beach access. Helipad capable of handling two choppers simultaneously.",
    highlights: [
      "300ft Beach Frontage",
      "Guest House",
      "Dual Helipad",
      "Fleet Garage",
    ],
  },
  {
    id: 4,
    title: "Downtown LS Sky Mansion",
    address: "Penthouse 1, Alta Tower, Downtown LS",
    price: "$14,800,000",
    beds: 6,
    baths: 8,
    sqft: "11,200",
    garage: 4,
    tag: "Sky High",
    image: "/assets/generated/mansion-downtown-penthouse.dim_800x600.jpg",
    description:
      "The ultimate urban power statement. This triple-level sky mansion occupies the top three floors of Alta Tower with a rooftop pool, private elevator, full-floor master suite, and 360-degree views of the Los Santos skyline. 24/7 security and concierge.",
    highlights: [
      "Rooftop Pool",
      "Private Elevator",
      "360° Views",
      "24/7 Concierge",
    ],
  },
  {
    id: 5,
    title: "Paleto Bay Country Estate",
    address: "Paleto Forest Rd, Paleto Bay, LS",
    price: "$9,500,000",
    beds: 9,
    baths: 11,
    sqft: "19,800",
    garage: 12,
    tag: "Off-Grid Luxury",
    image: "/assets/generated/mansion-paleto-ranch.dim_800x600.jpg",
    description:
      "A fortress disguised as a ranch. Set on 40 private acres with its own airstrip, equestrian stables, shooting range, and underground bunker with direct vehicle access. Self-sufficient with solar, a water system, and a full backup generator array.",
    highlights: [
      "Private Airstrip",
      "Underground Bunker",
      "40 Acres",
      "Shooting Range",
    ],
  },
  {
    id: 6,
    title: "West Vinewood Celebrity Compound",
    address: "4200 Vinewood Park Dr, West Vinewood",
    price: "$19,900,000",
    beds: 11,
    baths: 13,
    sqft: "22,100",
    garage: 7,
    tag: "Celebrity Row",
    image: "/assets/generated/mansion-west-vinewood.dim_800x600.jpg",
    description:
      "Where A-list meets architecture. This legendary gated compound on Celebrity Row features a Spanish Colonial Revival main house, two fully-equipped guest villas, an Olympic pool with grotto, private tennis court, and a dedicated paparazzi-proof perimeter.",
    highlights: [
      "Gated Compound",
      "Guest Villas",
      "Tennis Court",
      "Pool Grotto",
    ],
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
const testimonials = [
  {
    id: 1,
    name: "Michael De Santa",
    title: "Executive, Maze Bank",
    text: "Harmony found our family the perfect home in Rockford Hills. Her knowledge of the Los Santos luxury market is unmatched. Truly a white-glove experience from start to finish.",
    rating: 5,
  },
  {
    id: 2,
    name: "Amanda De Santa",
    title: "Interior Designer",
    text: "Working with Harmony was an absolute pleasure. She understood exactly what we were looking for and never wasted our time. The Rockford Hills estate exceeded every expectation.",
    rating: 5,
  },
  {
    id: 3,
    name: "Lester Crest",
    title: "Tech Entrepreneur",
    text: "I needed discretion and expertise in equal measure. Harmony delivered both. She closed our Vinewood Hills transaction seamlessly and always made us feel like the priority.",
    rating: 5,
  },
];

const stats = [
  { value: "$2.4B+", label: "Total Sales Volume" },
  { value: "340+", label: "Luxury Properties Sold" },
  { value: "18 Yrs", label: "Los Santos Market Expertise" },
  { value: "99%", label: "Client Satisfaction Rate" },
];

const navLinks = [
  { href: "#mansions", label: "Mansions" },
  { href: "#listings", label: "Listings" },
  { href: "#about", label: "About" },
  { href: "#team", label: "Team" },
  { href: "#services", label: "Services" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

function GoldDivider() {
  return (
    <div className="flex items-center gap-3 justify-center my-6">
      <div className="h-px w-12 bg-accent" />
      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
      <div className="h-px w-12 bg-accent" />
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-serif text-xl font-bold tracking-wide text-foreground">
            Harmony Barker
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-sans font-medium">
            Estate · Los Santos
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.href}
              data-ocid={`nav.${link.label.toLowerCase()}.link`}
              onClick={() => handleNavClick(link.href)}
              className="text-sm font-sans font-medium text-muted-foreground hover:text-accent transition-colors uppercase tracking-widest"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <a
          href={`tel:${PHONE}`}
          data-ocid="header.phone.link"
          className="hidden md:flex items-center gap-2 text-sm font-sans font-semibold text-foreground hover:text-accent transition-colors"
        >
          <Phone className="w-4 h-4" />
          {PHONE}
        </a>

        <button
          type="button"
          data-ocid="nav.menu.toggle"
          className="md:hidden p-2 text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-t border-border overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm font-sans font-medium text-muted-foreground hover:text-accent transition-colors uppercase tracking-widest text-left"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={`tel:${PHONE}`}
                className="flex items-center gap-2 text-sm font-sans font-semibold text-foreground"
              >
                <Phone className="w-4 h-4" /> {PHONE}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('/assets/generated/gta-mansion-hero.dim_1200x700.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-foreground/55" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-accent text-xs uppercase tracking-[0.4em] mb-4 font-sans font-medium">
            Los Santos · Luxury Real Estate
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Where Prestige
            <br />
            <span className="text-accent">Meets Home</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-sans font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Los Santos&apos; most trusted luxury real estate advisor — serving
            Rockford Hills, Vinewood Hills, Vespucci Beach, and Downtown LS.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              data-ocid="hero.mansions.primary_button"
              size="lg"
              onClick={() => handleScroll("#mansions")}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-sans uppercase tracking-widest text-sm px-10 rounded-none"
            >
              View Mansions
            </Button>
            <Button
              data-ocid="hero.contact.secondary_button"
              size="lg"
              variant="outline"
              onClick={() => handleScroll("#contact")}
              className="border-white/60 text-white hover:bg-white/10 font-sans uppercase tracking-widest text-sm px-10 rounded-none"
            >
              Contact Harmony
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
      >
        <ChevronRight className="w-6 h-6 rotate-90" />
      </motion.div>
    </section>
  );
}

function StatsBar() {
  return (
    <section className="bg-foreground py-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="text-center"
          >
            <div className="font-serif text-3xl font-bold text-accent mb-1">
              {stat.value}
            </div>
            <div className="text-white/60 text-xs uppercase tracking-widest font-sans">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── MANSIONS SECTION ─────────────────────────────────────────────────────────
function MansionsSection() {
  const [selected, setSelected] = useState<(typeof mansions)[0] | null>(null);

  return (
    <section id="mansions" className="py-24 bg-foreground">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-accent text-xs uppercase tracking-[0.4em] mb-3 font-sans">
            Los Santos Exclusives
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white">
            GTA-Style Mansions
          </h2>
          <div className="flex items-center gap-3 justify-center my-6">
            <div className="h-px w-12 bg-accent" />
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <div className="h-px w-12 bg-accent" />
          </div>
          <p className="text-white/60 font-sans max-w-xl mx-auto">
            The most outrageous, jaw-dropping estates in all of San Andreas.
            These properties don&apos;t just say you&apos;ve made it — they
            announce it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mansions.map((mansion, i) => (
            <motion.article
              key={mansion.id}
              data-ocid={`mansions.item.${i + 1}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group bg-white/5 border border-white/10 overflow-hidden hover:border-accent/50 transition-all duration-300 cursor-pointer"
              onClick={() => setSelected(mansion)}
            >
              <div className="relative overflow-hidden h-60">
                <img
                  src={mansion.image}
                  alt={mansion.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground font-sans text-[10px] uppercase tracking-widest rounded-none px-3 py-1">
                  {mansion.tag}
                </Badge>
                <div className="absolute bottom-4 left-4">
                  <p className="font-serif text-2xl font-bold text-white">
                    {mansion.price}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-white mb-1">
                  {mansion.title}
                </h3>
                <p className="text-white/50 text-xs font-sans flex items-center gap-1 mb-4">
                  <MapPin className="w-3 h-3" /> {mansion.address}
                </p>

                {/* Stats row */}
                <div className="flex items-center gap-4 text-white/60 text-xs font-sans mb-4">
                  <span className="flex items-center gap-1">
                    <BedDouble className="w-3.5 h-3.5" /> {mansion.beds} Beds
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath className="w-3.5 h-3.5" /> {mansion.baths} Baths
                  </span>
                  <span className="flex items-center gap-1">
                    <Car className="w-3.5 h-3.5" /> {mansion.garage} Cars
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize className="w-3.5 h-3.5" /> {mansion.sqft} sqft
                  </span>
                </div>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {mansion.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-[10px] uppercase tracking-wider font-sans px-2 py-1 border border-accent/30 text-accent/80"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="text-accent text-xs uppercase tracking-widest font-sans flex items-center gap-1 hover:gap-2 transition-all"
                >
                  View Details <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="mansion-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-[#1a1a1a] border border-white/10 max-w-3xl w-full overflow-hidden max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-72">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-9 h-9 bg-black/50 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <Badge className="bg-accent text-accent-foreground font-sans text-[10px] uppercase tracking-widest rounded-none px-3 py-1 mb-2">
                    {selected.tag}
                  </Badge>
                  <p className="font-serif text-3xl font-bold text-white">
                    {selected.price}
                  </p>
                </div>
              </div>

              <div className="p-8">
                <h2 className="font-serif text-3xl font-bold text-white mb-1">
                  {selected.title}
                </h2>
                <p className="text-white/50 text-sm font-sans flex items-center gap-1 mb-6">
                  <MapPin className="w-3.5 h-3.5" /> {selected.address}
                </p>

                <div className="grid grid-cols-4 gap-4 mb-6 border border-white/10 p-4">
                  <div className="text-center">
                    <BedDouble className="w-5 h-5 text-accent mx-auto mb-1" />
                    <p className="font-serif text-xl text-white">
                      {selected.beds}
                    </p>
                    <p className="text-white/40 text-xs font-sans">Bedrooms</p>
                  </div>
                  <div className="text-center">
                    <Bath className="w-5 h-5 text-accent mx-auto mb-1" />
                    <p className="font-serif text-xl text-white">
                      {selected.baths}
                    </p>
                    <p className="text-white/40 text-xs font-sans">Bathrooms</p>
                  </div>
                  <div className="text-center">
                    <Car className="w-5 h-5 text-accent mx-auto mb-1" />
                    <p className="font-serif text-xl text-white">
                      {selected.garage}
                    </p>
                    <p className="text-white/40 text-xs font-sans">
                      Car Garage
                    </p>
                  </div>
                  <div className="text-center">
                    <Maximize className="w-5 h-5 text-accent mx-auto mb-1" />
                    <p className="font-serif text-xl text-white">
                      {selected.sqft}
                    </p>
                    <p className="text-white/40 text-xs font-sans">Sq Ft</p>
                  </div>
                </div>

                <p className="text-white/70 font-sans leading-relaxed mb-6">
                  {selected.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {selected.highlights.map((h) => (
                    <span
                      key={h}
                      className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-sans px-3 py-1.5 border border-accent/40 text-accent"
                    >
                      <Zap className="w-3 h-3" />
                      {h}
                    </span>
                  ))}
                </div>

                <Button
                  onClick={() => {
                    setSelected(null);
                    setTimeout(() => {
                      document
                        .querySelector("#contact")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }, 100);
                  }}
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-sans uppercase tracking-widest text-sm rounded-none"
                >
                  Request Private Viewing
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ListingsSection() {
  return (
    <section id="listings" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-accent text-xs uppercase tracking-[0.4em] mb-3 font-sans">
            Portfolio
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Featured Properties
          </h2>
          <GoldDivider />
          <p className="text-muted-foreground font-sans max-w-xl mx-auto">
            Hand-selected estates representing the pinnacle of Los Santos luxury
            living.
          </p>
        </motion.div>

        <div data-ocid="listings.list" className="grid md:grid-cols-3 gap-8">
          {listings.map((listing, i) => (
            <motion.article
              key={listing.id}
              data-ocid={`listings.item.${i + 1}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group bg-card border border-border overflow-hidden shadow-luxury hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground font-sans text-[10px] uppercase tracking-widest rounded-none px-3 py-1">
                  {listing.tag}
                </Badge>
              </div>
              <div className="p-6">
                <p className="text-accent font-serif text-2xl font-bold mb-1">
                  {listing.price}
                </p>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                  {listing.title}
                </h3>
                <p className="text-muted-foreground text-xs font-sans flex items-center gap-1 mb-3">
                  <MapPin className="w-3 h-3" /> {listing.address}
                </p>
                <p className="text-muted-foreground text-sm font-sans leading-relaxed mb-4">
                  {listing.description}
                </p>
                <div className="flex items-center gap-4 text-muted-foreground text-xs font-sans border-t border-border pt-4">
                  <span className="flex items-center gap-1">
                    <BedDouble className="w-3.5 h-3.5" /> {listing.beds} Beds
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath className="w-3.5 h-3.5" /> {listing.baths} Baths
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize className="w-3.5 h-3.5" /> {listing.sqft} sqft
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -top-4 -left-4 w-full h-full border border-accent/30" />
          <img
            src="/assets/generated/harmony-barker-portrait-v2.dim_600x800.png"
            alt="Harmony Barker"
            className="w-full max-w-md mx-auto object-cover shadow-luxury relative z-10"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-accent text-xs uppercase tracking-[0.4em] mb-3 font-sans">
            About
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Harmony Barker
          </h2>
          <GoldDivider />
          <p className="text-muted-foreground font-sans text-lg italic mb-6 font-light">
            &ldquo;Every client deserves a home that reflects their
            success.&rdquo;
          </p>
          <p className="text-muted-foreground font-sans leading-relaxed mb-4">
            Born and raised in West Vinewood, Harmony Barker knows Los Santos
            luxury real estate from the inside out. With over 18 years guiding
            elite clientele through the city&apos;s most coveted addresses —
            from gated Rockford Hills estates to cliff-top Vinewood Hills
            retreats — she has become the name whispered among those who demand
            the very best.
          </p>
          <p className="text-muted-foreground font-sans leading-relaxed mb-8">
            A four-time Los Santos Luxury Real Estate Award winner and architect
            of over $2.4 billion in closed transactions, Harmony combines
            razor-sharp negotiation skills with a white-glove, deeply personal
            service. For her clients, discretion is non-negotiable and results
            are guaranteed.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Award, text: "LS Luxury Award x4" },
              { icon: TrendingUp, text: "$2.4B+ in Sales" },
              { icon: Home, text: "340+ Properties Sold" },
              { icon: Star, text: "5-Star Rated" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-accent" />
                </div>
                <span className="text-sm font-sans font-medium text-foreground">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TeamSection() {
  const team = [
    {
      name: "Harmony Barker",
      title: "Lead Luxury Real Estate Agent",
      image: "/assets/generated/harmony-barker-portrait-v2.dim_600x800.png",
      bio: "West Vinewood's premier luxury real estate advisor. 18+ years, $2.4B+ in closed deals, and a client list that speaks for itself.",
    },
    {
      name: "Michael De Santa",
      title: "Business Partner & Senior Advisor",
      image: "/assets/generated/michael-desanta-gta-character.dim_600x800.png",
      bio: "Former Maze Bank executive turned real estate powerhouse. Michael brings Wall Street precision to every Los Santos transaction.",
    },
    {
      name: "Francesca La Bomba",
      title: "Lead Interior Designer",
      image: "/assets/generated/francesca-labomba-portrait-v2.dim_600x800.png",
      bio: "Los Santos' most sought-after interior designer, Francesca transforms luxury properties into breathtaking GTA-worthy living spaces.",
    },
  ];

  return (
    <section id="team" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent text-xs uppercase tracking-[0.4em] mb-3 font-sans">
            The Professionals
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Team
          </h2>
          <GoldDivider />
          <p className="text-muted-foreground font-sans max-w-xl mx-auto">
            Los Santos&apos; finest assembled under one roof — deal-makers,
            advisors, and tastemakers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              data-ocid={`team.item.${i + 1}`}
              className="bg-card border border-border rounded-sm overflow-hidden group hover:border-accent/50 transition-colors duration-300"
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-accent text-xs uppercase tracking-[0.25em] font-sans mb-3">
                  {member.title}
                </p>
                <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: Home,
      title: "Luxury Buyer Representation",
      desc: "From discreet pocket listings to competitive multi-offer scenarios, Harmony secures the finest properties on your behalf with precision and confidentiality.",
    },
    {
      icon: TrendingUp,
      title: "Elite Seller Services",
      desc: "Bespoke marketing campaigns, professional staging, and a buyer network cultivated over 18 years ensure your property sells at maximum value.",
    },
    {
      icon: Award,
      title: "Investment Portfolio Advisory",
      desc: "Strategic guidance on Los Santos real estate investment — from trophy penthouses to high-yield residential portfolios with long-term upside.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-accent text-xs uppercase tracking-[0.4em] mb-3 font-sans">
            Expertise
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Services
          </h2>
          <GoldDivider />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card border border-border p-8 group hover:border-accent/60 transition-colors duration-300"
            >
              <div className="w-12 h-12 bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <svc.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {svc.title}
              </h3>
              <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-foreground">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-accent text-xs uppercase tracking-[0.4em] mb-3 font-sans">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
            Client Stories
          </h2>
          <div className="flex items-center gap-3 justify-center my-6">
            <div className="h-px w-12 bg-accent" />
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <div className="h-px w-12 bg-accent" />
          </div>
        </motion.div>

        <div
          data-ocid="testimonials.list"
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              data-ocid={`testimonials.item.${i + 1}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white/5 border border-white/10 p-8"
            >
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].slice(0, t.rating).map((n) => (
                  <Star
                    key={`${t.id}-star-${n}`}
                    className="w-4 h-4 text-accent fill-accent"
                  />
                ))}
              </div>
              <p className="text-white/80 font-sans text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <p className="font-serif text-white font-semibold">{t.name}</p>
                <p className="text-white/50 font-sans text-xs uppercase tracking-widest">
                  {t.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-accent text-xs uppercase tracking-[0.4em] mb-3 font-sans">
            Get in Touch
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contact Harmony
          </h2>
          <GoldDivider />
          <p className="text-muted-foreground font-sans leading-relaxed mb-10">
            Whether you&apos;re looking to buy, sell, or simply explore the Los
            Santos luxury market, Harmony is available for private consultations
            by appointment.
          </p>

          <div className="space-y-6">
            <a
              href={`tel:${PHONE}`}
              data-ocid="contact.phone.link"
              className="flex items-start gap-4 group"
            >
              <div className="w-10 h-10 bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                <Phone className="w-4 h-4 text-accent" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-sans text-muted-foreground mb-0.5">
                  Direct Line
                </p>
                <p className="font-serif text-lg text-foreground group-hover:text-accent transition-colors">
                  {PHONE}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${EMAIL}`}
              data-ocid="contact.email.link"
              className="flex items-start gap-4 group"
            >
              <div className="w-10 h-10 bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                <Mail className="w-4 h-4 text-accent" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-sans text-muted-foreground mb-0.5">
                  Email
                </p>
                <p className="font-serif text-lg text-foreground group-hover:text-accent transition-colors">
                  {EMAIL}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-accent/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-accent" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-sans text-muted-foreground mb-0.5">
                  Office Address
                </p>
                <p className="font-serif text-lg text-foreground">{ADDRESS}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                data-ocid="contact.success_state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-card border border-accent/40 p-10 text-center h-full flex flex-col items-center justify-center"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Star className="w-8 h-8 text-accent fill-accent" />
                </div>
                <h3 className="font-serif text-2xl text-foreground mb-2">
                  Thank You
                </h3>
                <p className="text-muted-foreground font-sans">
                  Harmony will be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                data-ocid="contact.modal"
                onSubmit={handleSubmit}
                className="bg-card border border-border p-8 space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-xs uppercase tracking-widest font-sans text-muted-foreground block mb-1.5"
                  >
                    Full Name
                  </label>
                  <Input
                    id="contact-name"
                    data-ocid="contact.input"
                    required
                    placeholder="Michael De Santa"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    className="rounded-none border-border font-sans"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-xs uppercase tracking-widest font-sans text-muted-foreground block mb-1.5"
                  >
                    Email Address
                  </label>
                  <Input
                    id="contact-email"
                    data-ocid="contact.email.input"
                    required
                    type="email"
                    placeholder="michael@mazebankgroup.ls"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    className="rounded-none border-border font-sans"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="text-xs uppercase tracking-widest font-sans text-muted-foreground block mb-1.5"
                  >
                    Phone Number
                  </label>
                  <Input
                    id="contact-phone"
                    data-ocid="contact.phone.input"
                    placeholder="(555) 000-0000"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, phone: e.target.value }))
                    }
                    className="rounded-none border-border font-sans"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-xs uppercase tracking-widest font-sans text-muted-foreground block mb-1.5"
                  >
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    data-ocid="contact.textarea"
                    required
                    rows={4}
                    placeholder="Tell Harmony about your ideal property..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    className="rounded-none border-border font-sans resize-none"
                  />
                </div>
                <Button
                  data-ocid="contact.submit_button"
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-sans uppercase tracking-widest text-sm rounded-none"
                >
                  Request Consultation
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="bg-foreground py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-2xl font-bold text-white mb-2">
              Harmony Barker
            </h3>
            <p className="text-accent text-[10px] uppercase tracking-[0.3em] mb-4 font-sans">
              Estate · Los Santos
            </p>
            <p className="text-white/50 font-sans text-sm leading-relaxed">
              Los Santos&apos; premier luxury real estate advisor. Serving
              Rockford Hills, Vinewood, Vespucci Beach, and Downtown LS.
            </p>
            <div className="flex gap-4 mt-6">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "Twitter" },
              ].map(({ icon: Icon, label }) => (
                <button
                  type="button"
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/50 hover:text-accent hover:border-accent transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Contact</h4>
            <div className="space-y-3">
              <a
                href={`tel:${PHONE}`}
                data-ocid="footer.phone.link"
                className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors font-sans text-sm"
              >
                <Phone className="w-4 h-4" /> {PHONE}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                data-ocid="footer.email.link"
                className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors font-sans text-sm"
              >
                <Mail className="w-4 h-4" /> {EMAIL}
              </a>
              <div className="flex items-start gap-3 text-white/60 font-sans text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{ADDRESS}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Navigation</h4>
            <nav className="space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={`footer.${link.label.toLowerCase()}.link`}
                  className="flex items-center gap-2 text-white/60 hover:text-accent transition-colors font-sans text-sm"
                >
                  <ChevronRight className="w-3 h-3" /> {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 font-sans text-sm">
            &copy; {year}{" "}
            <a
              href={`https://${DOMAIN}`}
              className="hover:text-accent transition-colors"
            >
              {DOMAIN}
            </a>
            . All rights reserved.
          </p>
          <p className="text-white/30 font-sans text-xs">
            Built with <Heart className="inline w-3 h-3 text-accent" /> using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <StatsBar />
        <MansionsSection />
        <ListingsSection />
        <AboutSection />
        <TeamSection />
        <ServicesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
