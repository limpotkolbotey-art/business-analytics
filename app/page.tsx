import Image from "next/image";

export default function HomePage() {
  const featureCards = [
    {
      title: "Smart Sales Tracking",
      description:
        "Track every transaction and manage your sales records easily with a clean and simple dashboard.",
      image: "/images/feature-sales.jpg",
    },
    {
      title: "Revenue Analytics",
      description:
        "Analyze sales performance, discover trends, and understand business growth clearly.",
      image: "/images/feature-revenue.jpg",
    },
    {
      title: "Business Insights",
      description:
        "Use intelligent business insights to support better decisions for your company.",
      image: "/images/feature-insights.jpg",
    },
  ];

  const pricingPlans = [
    {
      name: "Free",
      price: "$0 / month",
      highlighted: false,
      features: [
        "Sales tracking",
        "Basic revenue dashboard",
        "Up to 100 transactions",
        "Simple analytics charts",
        "Business profile management",
        "Email support",
      ],
    },
    {
      name: "Plus (Most Popular)",
      price: "$19 / month",
      highlighted: true,
      features: [
        "Unlimited transactions",
        "Advanced analytics dashboard",
        "Sales trends (daily / monthly)",
        "Product performance insights",
        "Data filtering & search",
        "Priority support",
      ],
    },
    {
      name: "Pro",
      price: "$49 / month",
      highlighted: false,
      features: [
        "Everything in Plus",
        "AI business insights",
        "Advanced analytics tools",
        "Multi-business support",
        "Admin analytics dashboard",
        "Premium support",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#efd860] text-black">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#efefef]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3 transition duration-300 hover:scale-[1.02]">
            <Image
              src="/logo.png"
              alt="Syntrix Logo"
              width={42}
              height={42}
              className="object-contain"
              priority
            />
            <span className="text-xl font-semibold tracking-wide">Syntrix</span>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#home"
              className="text-sm font-medium transition duration-200 hover:-translate-y-0.5 hover:text-black/60"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-sm font-medium transition duration-200 hover:-translate-y-0.5 hover:text-black/60"
            >
              About us
            </a>
            <a
              href="#features"
              className="text-sm font-medium transition duration-200 hover:-translate-y-0.5 hover:text-black/60"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium transition duration-200 hover:-translate-y-0.5 hover:text-black/60"
            >
              Pricing
            </a>
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href="/login"
              className="text-sm font-medium transition duration-200 hover:text-black/60"
            >
              Login
            </a>
            <a
              href="/signup"
              className="rounded-full bg-[#f4d95f] px-5 py-2 text-sm font-medium shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#e4c94e] hover:shadow-lg"
            >
              Get Started
            </a>
          </div>
        </div>
      </header>

      <section
        id="home"
        className="mx-auto grid max-w-7xl scroll-mt-24 grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10"
      >
        <div className="animate-pulse [animation-duration:1.2s] [animation-iteration-count:1]">
          <div className="mb-5 inline-flex rounded-full bg-white/50 px-4 py-2 text-sm font-medium backdrop-blur-sm">
            Smart Business Analytics Platform
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
            Turn Your Business Data Into{" "}
            <span className="text-white">Smart</span> Decisions
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-black/80 md:text-2xl">
            Track sales, analyze revenue trends, and discover growth
            opportunities with our powerful analytics dashboard.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/signup"
              className="rounded-2xl bg-black px-8 py-4 text-base font-medium text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:opacity-90"
            >
              Start Free Trial
            </a>

            <a
              href="#features"
              className="rounded-2xl bg-[#efefef] px-8 py-4 text-base font-medium text-black shadow-md transition duration-300 hover:-translate-y-1 hover:bg-white"
            >
              View Demo
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl">
          <div className="relative h-[280px] w-full overflow-hidden rounded-[28px] shadow-2xl md:h-[420px]">
            <Image
              src="/images/hero.jpg"
              alt="Business analytics"
              fill
              className="object-cover transition duration-700 hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10" />
          </div>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-24 bg-[#efefef] px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-6xl text-center">
          <div className="mx-auto mb-5 h-1 w-16 rounded-full bg-[#efd860]" />
          <h2 className="text-4xl font-bold md:text-5xl">
            About <span className="text-[#efd860]">Syntrix</span>
          </h2>
          <p className="mx-auto mt-8 max-w-4xl text-lg leading-9 text-black/75 md:text-2xl">
            Syntrix is a smart business analytics platform designed to help
            businesses track sales, monitor revenue, and discover growth
            opportunities. Our goal is to make business data simple,
            understandable, and useful for better decision-making.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <h3 className="text-2xl font-semibold">Easy to Use</h3>
              <p className="mt-4 text-base leading-8 text-black/70">
                A clean and simple interface for managing your sales and viewing
                your business performance.
              </p>
            </div>

            <div className="rounded-3xl bg-black p-8 text-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <h3 className="text-2xl font-semibold">Smart Analytics</h3>
              <p className="mt-4 text-base leading-8 text-white/80">
                Understand business trends with helpful charts, dashboards, and
                useful insights.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <h3 className="text-2xl font-semibold">Business Growth</h3>
              <p className="mt-4 text-base leading-8 text-black/70">
                Support smarter planning and stronger business decisions with
                accurate data.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="scroll-mt-24 bg-[#efefef] px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl text-center">
          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#efd860]" />
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Powerful Tools for Smarter{" "}
            <span className="text-[#efd860]">Business</span> Decisions
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-black/75 md:text-2xl">
            Syntrix helps businesses track sales, analyze revenue, and discover
            growth opportunities through intelligent analytics.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {featureCards.map((card) => (
              <div
                key={card.title}
                className="group relative overflow-hidden rounded-xl bg-black shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-72 w-full">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="absolute inset-0 bg-black/50 transition duration-300 group-hover:bg-black/55" />

                <div className="absolute left-6 top-6 z-10 text-left text-white">
                  <h3 className="text-2xl font-semibold md:text-3xl">
                    {card.title}
                  </h3>
                  <div className="my-3 h-1 w-14 rounded-full bg-[#efd860]" />
                  <p className="max-w-xs text-base leading-7 text-white/90">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="pricing"
        className="scroll-mt-24 px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Flexible <span className="text-white">Pricing</span> for Every
            Business
          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-9 text-black/80 md:text-2xl">
            Start for free and upgrade as your business grows. Syntrix provides
            powerful analytics tools designed for modern businesses.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[28px] p-8 text-left shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  plan.highlighted ? "bg-black text-white" : "bg-[#efefef]"
                }`}
              >
                <div className="flex items-center gap-3 text-xl font-semibold">
                  <span>{plan.highlighted ? "💡" : "•"}</span>
                  <span>{plan.name}</span>
                </div>

                <p className="mt-8 text-4xl font-bold">{plan.price}</p>

                <ul className="mt-8 space-y-2 text-base leading-8">
                  {plan.features.map((feature) => (
                    <li key={feature}>✓ {feature}</li>
                  ))}
                </ul>

                <button
                  className={`mt-10 rounded-xl px-6 py-3 text-sm font-medium transition duration-300 hover:scale-[1.03] ${
                    plan.highlighted
                      ? "bg-[#efd860] text-black hover:bg-[#e4c94e]"
                      : "bg-black text-[#efd860] hover:opacity-90"
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#33353b] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
          <div>
            <h3 className="text-2xl font-semibold">Syntrix</h3>
            <p className="mt-4 max-w-sm text-base leading-8 text-white/85">
              Smart Business Analytics Platform helping businesses track sales,
              analyze revenue, and grow smarter.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold">Product</h4>
            <ul className="mt-4 space-y-3 text-base text-white/85">
              <li>
                <a href="#features" className="hover:text-white">
                  → Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white">
                  → Pricing
                </a>
              </li>
              <li>
                <a href="/admin" className="hover:text-white">
                  → Dashboard
                </a>
              </li>
              <li>
                <a href="/admin/analytics" className="hover:text-white">
                  → Analytics
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold">Company</h4>
            <ul className="mt-4 space-y-3 text-base text-white/85">
              <li>
                <a href="#about" className="hover:text-white">
                  → About
                </a>
              </li>
              <li>
                <a href="#home" className="hover:text-white">
                  → Contact
                </a>
              </li>
              <li>
                <a href="#home" className="hover:text-white">
                  → Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold">Legal</h4>
            <ul className="mt-4 space-y-3 text-base text-white/85">
              <li>
                <a href="#" className="hover:text-white">
                  → Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  → Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#efd860] px-6 py-6 text-center text-base font-medium text-white/90">
          © 2026 Syntrix. All rights reserved.
        </div>
      </footer>
    </main>
  );
}