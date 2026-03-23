function Features() {
  return (
    <section className="bg-black text-white px-8 py-24">

      <div className="grid md:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>

          <h2 className="text-4xl font-bold leading-snug">
            Engaging more, refreshing <br />
            results. We trust you
          </h2>

          <p className="text-gray-400 mt-6 max-w-lg">
            Lorem ipsum dolor sit amet consectetur. Mauris pretium
            porttitor sit nec. A condimentum blandit turpis a nec
            phasellus et velit posuere eget.
          </p>


          {/* Feature Item 1 */}
          <div className="flex gap-4 mt-10">

            <div className="text-3xl">📢</div>

            <div>
              <h4 className="font-semibold text-lg">
                Advertising & Branding
              </h4>

              <p className="text-gray-400 text-sm mt-1">
                Lorem ipsum dolor sit amet consectetur. Mauris pretium
                porttitor sit nec.
              </p>
            </div>

          </div>


          {/* Feature Item 2 */}
          <div className="flex gap-4 mt-6">

            <div className="text-3xl">📣</div>

            <div>
              <h4 className="font-semibold text-lg">
                Public Relations
              </h4>

              <p className="text-gray-400 text-sm mt-1">
                Lorem ipsum dolor sit amet consectetur. Mauris pretium
                porttitor sit nec.
              </p>
            </div>

          </div>

        </div>



        {/* Right Image */}

        <div className="flex justify-center">

          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978"
            className="rounded-3xl w-full max-w-md"
          />

        </div>

      </div>

    </section>
  );
}

export default Features;