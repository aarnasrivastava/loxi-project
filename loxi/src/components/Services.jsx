function Services() {
  return (
    <section className="bg-black text-white px-8 py-20">

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">
          Best agencies choose their <br /> clients wisely
        </h2>

        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          A corrupti blanditiis dignissimos.
        </p>
      </div>


      {/* Top 3 Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">

        <div className="border border-gray-700 p-8 rounded-lg hover:border-white transition">
          <h3 className="text-xl font-semibold mb-4">Product Engineering</h3>
          <p className="text-gray-400">
            Modern digital products built with scalable architecture.
          </p>
          <p className="mt-4 text-sm">View More →</p>
        </div>

        <div className="border border-gray-700 p-8 rounded-lg hover:border-white transition">
          <h3 className="text-xl font-semibold mb-4">UX/UI Design</h3>
          <p className="text-gray-400">
            Beautiful and user friendly designs for modern products.
          </p>
          <p className="mt-4 text-sm">View More →</p>
        </div>

        <div className="border border-gray-700 p-8 rounded-lg hover:border-white transition">
          <h3 className="text-xl font-semibold mb-4">Big Data & Analytics</h3>
          <p className="text-gray-400">
            Advanced data insights that help businesses grow faster.
          </p>
          <p className="mt-4 text-sm">View More →</p>
        </div>

      </div>



      {/* Image + Content Section */}

      <div className="grid md:grid-cols-2 gap-12 items-center mb-24">

        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          className="rounded-xl"
        />

        <div>

          <h2 className="text-3xl font-bold mb-6">
            Give us an idea that people <br /> want to spend time with
          </h2>

          <div className="space-y-6">

            <div>
              <h4 className="font-semibold">Boost Your Sale</h4>
              <p className="text-gray-400 text-sm">
                Strategic solutions that increase product engagement.
              </p>
            </div>

            <div>
              <h4 className="font-semibold">Idea & Analysis</h4>
              <p className="text-gray-400 text-sm">
                Research driven planning for better digital products.
              </p>
            </div>

          </div>

        </div>

      </div>



      {/* Second Heading */}

      <div className="text-center mb-16">

        <h2 className="text-4xl font-bold">
          We provide creative solutions <br /> for your business
        </h2>

        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

      </div>



      {/* Bottom 4 Cards */}

      <div className="grid md:grid-cols-2 gap-8 mb-12">

        <div className="border border-gray-700 p-8 rounded-lg">
          <h3 className="text-xl font-semibold mb-3">Business Strategy</h3>
          <p className="text-gray-400">
            Smart planning and execution for business growth.
          </p>
          <p className="mt-4 text-sm">View More →</p>
        </div>

        <div className="border border-gray-700 p-8 rounded-lg">
          <h3 className="text-xl font-semibold mb-3">Web Development</h3>
          <p className="text-gray-400">
            High quality modern websites and applications.
          </p>
          <p className="mt-4 text-sm">View More →</p>
        </div>

        <div className="border border-gray-700 p-8 rounded-lg">
          <h3 className="text-xl font-semibold mb-3">Digital Marketing</h3>
          <p className="text-gray-400">
            Reach the right audience with powerful campaigns.
          </p>
          <p className="mt-4 text-sm">View More →</p>
        </div>

        <div className="border border-gray-700 p-8 rounded-lg">
          <h3 className="text-xl font-semibold mb-3">Graphics Design</h3>
          <p className="text-gray-400">
            Creative visuals that build strong brand identity.
          </p>
          <p className="mt-4 text-sm">View More →</p>
        </div>

      </div>



      {/* Button */}

      <div className="text-center">
        <button className="border border-white px-6 py-3 rounded hover:bg-white hover:text-black transition">
          View All Services →
        </button>
      </div>

    </section>
  );
}

export default Services;