import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDown, HeartHandshake, Sparkles, Users } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-between gap-10 px-6 md:px-12 lg:px-20 pt-24 pb-16 bg-gradient-to-br from-blue-50 via-slate-50 to-teal-50">
      {/* Left Side - Text Content */}
      <div className="max-w-2xl text-center lg:text-left">
        <div className="inline-block mb-4 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
          Empowering Every Ability
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-slate-900">
          Unlock Your Child&apos;s{" "}
          <span className="text-blue-600">Potential</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-700 mb-6">
          At AidSync, we support individualized learning programs, admissions,
          and progress tracking for children with special needs. Our platform
          connects educators, specialists, and families to nurture growth,
          independence, and community inclusion.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
          <button
            onClick={() => navigate("/apply-now")}
            className="px-6 py-3 text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Apply Now →
          </button>

          <a
            href="#programs"
            className="relative px-6 py-3 text-lg font-semibold text-blue-700 border-2 border-blue-600 rounded-lg transition-all duration-300 hover:bg-blue-600 hover:text-white"
          >
            Explore
          </a>
        </div>
      </div>

      {/* Right Side - Feature Highlight Card */}
      <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl border border-slate-100 space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <HeartHandshake className="w-9 h-9" strokeWidth={1.75} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Individualized Care &amp; Learning
            </h2>
            <p className="text-slate-600 mt-2">
              Structured learning plans, digital literacy, vocational readiness,
              and transparent family updates in one workspace.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl bg-teal-50 p-4">
              <Sparkles className="w-5 h-5 text-teal-600 mb-2" />
              <p className="text-sm font-semibold text-slate-900">Tailored Plans</p>
              <p className="text-xs text-slate-600 mt-1">Adaptive learning tracks</p>
            </div>
            <div className="rounded-xl bg-amber-50 p-4">
              <Users className="w-5 h-5 text-amber-600 mb-2" />
              <p className="text-sm font-semibold text-slate-900">Role Portals</p>
              <p className="text-xs text-slate-600 mt-1">Admin, staff &amp; parent views</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-blue-200/30 filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-teal-200/30 filter blur-3xl animate-pulse"></div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-blue-100 shadow-md animate-bounce hover:scale-110 transition duration-300"
      >
        <ArrowDown className="h-5 w-5 text-blue-600" />
      </a>
    </section>
  );
};

export default Hero;
