import React, { useState } from "react";

// NOTE: This is a single-file React landing page using Tailwind classes only (no external UI kit),
// so you can drop it into any React/Vite/Next project and it will look great.
// Replace all PLACEHOLDER text (PRODUCT_NAME, TAGLINE, etc.) with your real content.

export default function ProductLandingPage() {
  const [email, setEmail] = useState("");

  const features = [
    {
      title: "Fast & Lightweight",
      desc: "Tiny footprint with optimized build so your users get instant response.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: "One‑Click Deploy",
      desc: "Drop-in binary / script with zero-fuss setup and clean docs.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" />
        </svg>
      ),
    },
    {
      title: "API First",
      desc: "Simple REST hooks so you can automate and extend easily.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10v10H7zM3 3h4v4H3zM17 17h4v4h-4z" />
        </svg>
      ),
    },
    {
      title: "Secure by Design",
      desc: "Input validation, logging, and audit-friendly defaults.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c2.21 0 4-1.79 4-4V5l-4-2-4 2v3c0 2.21 1.79 4 4 4z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 10v6a7 7 0 0014 0v-6" />
        </svg>
      ),
    },
  ];

  const faqs = [
    {
      q: "Is this tool legal to use?",
      a: "Yes — when used for authorized testing and research, as outlined in your local laws and client agreements. Always obtain written permission before any security testing.",
    },
    {
      q: "How do I get updates?",
      a: "Customers receive email notifications with download links and release notes. You can also subscribe to our status feed.",
    },
    {
      q: "What are the system requirements?",
      a: "Linux x64 or macOS arm64/x64 recommended; Windows build available. Requires network access and basic CLI tools.",
    },
    {
      q: "Do you offer refunds?",
      a: "Yes, within 14 days if the product doesn't match the description and our support cannot resolve your issue.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Top Bar / Notice */}
      <div className="w-full text-center text-xs sm:text-sm bg-slate-900 text-white py-2 px-4">
        For ethical/authorized use only. By downloading you agree to the Terms & EULA.
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/50 border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white grid place-items-center font-bold">P</div>
            <span className="font-semibold">PRODUCT_NAME</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#pricing" className="hover:text-slate-900">Pricing</a>
            <a href="#demo" className="hover:text-slate-900">Live Demo</a>
            <a href="#faq" className="hover:text-slate-900">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#buy" className="px-3 py-2 rounded-xl border border-slate-300 hover:border-slate-400 text-sm">Docs</a>
            <a href="#buy" className="px-3 py-2 rounded-xl bg-slate-900 text-white text-sm shadow hover:shadow-md">Buy Now</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-14">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {"Launch your tool with a \n"}
              <span className="inline-block bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">polished landing page</span>
            </h1>
            <p className="mt-5 text-slate-600 text-base sm:text-lg">
              TAGLINE: A short, crisp sentence that explains your product. Example: "A fast, ethical security testing utility for pros."
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="#buy" className="px-5 py-3 rounded-2xl bg-slate-900 text-white text-sm sm:text-base shadow hover:shadow-lg">Buy License</a>
              <a href="#demo" className="px-5 py-3 rounded-2xl border border-slate-300 text-slate-800 text-sm sm:text-base hover:border-slate-400">Try Live Demo</a>
            </div>
            <div className="mt-4 text-xs text-slate-500">No subscription required • Free updates for 1 year • VAT invoices</div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl border border-slate-200 shadow-sm bg-white overflow-hidden">
              {/* Replace the placeholder with your product screenshot */}
              <div className="w-full h-full grid place-items-center text-slate-400">
                <div className="text-center px-6">
                  <div className="font-semibold text-slate-600">Product Screenshot</div>
                  <div className="text-sm">Drop an image or plug an iframe/video here</div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl border border-slate-200 shadow px-4 py-3 text-xs">
              <span className="font-semibold">Trusted by 1,200+ users</span>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center opacity-70">
          {" ".repeat(4).split(" ").map((_, i) => (
            <div key={i} className="h-10 rounded-xl bg-slate-100 border border-slate-200 grid place-items-center text-xs">Logo {i+1}</div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Why {"PRODUCT_NAME"}?</h2>
        <p className="mt-3 text-slate-600 max-w-2xl">Explain the core value in 1–2 lines. Focus on results your customers care about.</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => (
            <div key={idx} className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow">
              <div className="w-10 h-10 rounded-xl bg-slate-900/90 text-white grid place-items-center mb-4">
                {f.icon}
              </div>
              <div className="font-semibold">{f.title}</div>
              <div className="mt-1 text-sm text-slate-600">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Live Demo</h3>
            <p className="mt-2 text-slate-600">Embed a safe, read-only demo or GIF to showcase how it works.</p>
            <div className="mt-6 aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 bg-black/90 grid place-items-center text-white">
              <div className="text-sm opacity-80">Replace with iframe/video (YouTube, Loom, etc.)</div>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="text-sm font-semibold">Quick Start</div>
            <ol className="mt-3 space-y-3 text-sm text-slate-700 list-decimal list-inside">
              <li>Download the build for your OS.</li>
              <li>Run <code className="px-1 py-0.5 bg-slate-100 rounded">./tool --help</code> to see options.</li>
              <li>Authenticate with your license key.</li>
              <li>Follow docs to connect targets you own or have permission to test.</li>
            </ol>
            <div className="mt-4 text-xs text-slate-500">⚠️ Only test systems you are authorized to test.</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h3 className="text-2xl font-bold tracking-tight">Simple Pricing</h3>
        <p className="mt-2 text-slate-600">Choose a plan that fits your work. All plans include updates for 12 months.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Solo",
              price: "$49",
              perks: ["1 user", "Commercial license", "Email support"],
              cta: "Buy Solo",
              popular: false,
            },
            {
              name: "Team",
              price: "$149",
              perks: ["Up to 5 users", "Priority support", "Private builds"],
              cta: "Buy Team",
              popular: true,
            },
            {
              name: "Enterprise",
              price: "Custom",
              perks: ["Unlimited users", "SLA & onboarding", "Custom features"],
              cta: "Contact Sales",
              popular: false,
            },
          ].map((p, i) => (
            <div key={i} className={`rounded-2xl border ${p.popular ? "border-slate-900" : "border-slate-200"} bg-white p-6 shadow-sm hover:shadow-md relative`}>
              {p.popular && (
                <span className="absolute -top-3 left-6 text-xs bg-slate-900 text-white px-2 py-1 rounded-full">Most Popular</span>
              )}
              <div className="flex items-baseline gap-2">
                <div className="text-lg font-semibold">{p.name}</div>
                <div className="ml-auto text-2xl font-bold">{p.price}</div>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {p.perks.map((perk, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
              <a href="#buy" className={`mt-6 inline-block w-full text-center px-4 py-2.5 rounded-xl ${p.popular ? "bg-slate-900 text-white" : "border border-slate-300"}`}>{p.cta}</a>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h3 className="text-2xl font-bold tracking-tight">What users say</h3>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {[1,2,3].map((t) => (
            <figure key={t} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <blockquote className="text-slate-700 text-sm">“Add a short testimonial about outcomes. Keep it real and specific.”</blockquote>
              <figcaption className="mt-4 text-xs text-slate-500">— Jane D., Security Engineer</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <h3 className="text-2xl font-bold tracking-tight">FAQ</h3>
        <div className="mt-6 divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
          {faqs.map((f, i) => (
            <details key={i} className="group open:bg-slate-50">
              <summary className="cursor-pointer list-none px-5 py-4 flex items-center justify-between">
                <span className="font-medium">{f.q}</span>
                <svg className="w-5 h-5 transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6"/></svg>
              </summary>
              <div className="px-5 pb-5 text-sm text-slate-700">{f.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16" id="buy">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-10 shadow-sm">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h4 className="text-xl font-semibold">Get the latest release & discounts</h4>
              <p className="mt-1 text-slate-600 text-sm">We’ll email you a download link and license options.</p>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); alert(`Thanks! We'll be in touch at ${email}.`); setEmail(""); }}
              className="flex gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300"
              />
              <button className="px-5 py-3 rounded-xl bg-slate-900 text-white">Notify me</button>
            </form>
          </div>
          <div className="mt-3 text-xs text-slate-500">By continuing you agree to our <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 text-sm text-slate-600 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-slate-900 text-white grid place-items-center font-bold">P</div>
              <span className="font-semibold">PRODUCT_NAME</span>
            </div>
            <p className="mt-3 text-xs">Short company bio. Include a postal address for compliance if you sell software online.</p>
          </div>
          <div>
            <div className="font-semibold">Product</div>
            <ul className="mt-2 space-y-1 text-xs">
              <li><a href="#features" className="hover:underline">Features</a></li>
              <li><a href="#pricing" className="hover:underline">Pricing</a></li>
              <li><a href="#demo" className="hover:underline">Demo</a></li>
              <li><a href="#faq" className="hover:underline">FAQ</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Company</div>
            <ul className="mt-2 space-y-1 text-xs">
              <li><a href="#" className="hover:underline">About</a></li>
              <li><a href="#" className="hover:underline">Contact</a></li>
              <li><a href="#" className="hover:underline">Terms</a></li>
              <li><a href="#" className="hover:underline">Privacy</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Legal</div>
            <ul className="mt-2 space-y-1 text-xs">
              <li>For authorized/ethical use only.</li>
              <li>Complies with local laws and client agreements.</li>
              <li>Report abuse: abuse@example.com</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-slate-500 pb-10">© {new Date().getFullYear()} Your Company. All rights reserved.</div>
      </footer>
    </div>
  );
}
