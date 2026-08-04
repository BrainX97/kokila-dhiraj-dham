import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Car,
  Droplets,
  Users,
  ChevronDown,
  Menu,
  X,
  BedDouble,
  Navigation,
  Tv,
  Fan,
} from "lucide-react";

/* ---------- Design tokens ----------
   Indigo   #1B2A4A  (Krishna / dusk-over-the-Gomti primary)
   Gold     #C9962C  (temple brass, toran bells)
   Ivory    #F8F3E7  (page background)
   Maroon   #7A2418  (CTA / warmth accent)
   Slate    #3A3F4B  (body text)
------------------------------------ */

const COLORS = {
  indigo: "#1B2A4A",
  indigoDeep: "#12203A",
  gold: "#C9962C",
  goldLight: "#E4C579",
  ivory: "#F8F3E7",
  maroon: "#7A2418",
  slate: "#3A3F4B",
};

const WA_NUMBER = "917539848484";
const PHONE_DISPLAY = "+91 75398 48484";
const ADDRESS =
  "Opposite Hospital Road, Near Income Tax Office, Teen Batti Chowk, Dwarka, Gujarat 361335";

function waLink(msg) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/* Toran — the recurring signature motif: a Gujarati doorway garland,
   rendered as a scalloped strand with hanging bells. Used as section
   dividers instead of generic hairlines. */
