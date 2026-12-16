import { ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const featuredProject = {
  name: 'Vendrax',
  context: 'Ecommerce project',
  url: 'https://www.vendrax.in/',
  image: '/CaseStudy/vendrax.png',
  alt: 'Vendrax website preview',
  description: 'A public ecommerce project showcased by Quinova IT Solutions.',
};

const supportingProjects = [
  { name: 'Singh Medicals', context: 'Healthcare retail project', url: 'https://singhmedical.in/', image: '/CaseStudy/singhmedical.png', alt: 'Singh Medicals website preview', description: 'A public healthcare retail project showcased by Quinova IT Solutions.' },
  { name: 'Snifora', context: 'Ecommerce project', url: 'https://www.snifora.uk/', image: '/CaseStudy/snifora.png', alt: 'Snifora website preview', description: 'A public ecommerce project showcased by Quinova IT Solutions.' },
];

function ProjectLink({ url }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-slate-900 underline underline-offset-4 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-4">
      Visit project <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

export default function Portfolio() {
  return (
    <div className="bg-white pb-20 pt-28">
      <section className="mx-auto max-w-6xl px-6">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Selected work</p>
        <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">Projects built for real businesses.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">Explore a selection of public projects. Each link opens the live project in a new tab.</p>
      </section>

      <section aria-label="Featured portfolio project" className="mx-auto mt-14 max-w-6xl px-6">
        <article className="overflow-hidden border border-slate-800 bg-slate-950 text-white shadow-2xl">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
            <div className="relative min-h-72 bg-slate-900">
              <img src={featuredProject.image} alt={featuredProject.alt} className="h-full w-full object-cover opacity-90" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-6 pt-20">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">Featured project</p>
              </div>
            </div>
            <div className="flex flex-col justify-between p-8 sm:p-10">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-300">{featuredProject.context}</p>
                <h2 className="mt-4 text-4xl font-black tracking-tight">{featuredProject.name}</h2>
                <p className="mt-5 max-w-md leading-relaxed text-slate-300">{featuredProject.description}</p>
              </div>
              <a href={featuredProject.url} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex w-fit items-center gap-2 border border-white bg-white px-5 py-3 font-bold text-slate-950 transition-colors hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-4 focus:ring-offset-slate-950">
                Visit featured project <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </section>

      <section aria-label="More portfolio projects" className="mx-auto mt-10 max-w-6xl px-6">
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <h2 className="text-2xl font-black text-slate-950">More selected work</h2>
          <p className="text-sm text-slate-600">Public project links</p>
        </div>
        <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-2">
          {supportingProjects.map((project) => (
            <article key={project.name} className="bg-white p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-[9rem_1fr] sm:items-start">
                <img src={project.image} alt={project.alt} className="aspect-[4/3] w-full border border-slate-200 object-cover sm:h-28" loading="lazy" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{project.context}</p>
                  <h3 className="mt-2 text-2xl font-bold text-slate-950">{project.name}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{project.description}</p>
                  <div className="mt-5"><ProjectLink url={project.url} /></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-6">
        <div className="border-l-4 border-slate-950 bg-slate-100 p-8 sm:p-10">
          <h2 className="text-3xl font-black text-slate-950">Have a project in mind?</h2>
          <p className="mt-3 max-w-2xl text-slate-700">Tell us what you need to build, improve or automate. We will discuss the right next step for your requirements.</p>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 bg-slate-950 px-5 py-3 font-bold text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-4">
            Discuss your requirements <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
