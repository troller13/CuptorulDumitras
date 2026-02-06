import Header from "@/components/sections/FeaturedCakesSection";
import { Link } from "react-router-dom";

export default function Tiers() {
  return (
    <div className="bg-pink-50 min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Cake Tiers
        </h1>
        <p className="text-gray-600 mb-8">
          This page is coming soon. Continue prompting to fill in this page
          contents.
        </p>
        <Link
          to="/"
          className="inline-block bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-full font-semibold transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
