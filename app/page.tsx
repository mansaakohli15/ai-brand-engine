"use client";

import { useState } from "react";

const personas = {
  budget: {
    title: "Budget Hunter",
    description:
      "Looking for maximum value and affordable recommendations.",
    color: "bg-orange-500",
    conversion: "+21%",
    engagement: "78%",
    revenue: "₹45K",
    intent: "Medium",
    sensitivity: "High",
    loyalty: "Medium",
    campaign: "Discount Campaign",
  },

  luxury: {
    title: "Luxury Explorer",
    description:
      "Interested in premium experiences and premium products.",
    color: "bg-purple-500",
    conversion: "+47%",
    engagement: "94%",
    revenue: "₹1.5L",
    intent: "Very High",
    sensitivity: "Low",
    loyalty: "High",
    campaign: "Premium Upsell Campaign",
  },

  researcher: {
    title: "Research Analyst",
    description:
      "Needs detailed information before making a purchase.",
    color: "bg-blue-500",
    conversion: "+35%",
    engagement: "89%",
    revenue: "₹85K",
    intent: "Moderate",
    sensitivity: "Medium",
    loyalty: "High",
    campaign: "Educational Content Campaign",
  },

  impulse: {
    title: "Impulse Buyer",
    description:
      "Makes quick decisions and responds to urgency.",
    color: "bg-green-500",
    conversion: "+52%",
    engagement: "96%",
    revenue: "₹1.8L",
    intent: "Very High",
    sensitivity: "Low",
    loyalty: "Medium",
    campaign: "Flash Sale Campaign",
  },

  eco: {
    title: "Eco Shopper",
    description:
      "Prefers sustainable and environmentally friendly products.",
    color: "bg-emerald-500",
    conversion: "+28%",
    engagement: "82%",
    revenue: "₹60K",
    intent: "Medium",
    sensitivity: "Medium",
    loyalty: "High",
    campaign: "Sustainability Campaign",
  },
};

const recommendations = {
  budget: [
    "Travel Wallet",
    "Portable Stand",
    "Eco Bottle",
  ],

  luxury: [
    "Premium Smart Watch",
    "Luxury Headphones",
    "Executive Backpack",
  ],

  researcher: [
    "Comparison Guide",
    "Expert Reviews",
    "Interactive Demo",
  ],

  impulse: [
    "Flash Deal Bundle",
    "Limited Edition Pack",
    "Trending Collection",
  ],

  eco: [
    "Reusable Bottle",
    "Bamboo Organizer",
    "Solar Charger",
  ],
};

