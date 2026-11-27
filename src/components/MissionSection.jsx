import React from "react";
import { motion } from "framer-motion";
import { Compass, GraduationCap, ShieldCheck } from "lucide-react";

const MissionSection = () => {
  return (
    <section id="about">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white p-8 md:p-10 rounded-2xl shadow-lg mx-4 md:mx-10 mt-10 border border-slate-100"
      >
        {/* Left Side Content */}
        <div className="md:w-1/2 text-left">
          <motion.span
            className="inline-block bg-blue-100 text-blue-900 font-semibold px-4 py-2 rounded-full text-sm"
            whileHover={{ scale: 1.05 }}
          >
            About AidSync
          </motion.span>

          <h2 className="text-3xl font-bold text-slate-900 mt-4">
            A Pathway to Education, Knowledge &amp; Prosperity
          </h2>
          <p className="text-slate-600 mt-4">
            AidSync supports inclusive learning programs, admissions workflows,
            and progress coordination designed to help learners thrive academically,
            socially, and independently.
          </p>

          {/* Vision, Mission, and Inclusion */}
          <div className="mt-6 space-y-4">
            <div className="flex items-start space-x-3">
              <span className="w-3 h-3 mt-2 bg-blue-600 rounded-full flex-shrink-0"></span>
              <div>
                <h3 className="font-semibold text-slate-800">Our Vision</h3>
                <p className="text-slate-600">
                  To create an inclusive environment built on accessibility,
                  equity, and meaningful opportunity for every learner.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="w-3 h-3 mt-2 bg-teal-600 rounded-full flex-shrink-0"></span>
              <div>
                <h3 className="font-semibold text-slate-800">Our Mission</h3>
                <p className="text-slate-600">
                  Streamline program management, individualized learning plans,
                  and communication across educators, families, and administrators.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="w-3 h-3 mt-2 bg-amber-500 rounded-full flex-shrink-0"></span>
              <div>
                <h3 className="font-semibold text-slate-800">
                  Promoting Inclusion
                </h3>
                <p className="text-slate-600">
                  Foster confidence, practical skills, and active participation
                  across school and community life.
                </p>
              </div>
            </div>
          </div>

          {/* Explore Programs Button */}
          <motion.a
            href="#programs"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full mt-6 shadow-md transition"
          >
            Explore Our Programs
          </motion.a>
        </div>

        {/* Right Side Visual Card */}
        <motion.div
          className="md:w-1/2 flex justify-center mt-8 md:mt-0"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-full max-w-md rounded-2xl bg-gradient-to-br from-blue-50 to-teal-50 p-8 border border-blue-100 shadow-md space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Guided Growth</h3>
                <p className="text-sm text-slate-600">Structured milestones &amp; care</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Skill Development</h3>
                <p className="text-sm text-slate-600">Academic, digital &amp; vocational tracks</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Connected Records</h3>
                <p className="text-sm text-slate-600">Organized profiles &amp; progress reports</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default MissionSection;
