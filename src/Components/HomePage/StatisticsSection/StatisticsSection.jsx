import { FaTicketAlt, FaUsers, FaBuilding } from "react-icons/fa";

const stats = [
  {
    icon: <FaTicketAlt size={28} />,
    number: "500+",
    title: "Premium Events Held",
    description:
      "From concerts to conferences, Ticketo has powered hundreds of successful premium events.",
  },
  {
    icon: <FaUsers size={28} />,
    number: "25,000+",
    title: "Happy Attendees",
    description:
      "Thousands of attendees have enjoyed seamless ticket booking and unforgettable experiences.",
  },
  {
    icon: <FaBuilding size={28} />,
    number: "150+",
    title: "Vetted Organizations",
    description:
      "Trusted event organizers and companies rely on Ticketo to manage and sell tickets securely.",
  },
];

const StatisticsSection = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold">
            Trusted by Event Lovers &{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Organizers
            </span>
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Our growing community reflects the trust, success, and memorable
            experiences created through Ticketo.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {stats.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl p-8 bg-gradient-to-b from-purple-100/40 to-pink-100/40 border border-purple-100 hover:shadow-lg transition"
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-purple-600">
                {item.icon}
              </div>

              <h3 className="mt-6 text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                {item.number}
              </h3>

              <h4 className="mt-2 text-xl font-semibold">{item.title}</h4>

              <p className="mt-3 text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
