const routes = ['/', '/about', '/services', '/services/website-development', '/services/app-development', '/services/digital-marketing', '/services/social-media-management', '/services/graphic-design', '/services/video-editing', '/services/content-writing', '/services/academic-projects', '/contact', '/portfolio', '/privacy', '/terms', '/refund'];

export default function sitemap() {
  return routes.map((path) => ({ url: `https://quinova.tech${path}`, changeFrequency: path === '/' ? 'weekly' : 'monthly', priority: path === '/' ? 1 : 0.7 }));
}
