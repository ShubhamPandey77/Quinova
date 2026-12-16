function TrustSection() {
  const trustPoints = [
    {
      title: "Requirements-led approach",
      desc: "We start by understanding the business need and project scope."
    },
    {
      title: "Transparent Communication",
      desc: "Clear updates throughout your project"
    },
    {
      title: "Practical delivery planning",
      desc: "Scope, priorities and review points are agreed for each project."
    },
    {
      title: "Ongoing support options",
      desc: "Maintenance and improvements can be discussed after launch."
    },
    {
      title: "Useful digital products",
      desc: "We focus on clear, usable solutions for real business workflows."
    },
    {
      title: "Transparent communication",
      desc: "Project decisions and next steps are kept clear."
    }
  ];

  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <span className="text-base font-semibold text-slate-600 tracking-normal">
              HOW WE WORK
            </span>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Built Around Your Requirements
          </h2>
                              <div className="w-20 h-1 bg-gray-600 mx-auto rounded-full mb-4"></div>

          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Quinova helps businesses plan and develop digital solutions that fit their requirements.
          </p>
        </div>
        

        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Why Companies Choose Quinova</h3>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {trustPoints.map((point, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold text-sm">✓</div>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{point.title}</p>
                  <p className="text-slate-600 text-sm">{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