export default function Home() {
  const [selectedPersona, setSelectedPersona] =
    useState<keyof typeof personas>("budget");

  const current = personas[selectedPersona];

  return (
    <main className="min-h-screen bg-[#F7F4EE]">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* HERO */}

        <div className="text-center">

          <span className="inline-block bg-orange-100 text-orange-600 px-5 py-2 rounded-full font-semibold">
            AI Powered Hyper Personalization Platform
          </span>

          <h1 className="mt-6 text-6xl md:text-7xl font-extrabold text-slate-900">
            AI Brand
            <br />
            Experience Engine
          </h1>

          <p className="mt-6 text-xl text-slate-600 max-w-4xl mx-auto">
            Transforming static websites into intelligent personalized
            digital experiences using customer intent, behavior,
            engagement patterns and AI-driven decision making.
          </p>

        </div>

        {/* PERSONA BUILDER */}

        <div className="mt-12 bg-white rounded-3xl shadow-lg p-8">

          <h2 className="text-3xl font-bold text-slate-900">
            Customer DNA Builder
          </h2>

          <p className="mt-2 text-slate-500">
            Simulate different customer personas and watch the
            platform personalize the experience instantly.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">

            <button
              onClick={() => setSelectedPersona("budget")}
              className="px-5 py-3 rounded-xl bg-orange-500 text-white font-medium"
            >
              Budget Hunter
            </button>

            <button
              onClick={() => setSelectedPersona("luxury")}
              className="px-5 py-3 rounded-xl bg-purple-500 text-white font-medium"
            >
              Luxury Explorer
            </button>

            <button
              onClick={() => setSelectedPersona("researcher")}
              className="px-5 py-3 rounded-xl bg-blue-500 text-white font-medium"
            >
              Research Analyst
            </button>

            <button
              onClick={() => setSelectedPersona("impulse")}
              className="px-5 py-3 rounded-xl bg-green-500 text-white font-medium"
            >
              Impulse Buyer
            </button>

            <button
              onClick={() => setSelectedPersona("eco")}
              className="px-5 py-3 rounded-xl bg-emerald-500 text-white font-medium"
            >
              Eco Shopper
            </button>

          </div>

        </div>

        {/* DETECTED PERSONA */}

        <div className="mt-8 bg-white rounded-3xl shadow-lg p-8">

          <p className="uppercase text-sm text-slate-500">
            AI Detected Persona
          </p>

          <h2 className="mt-3 text-5xl font-bold text-slate-900">
            {current.title}
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            {current.description}
          </p>

          <div className={`mt-6 h-3 rounded-full ${current.color}`} />

        </div>

        {/* KPI CARDS */}

        <div className="grid md:grid-cols-4 gap-5 mt-8">

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-slate-500">Conversion Lift</p>
            <h2 className="text-4xl font-bold text-green-600">
              {current.conversion}
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-slate-500">Engagement Score</p>
            <h2 className="text-4xl font-bold text-blue-600">
              {current.engagement}
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-slate-500">Personalization Accuracy</p>
            <h2 className="text-4xl font-bold text-purple-600">
              96%
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-slate-500">Revenue Lift</p>
            <h2 className="text-4xl font-bold text-orange-600">
              {current.revenue}
            </h2>
          </div>

        </div>

        {/* CUSTOMER DNA */}

        <div className="mt-10 bg-white rounded-3xl p-8 shadow-lg">

          <h2 className="text-3xl font-bold text-slate-900">
            Customer DNA Analysis
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mt-6">

            <div>
              <p className="text-slate-500">Purchase Intent</p>
              <h3 className="text-2xl font-bold text-slate-900">
                {current.intent}
              </h3>
            </div>

            <div>
              <p className="text-slate-500">Price Sensitivity</p>
              <h3 className="text-2xl font-bold text-slate-900">
                {current.sensitivity}
              </h3>
            </div>

            <div>
              <p className="text-slate-500">Customer Loyalty</p>
              <h3 className="text-2xl font-bold text-slate-900">
                {current.loyalty}
              </h3>
            </div>

            <div>
              <p className="text-slate-500">Recommended Campaign</p>
              <h3 className="text-2xl font-bold text-orange-600">
                {current.campaign}
              </h3>
            </div>

          </div>

        </div>

        {/* AI DECISION ENGINE */}

        <div className="mt-10 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-3xl p-8">

          <h2 className="text-3xl font-bold">
            AI Decision Engine
          </h2>

          <p className="mt-4 text-lg">
            The AI continuously analyzes behavioral signals,
            customer intent, loyalty patterns and engagement
            metrics to create a dynamic Customer DNA Profile.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            <div>
              <h3 className="font-bold text-xl">
                Analyze
              </h3>
              <p>Collect customer signals</p>
            </div>

            <div>
              <h3 className="font-bold text-xl">
                Predict
              </h3>
              <p>Determine likely behavior</p>
            </div>

            <div>
              <h3 className="font-bold text-xl">
                Personalize
              </h3>
              <p>Adapt the experience instantly</p>
            </div>

          </div>

        </div>

        {/* RECOMMENDATIONS */}

        <div className="mt-12">

          <h2 className="text-4xl font-bold text-slate-900">
            Personalized Recommendations
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            {recommendations[selectedPersona].map((item) => (
              <div
                key={item}
                className="bg-white rounded-3xl p-6 shadow-lg"
              >
                <h3 className="text-2xl font-bold text-slate-900">
                  {item}
                </h3>

                <p className="mt-3 text-slate-600">
                  Recommended by AI for this persona.
                </p>
              </div>
            ))}

          </div>

        </div>

        {/* MARKETER DASHBOARD */}

        <div className="mt-12 bg-slate-900 rounded-3xl p-8 text-white">

          <h2 className="text-3xl font-bold">
            Marketer Intelligence Dashboard
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-8">

            <div>
              <p className="text-white/80">
                Recommended Strategy
              </p>

              <h3 className="text-2xl font-bold mt-2">
                {current.campaign}
              </h3>
            </div>

            <div>
              <p className="text-white/80">
                Predicted Conversion
              </p>

              <h3 className="text-2xl font-bold mt-2">
                {current.conversion}
              </h3>
            </div>

            <div>
              <p className="text-white/80">
                Revenue Potential
              </p>

              <h3 className="text-2xl font-bold mt-2">
                {current.revenue}
              </h3>
            </div>

          </div>

        </div>

        {/* BEFORE VS AFTER */}

        <div className="mt-12">

          <h2 className="text-4xl font-bold text-slate-900 mb-8">
            Traditional vs AI-Personalized Experience
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white rounded-3xl p-8 shadow-lg">

              <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full font-semibold">
                Traditional Website
              </span>

              <ul className="mt-8 space-y-4 text-slate-600">
                <li>❌ Same products for everyone</li>
                <li>❌ Same marketing campaigns</li>
                <li>❌ No customer understanding</li>
                <li>❌ Lower engagement</li>
                <li>❌ Lower conversions</li>
              </ul>

            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-green-500">

              <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full font-semibold">
                AI Personalized Website
              </span>

              <ul className="mt-8 space-y-4 text-slate-600">
                <li>✅ Customer DNA Analysis</li>
                <li>✅ Dynamic Recommendations</li>
                <li>✅ AI Campaign Selection</li>
                <li>✅ {current.engagement} Engagement Score</li>
                <li>✅ {current.conversion} Conversion Lift</li>
              </ul>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}