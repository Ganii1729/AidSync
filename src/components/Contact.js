import React, { useState } from "react";
import emailjs from "emailjs-com";
import { MapPin, Phone, Mail, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage("");
    setIsError(false);

    emailjs
      .send(
        "your_service_id",
        "your_template_id",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "your_public_key"
      )
      .then(
        () => {
          setStatusMessage("Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        },
        () => {
          setIsError(true);
          setStatusMessage("Failed to send message. Please try again.");
        }
      );
  };

  const contactDetails = [
    {
      icon: MapPin,
      title: "Our Location",
      details: "Road No. 12, Banjara Hills, Hyderabad, Telangana 500034",
      accent: "bg-blue-50 text-blue-600",
    },
    {
      icon: Phone,
      title: "Phone Number",
      details: "+91 913XX XXXXX",
      accent: "bg-teal-50 text-teal-600",
    },
    {
      icon: Mail,
      title: "Email Address",
      details: "contact@aidsync.org",
      accent: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <section id="contact" className="py-20 px-6 md:px-12 lg:px-20 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-3">
            Contact Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Get In Touch
          </h2>
          <p className="text-slate-600 mt-2 max-w-2xl mx-auto">
            Have questions about admissions, programs, or support? Reach out to our team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contactDetails.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                  <div className={`p-3 rounded-xl shrink-0 ${item.accent}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 mt-1">{item.details}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message Form */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Send us a message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>

              {statusMessage && (
                <p
                  className={`text-sm font-medium mt-2 ${
                    isError ? "text-red-600" : "text-teal-600"
                  }`}
                >
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;