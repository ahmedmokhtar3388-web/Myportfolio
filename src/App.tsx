import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import type {
  InquiryProjectTypeKey,
  Lang,
  ProjectItem,
} from './data/projects';
import { SITE_COPY } from './data/translations';

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [preselectedRequest, setPreselectedRequest] = useState<{
    key: InquiryProjectTypeKey;
    seq: number;
  } | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = SITE_COPY[lang].documentTitle;
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleRequestSimilar = (projectTypeKey: InquiryProjectTypeKey) => {
    setPreselectedRequest((prev) => ({
      key: projectTypeKey,
      seq: (prev?.seq ?? 0) + 1,
    }));
    setSelectedProject(null);

    window.requestAnimationFrame(() => {
      const contactSection = document.getElementById('contact');
      contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100">
      <Navbar lang={lang} onToggleLang={handleToggleLang} />
      <main>
        <HeroSection lang={lang} />
        <ProjectsSection lang={lang} onSelectProject={setSelectedProject} />
        <ServicesSection lang={lang} />
        <ProcessSection lang={lang} />
        <ContactSection lang={lang} preselectedRequest={preselectedRequest} />
      </main>
      <Footer lang={lang} />
      <FloatingWhatsApp lang={lang} />
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}
