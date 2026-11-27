import React from "react";
import { UserRound } from "lucide-react";
import FadeIn from "./animations/FadIn";

const TeamMember = ({ name, role, accentClasses, delay }) => {
  return (
    <FadeIn direction="up" delay={delay} className="group">
      <div className="relative overflow-hidden rounded-2xl bg-white p-8 shadow-md border border-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl text-center">
        <div
          className={`w-28 h-28 mx-auto rounded-full flex items-center justify-center ring-4 transition-transform duration-300 group-hover:scale-105 ${accentClasses}`}
        >
          <UserRound className="w-14 h-14" strokeWidth={1.75} />
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mt-6">{name}</h3>
        <p className="text-sm font-medium text-slate-500 mt-1 uppercase tracking-wide">
          {role}
        </p>
      </div>
    </FadeIn>
  );
};

const TeamPage = () => {
  const teamMembers = [
    {
      name: "Alex Morgan",
      role: "Program Director",
      accentClasses: "bg-blue-50 text-blue-600 ring-blue-100",
    },
    {
      name: "Jordan Patel",
      role: "Operations & Admissions Lead",
      accentClasses: "bg-teal-50 text-teal-600 ring-teal-100",
    },
    {
      name: "Taylor Brooks",
      role: "Special Education Coordinator",
      accentClasses: "bg-amber-50 text-amber-600 ring-amber-100",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <section id="team" className="py-16 px-4 w-full max-w-screen-lg mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
              Our Team
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Meet Our Leadership</h2>
            <p className="max-w-3xl mx-auto text-slate-600 mt-2">
              Dedicated educators, coordinators, and specialists supporting individualized learning and family engagement.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {teamMembers.map((member, index) => (
            <TeamMember
              key={member.name}
              name={member.name}
              role={member.role}
              accentClasses={member.accentClasses}
              delay={index * 0.1}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default TeamPage;