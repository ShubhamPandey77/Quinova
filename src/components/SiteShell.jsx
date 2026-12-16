'use client';

import { useRouter } from 'next/navigation';
import { Toaster } from 'react-hot-toast';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import Home from '../legacy-pages/home/Home';
import Services from '../legacy-pages/services/Services';
import WebsiteDevelopment from '../legacy-pages/services/WebsiteDevelopment';
import SocialMediaManagement from '../legacy-pages/services/SocialMediaManagement';
import VideoEditing from '../legacy-pages/services/VideoEditing';
import GraphicDesign from '../legacy-pages/services/GraphicDesign';
import ContentWriting from '../legacy-pages/services/ContentWriting';
import DigitalMarketing from '../legacy-pages/services/DigitalMarketing';
import AppDevelopment from '../legacy-pages/services/AppDevelopment';
import AcademicProjects from '../legacy-pages/services/AcademicProjects';
import AboutUs from '../legacy-pages/aboutUs/AboutUs';
import ContactUs from '../legacy-pages/contactUs/ContactUs';
import PrivacyPolicy from '../legacy-pages/policies/PrivacyPolicy';
import TermsOfService from '../legacy-pages/policies/TermsOfService';
import RefundPolicy from '../legacy-pages/policies/RefundPolicy';
import Training from '../legacy-pages/training/Training';
import Portfolio from '../legacy-pages/portfolio/Portfolio';

const views = { '/': Home, '/services': Services, '/services/website-development': WebsiteDevelopment, '/services/social-media-management': SocialMediaManagement, '/services/video-editing': VideoEditing, '/services/graphic-design': GraphicDesign, '/services/content-writing': ContentWriting, '/services/digital-marketing': DigitalMarketing, '/services/app-development': AppDevelopment, '/services/academic-projects': AcademicProjects, '/about': AboutUs, '/contact': ContactUs, '/privacy': PrivacyPolicy, '/terms': TermsOfService, '/refund': RefundPolicy, '/careers': Training, '/portfolio': Portfolio };

export default function SiteShell({ path }) {
  const router = useRouter(); const View = views[path];
  return <div className="min-h-screen gradient-bg"><a href="#main-content" className="skip-link">Skip to main content</a><ScrollToTop /><Navbar /><main id="main-content" tabIndex="-1"><View navigate={(target) => router.push(target.startsWith('/') ? target : `/${target}`)} /></main><Footer /><Toaster position="bottom-right" toastOptions={{ duration: 4000, style: { background: '#363636', color: '#fff' } }} /></div>;
}
