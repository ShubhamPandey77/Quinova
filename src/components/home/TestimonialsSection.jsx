import { forwardRef } from 'react';
import { motion as Motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { FaRegUser } from 'react-icons/fa';

const avatarColors = [
  { bg: 'bg-slate-50', text: 'text-slate-500', border: 'border-slate-100' },
  { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-200' },
  { bg: 'bg-slate-50', text: 'text-slate-400', border: 'border-slate-100' },
  { bg: 'bg-slate-200', text: 'text-slate-700', border: 'border-slate-300' },
  { bg: 'bg-slate-50', text: 'text-slate-600', border: 'border-slate-200' },
  { bg: 'bg-slate-100', text: 'text-slate-500', border: 'border-slate-100' },
];

function avatarFor(name) {
  return avatarColors[name.split('').reduce((total, character) => total + character.charCodeAt(0), 0) % avatarColors.length];
}

function TestimonialCard({ testimonial }) {
  const avatar = avatarFor(testimonial.name);
  return (
    <div className="mb-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] last:mb-0">
      <div className="mb-4 flex items-center gap-3">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${avatar.bg} ${avatar.border}`}><FaRegUser className={`h-4 w-4 ${avatar.text}`} /></div>
        <div className="overflow-hidden">
          <div className="flex items-center gap-1"><h4 className="truncate text-sm font-bold text-slate-900">{testimonial.name}</h4><ShieldCheck className="h-3.5 w-3.5 shrink-0 text-slate-900" /></div>
          <p className="truncate text-[12px] font-medium text-slate-500">@{testimonial.company.toLowerCase().replace(/\s+/g, '')}</p>
        </div>
      </div>
      <blockquote className="text-[14px] italic leading-relaxed text-slate-700">&quot;{testimonial.text}&quot;</blockquote>
      {testimonial.result && <div className="mt-4 border-t border-slate-50 pt-3"><div className="inline-flex animate-pulse items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />{testimonial.result}</div></div>}
    </div>
  );
}

function MarqueeColumn({ items, duration = 35, reverse = false, delay = 0 }) {
  return <div className="relative h-[500px] overflow-hidden"><Motion.div animate={{ y: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }} transition={{ duration, ease: 'linear', repeat: Infinity, delay }} whileHover={{ animationPlayState: 'paused' }} className="flex flex-col">{[...items, ...items].map((item, index) => <TestimonialCard key={`${item.name}-${index}`} testimonial={item} />)}</Motion.div></div>;
}

const TestimonialsSection = forwardRef(function TestimonialsSection({ testimonials, eventType = '' }, ref) {
  const firstEnd = Math.ceil(testimonials.length / 3);
  const secondEnd = Math.ceil(testimonials.length * 2 / 3);
  const col1 = testimonials.slice(0, firstEnd);
  const col2 = testimonials.slice(firstEnd, secondEnd);
  const col3 = testimonials.slice(secondEnd);
  const background = eventType === 'About' ? 'py-10 sm:py-12' : 'bg-[#FAFAFA] py-12 sm:py-16';

  return <section id="testimonials-section" ref={ref} className={`relative overflow-hidden px-4 sm:px-6 ${background}`}><div className="relative z-10 mx-auto max-w-7xl">
    {eventType !== 'About' && <div className="relative mb-8 text-center sm:mb-10"><div className="mb-4 inline-flex items-center gap-3"><div className="h-px w-12 bg-gradient-to-r from-transparent via-slate-300 to-transparent" /><span className="text-sm font-semibold tracking-normal text-slate-600 sm:text-base">TESTIMONIALS</span><div className="h-px w-12 bg-gradient-to-r from-transparent via-slate-300 to-transparent" /></div><Motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl md:text-5xl">What our clients think !!</Motion.h2><div className="mx-auto h-1 w-16 rounded-full bg-gray-600 sm:w-20" /></div>}
    <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"><div className="pointer-events-none absolute top-0 left-0 z-20 h-20 w-full bg-gradient-to-b from-[#FAFAFA] to-transparent" /><div className="pointer-events-none absolute bottom-0 left-0 z-20 h-20 w-full bg-gradient-to-t from-[#FAFAFA] to-transparent" /><MarqueeColumn items={[...col1, ...col2]} duration={30} /><div className="hidden md:block"><MarqueeColumn items={[...col3, ...col1]} duration={35} reverse /></div><div className="hidden lg:block"><MarqueeColumn items={[...col2, ...col3]} duration={25} /></div></div>
  </div><div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.02]"><span className="whitespace-nowrap text-[10rem] font-black sm:text-[15rem] lg:text-[20rem]">REVIEWS</span></div></section>;
});

export default TestimonialsSection;
