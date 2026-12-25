import { useState } from 'react';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Header } from './components/Header';
import { ImagePlaceholder } from './components/ImagePlaceholder';
import { QuoteForm } from './components/QuoteForm';
import { COMPANY, SERVICES, WHY_CHOOSE_US } from './data/company';

function ServiceDiagramIcon({ id }: { id: string }) {
  switch (id) {
    case 'sliding-doors':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" stroke="#0b0b0c" strokeWidth="1.75" />
          <line x1="16" y1="5" x2="16" y2="27" stroke="#0b0b0c" strokeWidth="1.5" />
          <path d="M10 16H13M19 16H22" stroke="#f2c21a" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'cubicle-showers':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" stroke="#0b0b0c" strokeWidth="1.75" />
          <line x1="14" y1="5" x2="14" y2="27" stroke="#0b0b0c" strokeWidth="1.5" />
          <path d="M9 10L11 8M18 10L23 5" stroke="#f2c21a" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'frameless-showers':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <path d="M6 6H26V26H6V6Z" stroke="#0b0b0c" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="18" y1="6" x2="18" y2="26" stroke="#0b0b0c" strokeWidth="1.75" />
          <rect x="16.5" y="10" width="3" height="2.5" fill="#f2c21a" />
          <rect x="16.5" y="20" width="3" height="2.5" fill="#f2c21a" />
        </svg>
      );
    case 'garage-doors':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <rect x="3" y="6" width="26" height="20" stroke="#0b0b0c" strokeWidth="1.75" />
          <line x1="5" y1="11" x2="27" y2="11" stroke="#0b0b0c" strokeWidth="1.25" />
          <line x1="5" y1="16" x2="27" y2="16" stroke="#f2c21a" strokeWidth="1.5" />
          <line x1="5" y1="21" x2="27" y2="21" stroke="#0b0b0c" strokeWidth="1.25" />
        </svg>
      );
    case 'aluminium-windows':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" stroke="#0b0b0c" strokeWidth="1.75" />
          <line x1="16" y1="6" x2="16" y2="26" stroke="#0b0b0c" strokeWidth="1.5" />
          <line x1="4" y1="16" x2="28" y2="16" stroke="#0b0b0c" strokeWidth="1.5" />
          <rect x="7" y="9" width="6" height="4" fill="#f2c21a" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <rect x="7" y="4" width="18" height="24" stroke="#0b0b0c" strokeWidth="1.75" />
          <rect x="10" y="7" width="12" height="9" stroke="#0b0b0c" strokeWidth="1.25" />
          <circle cx="21" cy="17" r="1.5" fill="#f2c21a" />
        </svg>
      );
  }
}

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  const handleRequestServiceQuote = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const quoteEl = document.getElementById('quote-form');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0b0b0c]">
      <Header />

      <main>
        {/* Hero Section — Black & Yellow Architectural Showcase */}
        <section className="relative overflow-hidden border-b border-neutral-800 bg-[#0b0b0c] text-white architectural-grid">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3 text-sm font-medium text-[#f2c21a]">
                  <span className="inline-block h-0.5 w-8 bg-[#f2c21a]" aria-hidden="true" />
                  <span>{COMPANY.shortLocation} · Custom Aluminium Fabrication</span>
                </div>

                <h1
                  className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  Strong. Stylish. Built to Last - Aluminium Solutions in Harare
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                  Precision-crafted sliding doors, cubicle and frameless showers, garage doors,
                  aluminium windows, and entrance doors made at our Graniteside workshop for homes
                  and businesses across Harare.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#quote-form"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#f2c21a] px-6 py-3 text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#e0b212] whitespace-nowrap"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={COMPANY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-neutral-700 bg-[#141416] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#f2c21a] hover:text-[#f2c21a] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#f2c21a]" aria-hidden="true" />
                    <span>WhatsApp {COMPANY.phoneDisplay}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-neutral-300">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#f2c21a] transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#f2c21a]" aria-hidden="true" />
                    <span>{COMPANY.email}</span>
                  </a>
                </div>
              </div>

              {/* Custom Architectural Elevation Design echoing the Lightframe Logo */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-neutral-800 bg-[#141416] p-6 sm:p-8">
                  <svg
                    viewBox="0 0 380 300"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Lightframe architectural roofline, 4-pane window, and sliding door design"
                  >
                    {/* Golden Sun behind Roofline (echoing the Lightframe logo) */}
                    <path
                      d="M222 72 A38 38 0 0 1 292 88 L268 74 Z"
                      fill="#f2c21a"
                    />
                    <circle cx="256" cy="70" r="34" fill="#f2c21a" opacity="0.95" />

                    {/* Architectural Rooflines */}
                    <path
                      d="M28 106 L154 28 L280 106"
                      fill="#141416"
                      stroke="#ffffff"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M188 48 L216 32 L338 106"
                      fill="none"
                      stroke="#a3a3a3"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Chimney */}
                    <rect
                      x="78"
                      y="50"
                      width="18"
                      height="24"
                      fill="#141416"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                    />

                    {/* Signature 4-Pane Yellow Window */}
                    <g transform="translate(139, 64)">
                      <rect x="0" y="0" width="13" height="13" fill="#f2c21a" />
                      <rect x="17" y="0" width="13" height="13" fill="#f2c21a" />
                      <rect x="0" y="17" width="13" height="13" fill="#f2c21a" />
                      <rect x="17" y="17" width="13" height="13" fill="#f2c21a" />
                    </g>

                    {/* Architectural Frame Elevation below Roof */}
                    <rect
                      x="38"
                      y="116"
                      width="304"
                      height="162"
                      fill="#0b0b0c"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />

                    {/* Left Casement Window Section */}
                    <rect
                      x="50"
                      y="128"
                      width="84"
                      height="96"
                      fill="#18181b"
                      stroke="#d4d4d8"
                      strokeWidth="1.5"
                    />
                    <line x1="50" y1="176" x2="134" y2="176" stroke="#d4d4d8" strokeWidth="1.25" />
                    <rect
                      x="50"
                      y="232"
                      width="84"
                      height="34"
                      fill="#141416"
                      stroke="#52525b"
                      strokeWidth="1.25"
                    />

                    {/* Twin Sliding Aluminium Doors */}
                    <rect
                      x="146"
                      y="128"
                      width="90"
                      height="138"
                      fill="#18181b"
                      stroke="#ffffff"
                      strokeWidth="1.75"
                    />
                    <rect
                      x="240"
                      y="128"
                      width="90"
                      height="138"
                      fill="#18181b"
                      stroke="#ffffff"
                      strokeWidth="1.75"
                    />

                    {/* Subtle glass reflection lines */}
                    <line x1="162" y1="162" x2="192" y2="134" stroke="#f2c21a" strokeWidth="1.5" opacity="0.7" />
                    <line x1="162" y1="180" x2="208" y2="134" stroke="#52525b" strokeWidth="1.25" />
                    <line x1="256" y1="162" x2="286" y2="134" stroke="#f2c21a" strokeWidth="1.5" opacity="0.7" />
                    <line x1="256" y1="180" x2="302" y2="134" stroke="#52525b" strokeWidth="1.25" />

                    {/* Door Handles in Yellow */}
                    <line
                      x1="226"
                      y1="184"
                      x2="226"
                      y2="210"
                      stroke="#f2c21a"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <line
                      x1="250"
                      y1="184"
                      x2="250"
                      y2="210"
                      stroke="#f2c21a"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="mt-5 grid grid-cols-3 gap-4 border-t border-neutral-800 pt-5 text-left">
                    <div>
                      <p className="text-xs text-neutral-400">Workshop</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">Graniteside</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400">Phone Quote</p>
                      <p className="mt-0.5 text-sm font-semibold text-[#f2c21a]">Free Estimate</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400">Service Area</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">All Harare</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4 space-y-3">
                <span className="inline-block h-1 w-10 bg-[#f2c21a]" aria-hidden="true" />
                <h2 className="text-2xl font-bold tracking-tight text-[#0b0b0c] sm:text-3xl">
                  About Us
                </h2>
                <p className="text-sm font-medium text-neutral-500">
                  {COMPANY.location}
                </p>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-4 text-base leading-relaxed text-neutral-600">
                  <p>
                    Lightframe Aluminium is a trusted aluminium fabrication and installation company
                    based in Graniteside, Harare. We manufacture and fit quality doors, windows,
                    shower enclosures, and garage doors built to suit modern Zimbabwean homes,
                    renovations, and commercial properties.
                  </p>
                  <p>
                    From initial measurements to final sealing and hardware alignment, our team
                    focuses on clean workmanship, reliable materials, and honest communication so
                    every installation looks sharp and performs smoothly for years.
                  </p>
                </div>

                <div className="grid gap-4 border-t border-neutral-200 pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-sm font-semibold text-[#0b0b0c]">Doors &amp; Windows</p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                      Sliding, hinged, casement, and commercial shopfronts made to measure.
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0b0b0c]">Shower Enclosures</p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                      Framed cubicles and 10mm toughened frameless glass showers.
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0b0b0c]">Garage Doors</p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                      Durable, low-maintenance aluminium garage doors built for security.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="border-b border-neutral-200 bg-[#f7f7f6] architectural-grid-light"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl space-y-2">
                <span className="inline-block h-1 w-10 bg-[#f2c21a]" aria-hidden="true" />
                <h2 className="text-2xl font-bold tracking-tight text-[#0b0b0c] sm:text-3xl">
                  Our Services
                </h2>
                <p className="text-base text-neutral-600">
                  Custom-made aluminium and glass installations tailored to your exact openings.
                  Click any photo slot to upload and preview your own service photos.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-[#0b0b0c]"
                >
                  <div>
                    <ImagePlaceholder
                      storageKey={`service-${service.id}`}
                      label={service.placeholderLabel}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="mt-5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-lg font-semibold tracking-tight text-[#0b0b0c]">
                          {service.number}. {service.title}
                        </h3>
                        <ServiceDiagramIcon id={service.id} />
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-neutral-100 pt-4">
                    <button
                      type="button"
                      onClick={() => handleRequestServiceQuote(service.title)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0b0b0c] hover:text-neutral-600 transition-colors cursor-pointer"
                    >
                      <span>Request quote for {service.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#d4a406]" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section — High-Contrast Black & Yellow */}
        <section id="why-us" className="border-b border-neutral-800 bg-[#0b0b0c] text-white architectural-grid">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block h-1 w-10 bg-[#f2c21a]" aria-hidden="true" />
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Why Choose Us
              </h2>
              <p className="text-base text-neutral-300">
                Straightforward workmanship and dependable service from our Graniteside workshop.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.number}
                  className="rounded-xl border border-neutral-800 bg-[#141416] p-5 transition-colors hover:border-[#f2c21a]/60"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-[#f2c21a] text-xs font-bold text-[#0b0b0c] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quotations & Get a Free Quote Section */}
        <section
          id="quotations"
          className="border-b border-neutral-200 bg-white architectural-grid-light"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <span className="inline-block h-1 w-10 bg-[#f2c21a]" aria-hidden="true" />
                  <h2 className="text-2xl font-bold tracking-tight text-[#0b0b0c] sm:text-3xl">
                    Quotations
                  </h2>
                  <p className="text-base leading-relaxed text-neutral-600">
                    We keep pricing clear from the first call so you know what to expect before any
                    work begins.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl border border-[#0b0b0c] bg-[#0b0b0c] p-5 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-white">
                        Free Phone, WhatsApp &amp; Email Quote
                      </h3>
                      <span className="text-xs font-semibold text-[#f2c21a] whitespace-nowrap">
                        Free
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                      Send your approximate measurements, photos, or project list by phone or
                      WhatsApp on{' '}
                      <span className="font-semibold text-[#f2c21a]">{COMPANY.phoneDisplay}</span>{' '}
                      or email{' '}
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="font-semibold text-[#f2c21a] hover:underline"
                      >
                        {COMPANY.email}
                      </a>{' '}
                      for a free estimate.
                    </p>
                  </div>

                  <div className="rounded-xl border border-neutral-200 bg-white p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#0b0b0c]">
                        House Visit / Site Visit
                      </h3>
                      <span className="text-xs font-semibold text-neutral-600 whitespace-nowrap">
                        Fee Applies
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      Need our team to come out to your home or site in Harare for on-site
                      measurements and consultation? A site visit charge applies to cover travel to
                      your location.
                    </p>
                  </div>
                </div>
              </div>

              <div id="quote-form" className="lg:col-span-7">
                <QuoteForm selectedService={selectedService} />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-[#f7f7f6]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="inline-block h-1 w-10 bg-[#f2c21a]" aria-hidden="true" />
                  <h2 className="text-2xl font-bold tracking-tight text-[#0b0b0c] sm:text-3xl">
                    Contact Us
                  </h2>
                  <p className="text-base text-neutral-600">
                    Visit our workshop in Graniteside, call us directly, send an email, or message
                    us on WhatsApp.
                  </p>
                </div>

                <dl className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-neutral-200 bg-white p-5">
                    <dt className="flex items-center gap-2.5 text-xs font-medium text-neutral-600">
                      <span className="flex h-7 w-7 items-center justify-center rounded bg-[#0b0b0c] text-[#f2c21a]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>Address</span>
                    </dt>
                    <dd className="mt-3 text-sm font-medium leading-relaxed text-[#0b0b0c]">
                      {COMPANY.location}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-neutral-200 bg-white p-5">
                    <dt className="flex items-center gap-2.5 text-xs font-medium text-neutral-600">
                      <span className="flex h-7 w-7 items-center justify-center rounded bg-[#0b0b0c] text-[#f2c21a]">
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>Phone / WhatsApp</span>
                    </dt>
                    <dd className="mt-3 text-sm font-medium text-[#0b0b0c]">
                      <a href={COMPANY.phoneHref} className="hover:underline">
                        {COMPANY.phoneDisplay}
                      </a>
                    </dd>
                  </div>

                  <div className="rounded-xl border border-neutral-200 bg-white p-5 sm:col-span-2">
                    <dt className="flex items-center gap-2.5 text-xs font-medium text-neutral-600">
                      <span className="flex h-7 w-7 items-center justify-center rounded bg-[#0b0b0c] text-[#f2c21a]">
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>Company Email</span>
                    </dt>
                    <dd className="mt-3 text-sm sm:text-base font-semibold text-[#0b0b0c]">
                      <a href={`mailto:${COMPANY.email}`} className="hover:underline">
                        {COMPANY.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-neutral-800 bg-[#0b0b0c] p-6 sm:p-8 text-white space-y-4">
                  <h3 className="text-lg font-semibold text-white">
                    Chat on WhatsApp or Email Us
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-300">
                    Fastest way to send window or door measurements, request a free phone quote,
                    or book a Harare site visit.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={COMPANY.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#f2c21a] px-5 py-2.5 text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#e0b212] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Message on WhatsApp</span>
                    </a>

                    <a
                      href={COMPANY.phoneHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-neutral-700 bg-[#141416] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#f2c21a] hover:text-[#f2c21a] whitespace-nowrap"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#f2c21a]" aria-hidden="true" />
                      <span>Call {COMPANY.phoneDisplay}</span>
                    </a>

                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-neutral-700 bg-[#141416] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#f2c21a] hover:text-[#f2c21a] whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#f2c21a]" aria-hidden="true" />
                      <span>Email Us</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-800 bg-[#0b0b0c] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="block h-10 w-24 overflow-hidden rounded-md bg-white shrink-0">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.48.50_20532909.jpeg"
                alt={COMPANY.name}
                className="h-full w-full object-cover object-[50%_47%] scale-[1.28]"
              />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{COMPANY.name}</p>
              <p className="mt-0.5 text-xs text-neutral-400">{COMPANY.location}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-400">
            <a href={COMPANY.phoneHref} className="hover:text-[#f2c21a] transition-colors">
              {COMPANY.phoneDisplay}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="hover:text-[#f2c21a] transition-colors">
              {COMPANY.email}
            </a>
            <span>© {new Date().getFullYear()} {COMPANY.name}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
