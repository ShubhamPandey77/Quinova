import { Award, TrendingUp, Rocket, Users, CheckCircle, Shield } from 'lucide-react';

function WhyChooseUsSection() {
  const reasons = [
    { icon: <Award className="w-8 h-8" />, title: '1+ Years of Expertise', desc: "A decade of proven success across web development, marketing, design, and digital strategy. We've evolved with the industry." },
    { icon: <TrendingUp className="w-8 h-8" />, title: '100+ Successful Projects', desc: "Every project completed on-time and on-budget. We've worked with startups, SMEs, and enterprises across diverse industries." },
    { icon: <Rocket className="w-8 h-8" />, title: 'Rapid Execution', desc: 'Agile processes and experienced team mean faster delivery without sacrificing quality or attention to detail.' },
    { icon: <Users className="w-8 h-8" />, title: 'Always Available', desc: '24/7 support means your questions are answered and issues are resolved whenever you need us, anywhere in the world.' },
    { icon: <CheckCircle className="w-8 h-8" />, title: '98% Satisfaction Rate', desc: 'Your success is genuinely our success. We back our work with a 100% satisfaction guarantee' },
    { icon: <Shield className="w-8 h-8" />, title: 'Results-Driven Approach', desc: 'Every recommendation backed by data and analytics. We measure success by your business growth, not vanity metrics.' },
  ];

  return (
    <section className="bg-white px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-2 inline-block font-semibold text-slate-600">Our Commitment</span>
          <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">Why Businesses Choose Quinova</h2>
          <p className="mx-auto max-w-3xl text-xl text-slate-600">We combine strategic thinking with technical excellence to deliver solutions that not only meet expectations but exceed them. Here's what makes us different.</p>
        </div>

        <div className="mb-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => (
            <div key={item.title} className="group rounded-lg border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8 transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-900 transition-colors group-hover:bg-slate-900 group-hover:text-white">{item.icon}</div>
              <h3 className="mb-3 text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