function Toran({ tone = "gold" }) {
  const bellColor = tone === "gold" ? COLORS.gold : COLORS.indigo;
  const bells = Array.from({ length: 13 });
  return (
    <div className="w-full overflow-hidden leading-none select-none" aria-hidden="true">
      <svg viewBox="0 0 1300 70" className="w-full h-10" preserveAspectRatio="none">
        <path
          d="M0,4 Q54,44 108,4 T216,4 T324,4 T432,4 T540,4 T648,4 T756,4 T864,4 T972,4 T1080,4 T1188,4 T1300,4"
          fill="none"
          stroke={bellColor}
          strokeWidth="2.5"
        />
        {bells.map((_, i) => {
          const cx = 54 + i * 100;
          return (
            <g key={i}>
              <line x1={cx} y1="14" x2={cx} y2="34" stroke={bellColor} strokeWidth="1.5" />
              <path
                d={`M${cx - 8},34 Q${cx},58 ${cx + 8},34 Z`}
                fill={bellColor}
                opacity="0.9"
              />
              <circle cx={cx} cy="40" r="1.6" fill={COLORS.ivory} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Section({ id, children, bg, className = "" }) {
  return (
    <section
      id={id}
      style={{ backgroundColor: bg }}
      className={`px-6 md:px-12 py-16 md:py-24 ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  );
}

function Eyebrow({ children }) {
  return (
    <p
      className="uppercase tracking-[0.2em] text-xs md:text-sm font-semibold mb-3"
      style={{ color: COLORS.maroon, fontFamily: "'Mukta', sans-serif" }}
    >
      {children}
    </p>
  );
}

function Heading({ children, light }) {
  return (
    <h2
      className="text-3xl md:text-[2.6rem] leading-tight mb-6"
      style={{
        fontFamily: "'Marcellus', serif",
        color: light ? COLORS.ivory : COLORS.indigo,
      }}
    >
      {children}
    </h2>
  );
}

const ROOMS = [
  {
    name: "Single Room",
    price: 2000,
    image: "/images/rooms/singleBedRoom.png",
    icon: BedDouble,
    features: ["1 Bed", "Fan", "Hot Water"],
    note: "Solo Pilgrim",
  },
  {
    name: "Double Room",
    price: 2500,
    image: "/images/rooms/doubleBedRoom.png",
    icon: BedDouble,
    features: ["2 Beds", "Fan", "Hot Water"],
    note: "Popular",
  },
  {
    name: "Triple Room",
    price: 3000,
    image: "/images/rooms/tripleBedRoom.png",
    icon: BedDouble,
    features: ["3 Beds", "Fan", "TV"],
    note: "Small Family",
  },
  {
    name: "Four Bed Room",
    price: 4000,
    image: "/images/rooms/fourBedRoom.png",
    icon: Users,
    features: ["4 Beds", "TV", "Hot Water"],
    note: "Group Stay",
  },
  {
    name: "Family Room",
    price: 5000,
    image: "/images/rooms/familyRoom.png",
    icon: Users,
    features: ["Large", "TV", "Attached Bath"],
    note: "Best Value",
  },
];

const NEARBY = [
  { name: "Dwarkadhish Temple", distance: "Main temple, short walk from Teen Batti Chowk" },
  { name: "Rukmini Devi Temple", distance: "Approx. 2 km" },
  { name: "Gomti Ghat", distance: "Approx. 1.5 km" },
  { name: "Nageshwar Jyotirlinga", distance: "Approx. 17 km by road" },
  { name: "Beyt Dwarka (via boat)", distance: "Approx. 30 km, jetty transfer" },
  { name: "Dwarka Railway Station", distance: "Approx. 2 km" },
];

const FAQS = [
  {
    q: "How do I book a room at Kokila Dhiraj Dham?",
    a: "Tap the WhatsApp Booking button anywhere on this page, or call us directly at +91 75398 48484. Send your travel dates and the number of guests and we'll confirm availability right away.",
  },
  {
    q: "Where exactly is the lodge located?",
    a: "We're opposite Hospital Road, near the Income Tax Office at Teen Batti Chowk, Dwarka, Gujarat 361335 — an easy walk to Dwarkadhish Temple and close to the local bus and auto stands.",
  },
  {
    q: "What room types and rates do you offer?",
    a: "Single Room ₹2,000, Double Room ₹2,500, Triple Room ₹3,000, Four Bed Room ₹4,000, and Family Room ₹5,000 per night. All rooms come with fan/TV as listed and attached bathrooms with hot water.",
  },
  {
    q: "Is parking available for pilgrims arriving by car or bus?",
    a: "Yes, safe parking space is available on-site for private vehicles, so you can leave your car or bike with us while you're out for darshan.",
  },
  {
    q: "What are your check-in and check-out timings?",
    a: "Our reception is open 24 hours. Since pilgrims often arrive at odd hours by train or overnight bus, we're able to check you in any time, day or night.",
  },
];

export default function KokilaDhirajDham() {
  const [navOpen, setNavOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Rooms", "#rooms"],
    ["Nearby", "#nearby"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ];

  return (
    <div style={{ backgroundColor: COLORS.ivory, color: COLORS.slate }} className="min-h-screen w-full">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@400;500;600;700&display=swap');
      `}</style>

      {/* NAV */}
      <header
  style={{ backgroundColor: COLORS.indigo }}
  className="sticky top-0 z-50 shadow-lg"
>
  <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">

    {/* Logo */}
    <a
      href="#home"
      style={{
        fontFamily: "'Marcellus', serif",
        color: COLORS.ivory,
      }}
      className="text-xl md:text-3xl tracking-wide font-semibold"
    >
      Kokila{" "}
      <span style={{ color: COLORS.gold }}>
        Dhiraj Dham
      </span>
    </a>


    {/* Desktop Navigation */}
    <nav
      className="hidden md:flex items-center gap-10"
      style={{ fontFamily: "'Mukta', sans-serif" }}
    >

      {navLinks.map(([label, href]) => (
        <a
          key={href}
          href={href}
          className="
            relative
            text-base
            lg:text-lg
            font-semibold
            transition-all
            duration-300
            hover:-translate-y-1
          "
          style={{ color: COLORS.ivory }}
        >
          {label}

          {/* underline animation */}
          <span
            className="
              absolute
              left-0
              -bottom-2
              w-0
              h-[2px]
              transition-all
              duration-300
              group-hover:w-full
            "
            style={{ backgroundColor: COLORS.gold }}
          />
        </a>
      ))}


      {/* Premium Booking Button */}
      <a
        href={waLink(
          "Hello Kokila Dhiraj Dham, I want to book a room."
        )}
        style={{
          backgroundColor: COLORS.gold,
          color: COLORS.indigoDeep,
        }}
        className="
          px-6
          py-3
          rounded-full
          text-base
          font-bold
          flex
          items-center
          gap-2
          shadow-md
          hover:shadow-xl
          hover:-translate-y-1
          transition-all
          duration-300
        "
      >
        <MessageCircle size={19} />
        Book Now
      </a>

    </nav>


    {/* Mobile Menu Button */}
    <button
      className="md:hidden p-2"
      style={{ color: COLORS.ivory }}
      onClick={() => setNavOpen((v) => !v)}
      aria-label="Toggle menu"
    >
      {navOpen ? <X size={28} /> : <Menu size={28} />}
    </button>

  </div>


  {/* Mobile Menu */}
  {navOpen && (
    <div
      className="
        md:hidden
        px-6
        pb-6
        pt-3
        flex
        flex-col
        gap-5
        shadow-xl
      "
      style={{
        backgroundColor: COLORS.indigoDeep,
        fontFamily: "'Mukta', sans-serif",
      }}
    >

      {navLinks.map(([label, href]) => (
        <a
          key={href}
          href={href}
          onClick={() => setNavOpen(false)}
          className="
            text-lg
            font-semibold
            transition-all
            hover:translate-x-2
          "
          style={{ color: COLORS.ivory }}
        >
          {label}
        </a>
      ))}


      <a
        href={waLink(
          "Hello Kokila Dhiraj Dham, I want to book a room."
        )}
        style={{
          backgroundColor: COLORS.gold,
          color: COLORS.indigoDeep,
        }}
        className="
          px-5
          py-3
          rounded-full
          text-center
          text-lg
          font-bold
          shadow-md
        "
      >
        Book on WhatsApp
      </a>

    </div>
  )}


  {/* Decorative Toran */}
  <Toran tone="gold" />

</header>

      {/* HERO */}
      <section id="home" className="relative min-h-screen flex items-center px-6 md:px-12 overflow-hidden" style={{ backgroundImage: "url('/images/homestay_image.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat",}}>
      {/* Gradient Overlay */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(15,23,42,0.88), rgba(15,23,42,0.65), rgba(15,23,42,0.45))",}}></div>
        <div className="relative z-10 max-w-4xl mx-auto w-full text-center flex flex-col items-center justify-center">
          <div className="flex flex-col items-center text-center">
            <Eyebrow>Homely Stay for Dwarka Pilgrims</Eyebrow>
            <h1 className="text-4xl md:text-6xl leading-tight mb-6 max-w-4xl"style={{ fontFamily: "'Marcellus', serif", color: COLORS.ivory, }}>Rest Easy Near the Gates of{" "}
              <span style={{ color: COLORS.gold }}>Dwarkadhish</span>
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mb-8" style={{ fontFamily: "'Mukta', sans-serif", color: "#E5E7EB", }} >Kokila Dhiraj Dham offers clean, comfortable rooms in the heart of Dwarka. Located at Teen Batti Chowk, just minutes from Dwarkadhish Temple, the bus stand, railway station, and major city landmarks.</p>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <a href={waLink( "Hello Kokila Dhiraj Dham, I want to check room availability and rates.")}className="px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition hover:scale-105"
              style={{backgroundColor: COLORS.gold, color: COLORS.indigoDeep,}}>
              <MessageCircle size={18} />Book on WhatsApp</a>
              <a  href={`tel:+${WA_NUMBER}`} className="px-6 py-3 rounded-lg font-semibold flex items-center gap-2 border transition hover:bg-white/10" style={{ borderColor: COLORS.gold, color: COLORS.ivory, }}><Phone size={18} />Call Now</a>
            </div>
            <div className="flex flex-wrap justify-center gap-10" style={{ fontFamily: "'Mukta', sans-serif" }}>{[[Clock, "24×7", "Check-In & Reception"],[Droplets, "24×7", "Hot Water"],[Users, "5", "Room Types"],].map(([Icon, big, small], i) => (
              <div key={i} className="flex items-center gap-3">
                <Icon size={24} style={{ color: COLORS.gold }} />
                <div className="text-left">
                  <p className="font-semibold text-lg" style={{ color: COLORS.ivory }}>{big}</p>
                  <p className="text-sm" style={{ color: "#D1D5DB" }}>{small}</p>
                </div>
              </div>
            ))}</div>
          </div>
        </div>
      </section>

      <Toran tone="indigo" />

      {/* ABOUT */}
      <Section
  id="about"
  bg="#F8F5EE"
  className="relative overflow-hidden"
>
  {/* Decorative Background */}
  <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>

  <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">

    {/* Left Content */}
    <div>

      <span
        className="inline-block mb-5 px-5 py-2 rounded-full text-sm font-bold tracking-widest uppercase"
        style={{
          backgroundColor: COLORS.gold,
          color: COLORS.indigoDeep,
        }}
      >
        🏨 About Us
      </span>

      <Heading>A Trusted Stay for Every Dwarka Yatra</Heading>

      <p
        className="mt-8 text-lg md:text-xl leading-9 font-medium"
        style={{
          fontFamily: "'Mukta', sans-serif",
          color: COLORS.slate,
        }}
      >
        Kokila Dhiraj Dham is a family-run homestay built especially for
        pilgrims and travelers visiting the sacred city of Dwarka,
        Gujarat. Conveniently located at Teen Batti Chowk, opposite
        Hospital Road and near the Income Tax Office, we offer quick
        access to Dwarkadhish Temple and the city's major transport hubs.
      </p>

      <p
        className="mt-6 text-lg md:text-xl leading-9 font-medium"
        style={{
          fontFamily: "'Mukta', sans-serif",
          color: COLORS.slate,
        }}
      >
        We believe that every guest deserves a peaceful and memorable
        stay. Our clean rooms, warm hospitality, and 24×7 service ensure
        a comfortable experience whether you're visiting for a single
        darshan or an extended pilgrimage.
      </p>

      {/* Feature Cards */}

      <div className="grid grid-cols-2 gap-5 mt-10">

        {[
          ["24×7", "Reception"],
          ["Clean", "Rooms"],
          ["Family", "Friendly"],
          ["Prime", "Location"],
        ].map(([title, subtitle]) => (

          <div
            key={title}
            className="rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            style={{
              background:
                "linear-gradient(135deg,#FFFDF8,#F5EFD9)",
              border: "1px solid #E5D4A7",
            }}
          >
            <h3
              className="text-3xl font-bold"
              style={{
                fontFamily: "'Marcellus', serif",
                color: COLORS.maroon,
              }}
            >
              {title}
            </h3>

            <p
              className="mt-2 text-lg"
              style={{
                fontFamily: "'Mukta', sans-serif",
                color: COLORS.slate,
              }}
            >
              {subtitle}
            </p>
          </div>

        ))}

      </div>

    </div>

    {/* Right Image */}

    <div className="relative">

      {/* Decorative Border */}

      <div
        className="absolute -inset-4 rounded-3xl"
        style={{
          background:
            "linear-gradient(135deg,#D4AF37,#FFF8E1,#D4AF37)",
          opacity: 0.25,
        }}
      ></div>

      <div className="relative overflow-hidden rounded-3xl shadow-2xl group">

        <img
          src="/images/about.webp"
          alt="Kokila Dhiraj Dham"
          className="w-full h-[600px] object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

        {/* Floating Badge */}

        <div
          className="absolute bottom-6 left-6 right-6 rounded-2xl px-6 py-5 backdrop-blur-md"
          style={{
            background: "rgba(255,255,255,0.88)",
          }}
        >
          <h3
            className="text-2xl mb-2"
            style={{
              fontFamily: "'Marcellus', serif",
              color: COLORS.indigo,
            }}
          >
            Experience Comfort & Peace
          </h3>

          <p
            className="text-lg"
            style={{
              fontFamily: "'Mukta', sans-serif",
              color: COLORS.slate,
            }}
          >
            A perfect place for pilgrims and families looking for a clean,
            peaceful, and affordable stay in Dwarka.
          </p>
        </div>

      </div>

    </div>

  </div>
</Section>

      {/* ROOMS & TARIFF */}
      <Section id="rooms" bg="#EFE7D3">
        <Eyebrow>Our Rooms &amp; Tariff</Eyebrow>
        <Heading>Simple, Clean Rooms for Every Group</Heading>
        <p className="mb-10 max-w-2xl" style={{ fontFamily: "'Mukta', sans-serif" }}>
          Every room is checked and cleaned before check-in. Choose what fits your group size and budget.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROOMS.map((room) => {
  const Icon = room.icon;

  return (
    <div
      key={room.name}
      className="group overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-[#E6D9B8]"
    >
      {/* Room Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

        {/* Room Type Badge */}
        <span
          className="absolute top-4 left-4 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wide"
          style={{
            backgroundColor: COLORS.gold,
            color: COLORS.indigoDeep,
          }}
        >
          {room.note}
        </span>

        {/* Price Badge */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-md">
          <span
            className="font-bold text-lg"
            style={{
              color: COLORS.maroon,
              fontFamily: "'Marcellus', serif",
            }}
          >
            ₹{room.price.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3
            className="text-2xl"
            style={{
              fontFamily: "'Marcellus', serif",
              color: COLORS.indigo,
            }}
          >
            {room.name}
          </h3>

          <Icon
            size={26}
            className="transition-transform duration-300 group-hover:rotate-12"
            style={{ color: COLORS.gold }}
          />
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-6">
          {room.features.map((feature) => (
            <span
              key={feature}
              className="px-3 py-2 rounded-full text-xs font-medium"
              style={{
                backgroundColor: "#F8F4E8",
                color: COLORS.slate,
              }}
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Price */}
        <div className="mb-6">
          <span
            className="text-3xl font-bold"
            style={{
              color: COLORS.maroon,
              fontFamily: "'Marcellus', serif",
            }}
          >
            ₹{room.price.toLocaleString("en-IN")}
          </span>

          <span
            className="ml-2 text-sm"
            style={{
              color: COLORS.slate,
              fontFamily: "'Mukta', sans-serif",
            }}
          >
            / night
          </span>
        </div>

        {/* Button */}
        <a
          href={waLink(
            `Hello Kokila Dhiraj Dham, I want to book the ${room.name} (₹${room.price}/night).`
          )}
          className="mt-auto text-center py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
          style={{
            backgroundColor: COLORS.indigo,
            color: COLORS.ivory,
          }}
        >
          Book This Room
        </a>
      </div>
    </div>
  );
})}
        </div>
      </Section>

      {/* NEARBY */}
      <Section id="nearby" bg="#F8F5EE" className="relative overflow-hidden">
  {/* Decorative Background */}
  <div className="absolute -top-20 -left-20 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl"></div>
  <div className="absolute -bottom-24 -right-20 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>

  <div className="relative z-10">
    <div className="relative max-w-5xl mx-auto mb-16">
  {/* Decorative Blur */}
  <div className="absolute -top-8 -left-8 w-40 h-40 bg-yellow-300/20 rounded-full blur-3xl"></div>
  <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-blue-300/20 rounded-full blur-3xl"></div>

  {/* Premium Header Card */}
  <div
    className="relative z-10 text-center rounded-3xl px-8 py-12 border shadow-xl"
    style={{
      background:
        "linear-gradient(135deg, #FFFDF8 0%, #F6F0DE 50%, #FFFDF8 100%)",
      borderColor: "#E7D5A8",
    }}
  >
    {/* Small Premium Badge */}
    <span
      className="inline-block mb-5 px-5 py-2 rounded-full text-sm font-bold tracking-widest uppercase"
      style={{
        backgroundColor: COLORS.gold,
        color: COLORS.indigoDeep,
      }}
    >
      📍 Prime Location
    </span>

    <Eyebrow>Explore The Temple Town</Eyebrow>

    <Heading style={{ fontSize: "67px !important" }}>Places Near Kokila Dhiraj Dham</Heading>

    <p
      className="mt-6 mx-auto max-w-3xl text-lg md:text-xl leading-8 font-medium"
      style={{
        fontFamily: "'Mukta', sans-serif",
        color: COLORS.slate,
      }}
    >
      Our prime location at Teen Batti Chowk keeps you just minutes away
      from Dwarka's famous temples, transport hubs, and important
      landmarks, making your stay comfortable and convenient.
    </p>

    {/* Decorative Divider */}
    <div className="flex items-center justify-center mt-8 gap-3">
      <div
        className="w-20 h-[2px]"
        style={{ backgroundColor: COLORS.gold }}
      ></div>

      <div
        className="w-3 h-3 rounded-full"
        style={{ backgroundColor: COLORS.gold }}
      ></div>

      <div
        className="w-20 h-[2px]"
        style={{ backgroundColor: COLORS.gold }}
      ></div>
    </div>
  </div>
</div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {NEARBY.map((place) => (
        <div
          key={place.name}
          className="group relative overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl border"
          style={{
            background:
              "linear-gradient(135deg,#FFFDF8 0%,#F4EEDB 100%)",
            borderColor: "#E4D5AE",
          }}
        >
          {/* Decorative Circle */}
          <div
            className="absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-10"
            style={{
              backgroundColor: COLORS.gold,
            }}
          />

          <div className="relative z-10">
            {/* Icon */}
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
              style={{
                backgroundColor: COLORS.gold,
              }}
            >
              <Navigation
                size={24}
                style={{
                  color: COLORS.indigoDeep,
                }}
              />
            </div>

            {/* Place */}
            <h3
              className="text-2xl font-bold mb-4"
              style={{
                fontFamily: "'Marcellus', serif",
                color: COLORS.indigo,
              }}
            >
              {place.name}
            </h3>

            {/* Distance Badge */}
            <span
              className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold"
              style={{
                backgroundColor: "#FFFFFF",
                color: COLORS.maroon,
              }}
            >
              📍 {place.distance}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
</Section>

      <Toran tone="indigo" />

      {/* FAQ */}
      <Section
  id="faq"
  bg="#F8F5EE"
  className="relative overflow-hidden"
>
  {/* Background Decoration */}
  <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-200/20 rounded-full blur-3xl"></div>

  <div className="relative z-10">

    {/* Premium Heading */}
    <div className="text-center max-w-4xl mx-auto mb-16">

      <span
        className="inline-block px-5 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-5"
        style={{
          backgroundColor: COLORS.gold,
          color: COLORS.indigoDeep,
        }}
      >
        ❓ Help Center
      </span>

      <Eyebrow>Have Questions?</Eyebrow>

      <Heading>Frequently Asked Questions</Heading>

      <p
        className="mt-6 text-lg md:text-xl leading-8 max-w-3xl mx-auto"
        style={{
          fontFamily: "'Mukta', sans-serif",
          color: COLORS.slate,
        }}
      >
        Everything you need to know before your stay at
        Kokila Dhiraj Dham. If you still have questions,
        we're just a phone call or WhatsApp message away.
      </p>

      <div className="flex justify-center items-center mt-8 gap-3">
        <div
          className="w-16 h-[2px]"
          style={{ backgroundColor: COLORS.gold }}
        />
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: COLORS.gold }}
        />
        <div
          className="w-16 h-[2px]"
          style={{ backgroundColor: COLORS.gold }}
        />
      </div>
    </div>

    {/* FAQ Cards */}
    <div className="max-w-5xl mx-auto space-y-6">

      {FAQS.map((item, i) => (
        <div
          key={i}
          className="group overflow-hidden rounded-3xl border transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
          style={{
            background:
              "linear-gradient(135deg,#FFFDF8 0%,#F6F0DE 100%)",
            borderColor: "#E4D5AE",
          }}
        >
          <button
            onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
            className="w-full flex justify-between items-center px-8 py-6 text-left"
          >
            <div className="flex items-center gap-5">

              <div
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: COLORS.gold,
                }}
              >
                <span
                  style={{
                    color: COLORS.indigoDeep,
                    fontWeight: "bold",
                  }}
                >
                  ?
                </span>
              </div>

              <h3
                className="text-xl md:text-2xl font-bold"
                style={{
                  fontFamily: "'Marcellus', serif",
                  color: COLORS.indigo,
                }}
              >
                {item.q}
              </h3>
            </div>

            <ChevronDown
              size={28}
              style={{
                color: COLORS.maroon,
                transform:
                  openFaq === i
                    ? "rotate(180deg)"
                    : "rotate(0deg)",
                transition: "0.4s",
              }}
            />
          </button>

          <div
            className={`transition-all duration-500 ${
              openFaq === i
                ? "max-h-96 opacity-100"
                : "max-h-0 opacity-0 overflow-hidden"
            }`}
          >
            <div className="px-8 pb-8">

              <div
                className="w-full h-px mb-5"
                style={{
                  backgroundColor: "#E7D7B3",
                }}
              />

              <p
                className="text-lg leading-8"
                style={{
                  fontFamily: "'Mukta', sans-serif",
                  color: COLORS.slate,
                }}
              >
                {item.a}
              </p>

            </div>
          </div>
        </div>
      ))}

    </div>

    {/* Contact Card */}
    <div
      className="max-w-4xl mx-auto mt-16 rounded-3xl p-10 text-center shadow-xl"
      style={{
        background:
          "linear-gradient(135deg,#1E3A5F,#2C4C7A)",
      }}
    >
      <h3
        className="text-3xl mb-4"
        style={{
          color: COLORS.ivory,
          fontFamily: "'Marcellus', serif",
        }}
      >
        Still Have Questions?
      </h3>

      <p
        className="text-lg mb-8"
        style={{
          color: "#D1D5DB",
          fontFamily: "'Mukta', sans-serif",
        }}
      >
        Contact us anytime. Our team is available 24×7 to assist you.
      </p>

      <div className="flex flex-wrap justify-center gap-5">

        <a
          href={waLink("Hello, I have a question about my stay.")}
          className="px-8 py-3 rounded-xl font-semibold transition hover:scale-105"
          style={{
            backgroundColor: COLORS.gold,
            color: COLORS.indigoDeep,
          }}
        >
          WhatsApp Us
        </a>

        <a
          href={`tel:+${WA_NUMBER}`}
          className="px-8 py-3 rounded-xl border transition hover:bg-white/10"
          style={{
            borderColor: COLORS.gold,
            color: COLORS.ivory,
          }}
        >
          Call Now
        </a>

      </div>
    </div>

  </div>
</Section>
      {/* BOOKING */}
      <Section id="booking" bg={COLORS.indigoDeep}>
        <Eyebrow>Reserve Your Stay</Eyebrow>
        <Heading light>Instant Room Booking</Heading>
        <p className="mb-10 max-w-xl" style={{ fontFamily: "'Mukta', sans-serif", color: "#D8DEE9" }}>
          Connect with us directly by phone or WhatsApp for instant reservation.
        </p>
        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl">
          <div className="p-6 rounded-sm" style={{ backgroundColor: "#22335A" }}>
            <MessageCircle size={24} style={{ color: COLORS.gold }} className="mb-3" />
            <h3 className="text-lg mb-2" style={{ fontFamily: "'Marcellus', serif", color: COLORS.ivory }}>
              Book via WhatsApp
            </h3>
            <p className="text-sm mb-4" style={{ fontFamily: "'Mukta', sans-serif", color: "#A9B2C3" }}>
              Send your travel dates and guest count for instant confirmation.
            </p>
            <a
              href={waLink("Hello Kokila Dhiraj Dham, I want to inquire about room availability.")}
              style={{ backgroundColor: COLORS.gold, color: COLORS.indigoDeep }}
              className="inline-block px-5 py-2.5 rounded-sm text-sm font-semibold"
            >
              Chat on WhatsApp
            </a>
          </div>
          <div className="p-6 rounded-sm" style={{ backgroundColor: "#22335A" }}>
            <Phone size={24} style={{ color: COLORS.gold }} className="mb-3" />
            <h3 className="text-lg mb-2" style={{ fontFamily: "'Marcellus', serif", color: COLORS.ivory }}>
              Book via Phone
            </h3>
            <p className="text-sm mb-4" style={{ fontFamily: "'Mukta', sans-serif", color: "#A9B2C3" }}>
              Call our 24×7 reception for group or advance bookings.
            </p>
            <a
              href={`tel:+${WA_NUMBER}`}
              style={{ borderColor: COLORS.gold, color: COLORS.ivory }}
              className="inline-block px-5 py-2.5 rounded-sm text-sm font-semibold border"
            >
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </Section>

      {/* CONTACT / MAP */}
      <Section
  id="contact"
  bg="#F8F5EE"
  className="relative overflow-hidden"
>
  {/* Decorative Background */}
  <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>

  <div className="relative z-10">

    {/* Header */}
    <div className="text-center max-w-4xl mx-auto mb-16">

      <span
        className="inline-block px-5 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-5"
        style={{
          backgroundColor: COLORS.gold,
          color: COLORS.indigoDeep,
        }}
      >
        📍 Contact & Location
      </span>

      <Eyebrow>Find Us</Eyebrow>

      <Heading>Visit Kokila Dhiraj Dham</Heading>

      <p
        className="mt-6 text-lg md:text-xl leading-8 max-w-3xl mx-auto"
        style={{
          fontFamily: "'Mukta', sans-serif",
          color: COLORS.slate,
        }}
      >
        Located in the heart of Dwarka, our homestay offers easy access to
        Dwarkadhish Temple, transportation, and nearby attractions.
      </p>

      <div className="flex justify-center items-center mt-8 gap-3">
        <div
          className="w-16 h-[2px]"
          style={{ backgroundColor: COLORS.gold }}
        ></div>

        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: COLORS.gold }}
        ></div>

        <div
          className="w-16 h-[2px]"
          style={{ backgroundColor: COLORS.gold }}
        ></div>
      </div>
    </div>

    {/* Contact Grid */}

    <div className="grid lg:grid-cols-2 gap-10 items-stretch">

      {/* Contact Card */}

      <div
        className="rounded-3xl p-10 shadow-xl border transition hover:shadow-2xl"
        style={{
          background:
            "linear-gradient(135deg,#FFFDF8 0%,#F6F0DE 100%)",
          borderColor: "#E7D5A8",
        }}
      >

        <div className="space-y-8">

          {/* Address */}

          <div className="flex gap-5">

            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shrink-0"
              style={{
                backgroundColor: COLORS.gold,
              }}
            >
              <MapPin
                size={28}
                style={{ color: COLORS.indigoDeep }}
              />
            </div>

            <div>

              <h3
                className="text-2xl font-bold mb-2"
                style={{
                  fontFamily: "'Marcellus', serif",
                  color: COLORS.indigo,
                }}
              >
                Address
              </h3>

              <p
                className="text-lg leading-8"
                style={{
                  fontFamily: "'Mukta', sans-serif",
                  color: COLORS.slate,
                }}
              >
                {ADDRESS}
              </p>

            </div>

          </div>

          {/* Phone */}

          <div className="flex gap-5">

            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shrink-0"
              style={{
                backgroundColor: COLORS.gold,
              }}
            >
              <Phone
                size={28}
                style={{ color: COLORS.indigoDeep }}
              />
            </div>

            <div>

              <h3
                className="text-2xl font-bold mb-2"
                style={{
                  fontFamily: "'Marcellus', serif",
                  color: COLORS.indigo,
                }}
              >
                Phone
              </h3>

              <a
                href={`tel:+${WA_NUMBER}`}
                className="text-lg hover:underline"
                style={{
                  color: COLORS.slate,
                }}
              >
                {PHONE_DISPLAY}
              </a>

            </div>

          </div>

          {/* Reception */}

          <div className="flex gap-5">

            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shrink-0"
              style={{
                backgroundColor: COLORS.gold,
              }}
            >
              <Clock
                size={28}
                style={{ color: COLORS.indigoDeep }}
              />
            </div>

            <div>

              <h3
                className="text-2xl font-bold mb-2"
                style={{
                  fontFamily: "'Marcellus', serif",
                  color: COLORS.indigo,
                }}
              >
                Reception

              </h3>

              <p
                className="text-lg"
                style={{
                  fontFamily: "'Mukta', sans-serif",
                  color: COLORS.slate,
                }}
              >
                Open 24 Hours
                <br />
                Check-In Anytime
              </p>

            </div>

          </div>

        </div>

        {/* Buttons */}

        <div className="flex flex-wrap gap-5 mt-10">

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              ADDRESS
            )}`}
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 rounded-xl font-semibold transition hover:scale-105"
            style={{
              backgroundColor: COLORS.indigo,
              color: COLORS.ivory,
            }}
          >
            🗺 Get Directions
          </a>

          <a
            href={waLink("Hello, I want to book a room.")}
            className="px-8 py-4 rounded-xl font-semibold transition hover:scale-105"
            style={{
              backgroundColor: COLORS.gold,
              color: COLORS.indigoDeep,
            }}
          >
            WhatsApp Us
          </a>

        </div>

      </div>

      {/* Google Map */}

      <div
        className="overflow-hidden rounded-3xl shadow-2xl border"
        style={{
          borderColor: "#E7D5A8",
        }}
      >

        <iframe
          title="Kokila Dhiraj Dham Location"
          width="100%"
          height="100%"
          style={{
            border: 0,
            minHeight: "520px",
          }}
          loading="lazy"
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            ADDRESS
          )}&output=embed`}
        />

      </div>

    </div>

  </div>
</Section>
      <Toran tone="gold" />

      {/* FOOTER */}
      <footer
  className="relative overflow-hidden"
  style={{
    background:
      "linear-gradient(135deg,#0F172A 0%,#1E3A5F 60%,#243B63 100%)",
  }}
>
  {/* Decorative Background */}
  <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16">

    <div className="grid md:grid-cols-4 gap-12">

      {/* Hotel Info */}
      <div>

        <h3
          className="text-3xl mb-5"
          style={{
            fontFamily: "'Marcellus', serif",
            color: COLORS.ivory,
          }}
        >
          Kokila Dhiraj Dham
        </h3>

        <p
          className="text-lg leading-8"
          style={{
            fontFamily: "'Mukta', sans-serif",
            color: "#CBD5E1",
          }}
        >
          Experience a peaceful and comfortable stay in the
          holy city of Dwarka. Clean rooms, warm hospitality,
          and a perfect location for every pilgrim.
        </p>

      </div>

      {/* Quick Links */}

      <div>

        <h4
          className="text-2xl mb-5"
          style={{
            fontFamily: "'Marcellus', serif",
            color: COLORS.gold,
          }}
        >
          Quick Links
        </h4>

        <ul
          className="space-y-3 text-lg"
          style={{
            fontFamily: "'Mukta', sans-serif",
          }}
        >
          {[
            "Home",
            "About",
            "Rooms",
            "Nearby",
            "FAQ",
            "Contact",
          ].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="transition hover:text-yellow-400"
                style={{
                  color: "#CBD5E1",
                }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

      </div>

      {/* Contact */}

      <div>

        <h4
          className="text-2xl mb-5"
          style={{
            fontFamily: "'Marcellus', serif",
            color: COLORS.gold,
          }}
        >
          Contact
        </h4>

        <div
          className="space-y-5 text-lg"
          style={{
            fontFamily: "'Mukta', sans-serif",
            color: "#CBD5E1",
          }}
        >

          <div className="flex gap-3 items-start">
            <Phone
              size={22}
              style={{ color: COLORS.gold }}
            />
            <span>{PHONE_DISPLAY}</span>
          </div>

          <div className="flex gap-3 items-start">
            <MapPin
              size={22}
              style={{ color: COLORS.gold }}
            />
            <span>{ADDRESS}</span>
          </div>

          <div className="flex gap-3 items-start">
            <Clock
              size={22}
              style={{ color: COLORS.gold }}
            />
            <span>Open 24×7</span>
          </div>

        </div>

      </div>

      {/* CTA */}

      <div>

        <h4
          className="text-2xl mb-5"
          style={{
            fontFamily: "'Marcellus', serif",
            color: COLORS.gold,
          }}
        >
          Book Your Stay
        </h4>

        <p
          className="text-lg mb-6"
          style={{
            color: "#CBD5E1",
            fontFamily: "'Mukta', sans-serif",
          }}
        >
          Reserve your room instantly through WhatsApp or call us directly.
        </p>

        <div className="space-y-4">

          <a
            href={waLink(
              "Hello Kokila Dhiraj Dham, I want to book a room."
            )}
            className="block text-center py-3 rounded-xl font-semibold transition hover:scale-105"
            style={{
              backgroundColor: COLORS.gold,
              color: COLORS.indigoDeep,
            }}
          >
            📲 Book on WhatsApp
          </a>

          <a
            href={`tel:+${WA_NUMBER}`}
            className="block text-center py-3 rounded-xl border transition hover:bg-white/10"
            style={{
              borderColor: COLORS.gold,
              color: COLORS.ivory,
            }}
          >
            📞 Call Now
          </a>

        </div>

      </div>

    </div>

    {/* Divider */}

    <div
      className="my-12"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.12)",
      }}
    />

    {/* Bottom Footer */}

    <div className="flex flex-col md:flex-row justify-between items-center gap-4">

      <p
        className="text-base"
        style={{
          color: "#94A3B8",
          fontFamily: "'Mukta', sans-serif",
        }}
      >
        © {new Date().getFullYear()} Kokila Dhiraj Dham. All Rights Reserved.
      </p>

      <p
        className="text-base"
        style={{
          color: "#94A3B8",
          fontFamily: "'Mukta', sans-serif",
        }}
      >
        Designed & Developed by{" "}
        <span
          style={{
            color: COLORS.gold,
            fontWeight: "700",
          }}
        >
          BrainX Software
        </span>
      </p>

    </div>

  </div>
</footer>

      {/* Floating WhatsApp button */}
      <a
        href={waLink("Hello Kokila Dhiraj Dham, I have an enquiry.")}
        className="fixed bottom-6 right-6 rounded-full p-4 shadow-lg z-40"
        style={{ backgroundColor: "#25D366" }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} color="#fff" />
      </a>
    </div>
  );
}
