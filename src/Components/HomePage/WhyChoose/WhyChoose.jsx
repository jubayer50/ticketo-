const attendeeFeatures = [
  {
    title: "Easy Ticket Booking",
    desc: "Browse events and book your tickets in minutes with a simple and smooth process.",
    icon: "🎫",
  },
  {
    title: "Trusted & Secure Payments",
    desc: "Your payments are protected with secure checkout for worry-free booking.",
    icon: "🔒",
  },
  {
    title: "Discover Amazing Events",
    desc: "Find concerts, workshops, seminars, sports events, and more — all in one place.",
    icon: "✨",
  },
  {
    title: "Instant Confirmation",
    desc: "Receive your ticket confirmation instantly after successful payment.",
    icon: "⚡",
  },
];

const organizerFeatures = [
  {
    title: "Sell Tickets Effortlessly",
    desc: "Create events and start selling tickets quickly without technical hassle.",
    icon: "💳",
  },
  {
    title: "Manage Events Easily",
    desc: "Update event details, track bookings, and monitor attendance from one dashboard.",
    icon: "📊",
  },
  {
    title: "Boost Event Reach",
    desc: "Reach more potential attendees through a dedicated event marketplace.",
    icon: "📢",
  },
  {
    title: "Track Sales in Real-Time",
    desc: "Monitor ticket sales, revenue, and performance with live analytics.",
    icon: "📈",
  },
];

const WhyChoose = () => {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold">
            Why Choose{" "}
            <span className="bg-linear-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Ticketo
            </span>
            ?
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            A smart platform built to give attendees a seamless booking
            experience and organizers powerful event management tools.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 mt-14">
          {/* Attendees */}
          <div>
            <h3 className="text-2xl font-bold mb-6">For Attendees 🎉</h3>

            <div className="grid gap-4">
              {attendeeFeatures.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition"
                >
                  <h4 className="font-semibold text-lg flex items-center gap-2">
                    <span>{item.icon}</span> {item.title}
                  </h4>
                  <p className="text-gray-600 mt-2">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Organizers */}
          <div>
            <h3 className="text-2xl font-bold mb-6">For Organizers 🎤</h3>

            <div className="grid gap-4">
              {organizerFeatures.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition"
                >
                  <h4 className="font-semibold text-lg flex items-center gap-2">
                    <span>{item.icon}</span> {item.title}
                  </h4>
                  <p className="text-gray-600 mt-2">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
