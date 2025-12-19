export default function TestimonialsSection() {
  const testimonials = {
    column1: [
      {
        name: "Emeka U.",
        date: "January 29, 2026",
        text: "Lightwatch really simplified the process of recharging my postpaid meter. With just a few clicks, I can pay my bills from anywhere. Their customer service is also very responsive.",
        avatar: "EU",
      },
      {
        name: "Oluwaseun A.",
        date: "March 15, 2025",
        text: "As someone who lives in a busy city, Lightwatch has made paying my electricity bills hassle-free. The platform is fast, secure, and trustworthy. Highly recommend it to anyone!",
        avatar: "OA",
      },
      {
        name: "Chioma N.",
        date: "February 10, 2025",
        text: "I've been using Lightwatch for months now and I'm impressed with how easy it is to use. No more standing in long queues!",
        avatar: "CN",
      },
    ],

    column2: [
      {
        name: "Tobi A.",
        date: "October 28, 2026",
        text: "For months, I was dealing with long queues and delays to get electricity units, but Lightwatch changed all that. It's so convenient, and I can trust that my transactions are safe.",
        avatar: "TA",
      },
      {
        name: "Aisha M.",
        date: "September 02, 2025",
        text: "Become my go-to for meter top-ups. I appreciate the transparency and quick service. It saves me so much time!",
        avatar: "AM",
      },
      {
        name: "Ibrahim K.",
        date: "November 12, 2026",
        text: "The best electricity payment platform I've used. Fast, reliable, and secure. No complaints at all!",
        avatar: "IK",
      },
    ],
  };

  return (
    <div className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="ml-4">
          <div className="inline-block bg-red-800 text-white px-4 py-1 rounded-full text-xs font-medium">
            TESTIMONIALS
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
            Hear What
            <br />
            Others Say
          </h2>

          <p className="text-gray-600 mt-4 max-w-sm">
            Discover what our valued clients and partners have to say about
            their experiences working with us.
          </p>
        </div>

        <div className="col-span-2 grid grid-cols-2 gap-6">
          <div className="h-[350px] overflow-hidden">
            <div className="animate-scroll-up space-y-4">
              {[...testimonials.column1, ...testimonials.column1].map(
                (t, i) => (
                  <TestimonialCard key={`c1-${i}`} {...t} />
                )
              )}
            </div>
          </div>

          <div className="h-[350px] overflow-hidden">
            <div className="animate-scroll-down space-y-4">
              {[...testimonials.column2, ...testimonials.column2].map(
                (t, i) => (
                  <TestimonialCard key={`c2-${i}`} {...t} />
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollUp {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }

        @keyframes scrollDown {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }

        .animate-scroll-up {
          animation: scrollUp 30s linear infinite;
        }

        .animate-scroll-down {
          animation: scrollDown 30s linear infinite;
        }
      `}</style>
    </div>
  );
}

function TestimonialCard({ name, date, text, avatar }) {
  return (
    <div className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-[#1E293B] text-white flex items-center justify-center font-semibold">
          {avatar}
        </div>

        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 text-sm">{name}</h4>
          <p className="text-xs text-gray-500 mb-2">{date}</p>
          <p className="text-gray-700 text-sm leading-relaxed">"{text}"</p>
        </div>
      </div>
    </div>
  );
}
