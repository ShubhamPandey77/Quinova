import { notFound } from 'next/navigation';
import SiteShell from '../../components/SiteShell';

const siteUrl = 'https://quinova.tech';
const pages = {
  '/': ['Quinova IT Solutions | Websites, Software & Digital Solutions', 'Quinova IT Solutions helps businesses plan and build websites, ecommerce platforms, software, mobile apps and digital experiences from Lucknow, India.'],
  '/about': ['About Quinova IT Solutions | Digital Solutions Team', 'Learn about Quinova IT Solutions, a Lucknow-based team focused on practical websites, software and digital services for growing businesses.'],
  '/services': ['Digital Services | Quinova IT Solutions', 'Explore Quinova IT Solutions services, including website and app development, digital marketing, social media, design, video and content.'],
  '/portfolio': ['Portfolio | Quinova IT Solutions', 'Explore selected public projects from Quinova IT Solutions, including Vendrax, Singh Medicals and Snifora.'],
  '/contact': ['Contact Quinova IT Solutions | Discuss Your Project', 'Contact Quinova IT Solutions to discuss website development, software, mobile apps or digital services for your business.'],
  '/privacy': ['Privacy Policy | Quinova IT Solutions', 'Read the Quinova IT Solutions privacy policy.'],
  '/terms': ['Terms of Service | Quinova IT Solutions', 'Read the Quinova IT Solutions terms of service.'],
  '/refund': ['Refund Policy | Quinova IT Solutions', 'Read the Quinova IT Solutions refund policy.'],
  '/careers': ['Training & Careers | Quinova IT Solutions', 'Explore training and career opportunities with Quinova IT Solutions.'],
  '/services/website-development': ['Website Development Services | Quinova IT Solutions', 'Custom, responsive website development for businesses that need a clear and useful online presence.'],
  '/services/social-media-management': ['Social Media Management | Quinova IT Solutions', 'Social media management services for businesses that need a consistent, purposeful online presence.'],
  '/services/video-editing': ['Video Editing Services | Quinova IT Solutions', 'Video editing for business, product and social media communication.'],
  '/services/graphic-design': ['Graphic Design Services | Quinova IT Solutions', 'Graphic design and visual identity support for clear, consistent brand communication.'],
  '/services/content-writing': ['Content Writing Services | Quinova IT Solutions', 'Useful website and marketing content written for people and search visibility.'],
  '/services/digital-marketing': ['Digital Marketing Services | Quinova IT Solutions', 'Digital marketing support focused on clear strategy, content and measurable business goals.'],
  '/services/app-development': ['Mobile App Development Services | Quinova IT Solutions', 'Plan and build practical mobile applications for business workflows and customer experiences.'],
  '/services/academic-projects': ['Academic Project Support | Quinova IT Solutions', 'Explore Quinova IT Solutions academic project support services.'],
};

function pathFrom(params) { return `/${(params.slug || []).join('/')}`.replace(/\/$/, '') || '/'; }

export function generateStaticParams() { return Object.keys(pages).filter((path) => path !== '/').map((path) => ({ slug: path.slice(1).split('/') })); }

export async function generateMetadata({ params }) {
  const path = pathFrom(await params); const entry = pages[path];
  if (!entry) return {};
  const [title, description] = entry; const canonical = path === '/' ? '/' : path;
  return { title, description, alternates: { canonical }, robots: path === '/careers' ? { index: false, follow: true } : { index: true, follow: true }, openGraph: { title, description, url: `${siteUrl}${canonical}` }, twitter: { title, description } };
}

export default async function Page({ params }) {
  const path = pathFrom(await params);
  if (!pages[path]) notFound();
  const [name, description] = pages[path];
  const url = `${siteUrl}${path}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><SiteShell path={path} /></>;
}
