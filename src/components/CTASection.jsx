import React from "react";

const CTASection = () => {
  return (
    <section className="bg-white py-12">
      <div
        className="
          relative  mx-32 h-103.5
          bg-[#4A3AFF] text-white
          overflow-hidden
          [clip-path:polygon(6%_0,100%_0,100%_88%,94%_100%,0_100%,0_12%)]
        "
      >
        <div className="grid items-center gap-10 px-8 py-12 lg:grid-cols-2 lg:px-14 lg:py-16">
          {/* Left */}
          <div className="max-w-xl">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Start posting <br /> jobs today
            </h1>

            <p className="mt-6 text-lg text-white/90">
              Start posting jobs for only $10.
            </p>

            <button className="mt-10 inline-flex items-center justify-center rounded bg-white px-6 py-3 font-semibold text-[#4A3AFF] shadow-sm hover:bg-white/95">
              Sign Up For Free
            </button>
          </div>

          {/* Right (mockup image) */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/5">
              <img
                src="/dashboard.png"
                alt="Dashboard preview"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default CTASection;
