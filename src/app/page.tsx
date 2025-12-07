"use client";

import { Metric } from "@/components/Metric";
import { FeatureCard } from "@/components/FeatureCard";
import { FaqItem } from "@/components/FaqItem";
import { StepCard } from "@/components/StepCard";
import { ComparisonCard } from "@/components/ComparisonCard";
import { ScrollFadeIn } from "@/components/ScrollFadeIn";
import { MobileFloatingCTA } from "@/components/MobileFloatingCTA";

// ============================================================================
// CONFIGURATION
// ============================================================================
// TODO: Replace with your actual Podia checkout URL
const PODIA_CHECKOUT_URL = "https://your-podia-checkout-url.com";

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0E11] text-slate-100">
      {/* Background gradient overlay */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-emerald-950/20 via-[#0B0E11] to-slate-950/30" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.1),transparent_50%)]" />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-800/50 bg-[#0B0E11]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="bg-gradient-to-br from-emerald-400 to-emerald-300 bg-clip-text text-lg font-bold text-transparent sm:text-xl">
              Probly
            </div>
            <a
              href={PODIA_CHECKOUT_URL}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 px-5 py-2.5 text-xs font-semibold text-[#0B0E11] shadow-lg shadow-emerald-500/30 transition-all duration-300 active:scale-95 sm:px-6 sm:py-2 sm:text-sm sm:hover:scale-105 sm:hover:shadow-xl sm:hover:shadow-emerald-500/40"
            >
              <span className="relative z-10">Join Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 to-emerald-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollFadeIn>
            <h1 className="mb-6 text-4xl font-bold leading-[1.15] tracking-tight text-slate-50 sm:text-5xl sm:leading-[1.1] md:text-6xl lg:text-7xl">
              Master the art of
              <br />
              <span className="text-slate-100">prediction markets</span>
              <br />
              <span className="bg-gradient-to-br from-emerald-400 via-emerald-300 to-emerald-400 bg-clip-text text-transparent">
                forecasting
              </span>
            </h1>
          </ScrollFadeIn>
          <ScrollFadeIn delay={100}>
            <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-relaxed md:text-xl">
              Learn to analyze, predict, and profit from Polymarket with
              data-driven strategies and proven frameworks.
            </p>
          </ScrollFadeIn>
          <ScrollFadeIn delay={200}>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <a
                href={PODIA_CHECKOUT_URL}
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 px-8 py-4 text-base font-semibold text-[#0B0E11] shadow-lg shadow-emerald-500/30 transition-all duration-300 active:scale-95 sm:hover:scale-105 sm:hover:shadow-xl sm:hover:shadow-emerald-500/40"
              >
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 to-emerald-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </a>
              <a
                href="#how-it-works"
                className="group rounded-full border border-slate-700/50 bg-slate-900/30 px-8 py-4 text-base font-semibold text-slate-100 backdrop-blur-sm transition-all duration-300 active:scale-95 sm:hover:border-emerald-400/50 sm:hover:bg-emerald-400/10 sm:hover:shadow-lg sm:hover:shadow-emerald-500/10"
              >
                Learn More
              </a>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="relative border-y border-slate-800/50 bg-gradient-to-b from-slate-900/40 to-slate-900/20 py-12 backdrop-blur-sm sm:py-16">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-emerald-500/5" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollFadeIn>
            <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4">
              <Metric value="500+" label="Active Forecasters" />
              <Metric value="85%" label="Success Rate" />
              <Metric value="$2.5M+" label="Total Volume" />
              <Metric value="4.9/5" label="Student Rating" />
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-7xl" />

      {/* What This Is */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollFadeIn>
            <h2 className="mb-6 text-3xl font-bold text-slate-50 sm:mb-8 sm:text-4xl md:text-5xl">
              What this is
            </h2>
          </ScrollFadeIn>
          <ScrollFadeIn delay={100}>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-relaxed md:text-xl">
              Probly is a comprehensive training program designed
              to transform you from a beginner into a confident, profitable
              forecaster. You'll learn the frameworks, tools, and mindset needed
              to consistently make accurate predictions and build wealth through
              prediction markets.
            </p>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-7xl" />

      {/* How It Works */}
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-4xl">
          <ScrollFadeIn>
            <h2 className="mb-12 text-center text-3xl font-bold text-slate-50 sm:mb-16 sm:text-4xl md:text-5xl">
              How it works
            </h2>
          </ScrollFadeIn>
          <div className="space-y-6 sm:space-y-8">
            <ScrollFadeIn delay={0}>
              <StepCard
                number={1}
                title="Learn the Fundamentals"
                description="Master the core concepts of prediction markets, probability theory, and market dynamics through interactive lessons and real-world examples."
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={100}>
              <StepCard
                number={2}
                title="Develop Your Strategy"
                description="Build your own forecasting framework using proven methodologies, risk management techniques, and analytical tools."
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={200}>
              <StepCard
                number={3}
                title="Practice with Real Markets"
                description="Apply your knowledge to live Polymarket events with guided exercises and community feedback."
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={300}>
              <StepCard
                number={4}
                title="Scale Your Success"
                description="Learn advanced techniques for scaling your forecasting operations and maximizing returns over time."
              />
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-7xl" />

      {/* Who This Is For */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <ScrollFadeIn>
            <h2 className="mb-12 text-center text-3xl font-bold text-slate-50 sm:mb-16 sm:text-4xl md:text-5xl">
              Who this is for
            </h2>
          </ScrollFadeIn>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            <ScrollFadeIn delay={0}>
              <FeatureCard
                title="Beginners"
                description="New to prediction markets? Start with the fundamentals and build a solid foundation."
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={100}>
              <FeatureCard
                title="Traders"
                description="Apply your trading skills to prediction markets with specialized strategies and tools."
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={200}>
              <FeatureCard
                title="Analysts"
                description="Leverage your analytical skills to make data-driven predictions and maximize accuracy."
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={300}>
              <FeatureCard
                title="Entrepreneurs"
                description="Build a profitable forecasting operation and create a new income stream."
              />
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-7xl" />

      {/* Two Paths Comparison */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <ScrollFadeIn>
            <h2 className="mb-12 text-center text-3xl font-bold text-slate-50 sm:mb-16 sm:text-4xl md:text-5xl">
              Two paths
            </h2>
          </ScrollFadeIn>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            <ScrollFadeIn delay={0}>
              <ComparisonCard
                title="Going It Alone"
                items={[
                  "Trial and error learning",
                  "No structured framework",
                  "Limited community support",
                  "Slower progress",
                  "Higher risk of losses",
                ]}
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={100}>
              <ComparisonCard
                title="With Probly"
                items={[
                  "Proven methodologies",
                  "Step-by-step framework",
                  "Active community access",
                  "Accelerated learning",
                  "Risk management strategies",
                ]}
                highlight={true}
              />
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-7xl" />

      {/* What You Get Inside */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <ScrollFadeIn>
            <h2 className="mb-12 text-center text-3xl font-bold text-slate-50 sm:mb-16 sm:text-4xl md:text-5xl">
              What you get inside
            </h2>
          </ScrollFadeIn>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            <FeatureCard
              title="Core Curriculum"
              description="Comprehensive video lessons covering all aspects of prediction market forecasting."
            />
            <FeatureCard
              title="Trading Frameworks"
              description="Ready-to-use frameworks and strategies you can implement immediately."
            />
            <FeatureCard
              title="Analytical Tools"
              description="Access to tools, templates, and resources to enhance your analysis."
            />
            <FeatureCard
              title="Community Access"
              description="Join a private community of forecasters sharing insights and strategies."
            />
            <FeatureCard
              title="Case Studies"
              description="Real-world examples and breakdowns of successful forecasting strategies."
            />
            <FeatureCard
              title="Lifetime Updates"
              description="Get access to new content, strategies, and updates as the market evolves."
            />
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-7xl" />

      {/* Skills Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <ScrollFadeIn>
            <h2 className="mb-12 text-center text-3xl font-bold text-slate-50 sm:mb-16 sm:text-4xl md:text-5xl">
              Skills you'll master
            </h2>
          </ScrollFadeIn>
          <ScrollFadeIn delay={100}>
            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
              {[
                "Market Analysis",
                "Probability Assessment",
                "Risk Management",
                "Position Sizing",
                "Data Interpretation",
                "Pattern Recognition",
                "Strategic Thinking",
                "Performance Tracking",
              ].map((skill) => (
                <span
                  key={skill}
                  className="group rounded-full border border-emerald-400/30 bg-gradient-to-br from-emerald-400/10 to-emerald-500/5 px-5 py-2.5 text-sm font-medium text-emerald-400 backdrop-blur-sm transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-400/20 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-7xl" />

      {/* Pricing Card */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-md">
          <ScrollFadeIn>
            <div className="group relative overflow-hidden rounded-2xl border border-emerald-500/50 bg-gradient-to-br from-slate-900/90 to-slate-900/50 p-8 text-center shadow-2xl shadow-emerald-500/20 backdrop-blur-sm transition-all duration-300 sm:p-10 sm:hover:border-emerald-400/70 sm:hover:shadow-emerald-500/30">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent opacity-50" />
            <h2 className="relative mb-6 text-2xl font-bold text-slate-50">
              One-Time Investment
            </h2>
            <div className="relative mb-8">
              <span className="bg-gradient-to-br from-emerald-400 to-emerald-300 bg-clip-text text-6xl font-bold text-transparent">
                $39
              </span>
            </div>
            <p className="relative mb-10 text-slate-300">
              Lifetime access to all content, updates, and community.
            </p>
            <a
              href={PODIA_CHECKOUT_URL}
              className="group/btn relative block overflow-hidden rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 px-8 py-4 text-base font-semibold text-[#0B0E11] shadow-lg shadow-emerald-500/30 transition-all duration-300 active:scale-95 sm:hover:scale-105 sm:hover:shadow-xl sm:hover:shadow-emerald-500/40"
            >
              <span className="relative z-10">Enroll Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 to-emerald-400 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
            </a>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-7xl" />

      {/* FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollFadeIn>
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-50 sm:mb-16 sm:text-4xl md:text-5xl">
            Frequently asked questions
          </h2>
        </ScrollFadeIn>
        <div className="space-y-2.5 sm:space-y-3">
          <FaqItem
            question="Do I need prior experience with prediction markets?"
            answer="No prior experience is required. The course is designed to take you from beginner to advanced, with clear explanations and step-by-step guidance."
          />
          <FaqItem
            question="How long does it take to complete the course?"
            answer="The core curriculum can be completed in 2-3 weeks, but you'll have lifetime access to review and practice at your own pace."
          />
          <FaqItem
            question="Will I get support if I have questions?"
            answer="Yes! You'll have access to our private community where you can ask questions, share insights, and get feedback from other members and instructors."
          />
          <FaqItem
            question="Is there a money-back guarantee?"
            answer="We offer a 30-day money-back guarantee. If you're not satisfied with the course, contact us for a full refund."
          />
          <FaqItem
            question="Do I need special software or tools?"
            answer="No special software is required. We'll guide you through using free tools and resources available online. Some optional paid tools may be recommended but aren't necessary."
          />
          <FaqItem
            question="Will the content be updated?"
            answer="Yes! You'll receive lifetime updates as new strategies, tools, and market insights become available. The course evolves with the market."
          />
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-7xl" />

      {/* Footer */}
      <footer className="border-t border-slate-800/50 bg-gradient-to-b from-slate-900/40 to-slate-900/20 py-12 backdrop-blur-sm sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-4 bg-gradient-to-br from-emerald-400 to-emerald-300 bg-clip-text text-xl font-bold text-transparent">
              Probly
            </div>
            <p className="mb-6 text-sm text-slate-400 sm:text-base">
              Master prediction markets. Build wealth. Create freedom.
            </p>
            <div className="mx-auto max-w-2xl text-xs leading-relaxed text-slate-500 sm:text-sm">
              <p className="mb-3">
                Disclaimer: Trading and forecasting in prediction markets
                involves risk. Past performance does not guarantee future
                results. Only invest what you can afford to lose. This course is
                for educational purposes only and does not constitute financial
                advice.
              </p>
              <p className="text-slate-600">© {new Date().getFullYear()} Probly</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Floating CTA */}
      <MobileFloatingCTA href={PODIA_CHECKOUT_URL} text="Get Started" />
    </div>
  );
}
