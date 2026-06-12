const testimonials = [
  {
    name: "Sarah Ahmed",
    role: "Event Attendee",
    quote:
      "Booking tickets with Ticketo was incredibly easy. The process was smooth, fast, and I received my confirmation instantly. Highly recommended!",
  },
  {
    name: "Michael Rahman",
    role: "Event Organizer",
    quote:
      "Ticketo helped me sell tickets effortlessly and manage my event without stress. The dashboard is simple yet powerful.",
  },
  {
    name: "Nusrat Jahan",
    role: "Regular Attendee",
    quote:
      "I love how easily I can discover upcoming events in one place. Ticketo made event booking much more convenient for me.",
  },
  {
    name: "David Hasan",
    role: "Conference Host",
    quote:
      "The real-time analytics and booking management features helped us run our event successfully. Great platform!",
  },
];

const TestimonialSection = () => {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold">
            What Our Users Say About{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Ticketo
            </span>
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Hear from attendees and organizers who trust Ticketo for seamless
            event experiences.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition duration-300"
            >
              <p className="text-gray-600 italic">“{item.quote}”</p>

              <div className="mt-6 border-t pt-4">
                <h4 className="font-bold">{item.name}</h4>
                <p className="text-sm text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
