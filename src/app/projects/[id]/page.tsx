import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Code2 } from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);
import { projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.map((p) => ({
    id: p.id,
  }));
}

export default async function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.id === resolvedParams.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#D1CEC8] font-sans selection:bg-[#E53935] selection:text-[#0D0D0D]">
      <div className="max-w-4xl mx-auto px-8 md:px-16 py-32">
        
        {/* Back Link */}
        <Link 
          href="/#work" 
          className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[rgba(209,206,200,0.5)] hover:text-[#E53935] transition-colors duration-300 mb-20 group"
        >
          <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-300" />
          Back to Portfolio
        </Link>

        {/* Header */}
        <div className="mb-20">
          <div className="font-mono text-xs tracking-widest text-[#E53935] opacity-80 mb-6">
            // PROJECT {project.number}
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#D1CEC8] mb-8 leading-[0.9]">
            {project.title}
          </h1>
          <p className="text-xl md:text-2xl font-light text-[rgba(209,206,200,0.8)] max-w-2xl leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-12 border-y border-[rgba(209,206,200,0.1)] mb-20">
          <div>
            <h3 className="text-xs font-mono tracking-widest text-[rgba(209,206,200,0.4)] uppercase mb-4">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 text-xs font-mono tracking-wider uppercase border border-[rgba(209,206,200,0.1)] text-[rgba(209,206,200,0.5)] bg-[rgba(209,206,200,0.02)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          {project.githubUrl && (
            <div>
              <h3 className="text-xs font-mono tracking-widest text-[rgba(209,206,200,0.4)] uppercase mb-4">
                Links
              </h3>
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 border border-[rgba(209,206,200,0.15)] hover:border-[#E53935] hover:text-[#E53935] transition-colors duration-300 group"
              >
                <GithubIcon className="w-5 h-5" />
                <span className="text-sm font-mono tracking-widest uppercase">View Repository</span>
                <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100" />
              </a>
            </div>
          )}
        </div>

        {/* Project Image */}
        {project.imageUrl && (
          <div className="mb-20 rounded-sm overflow-hidden border border-[rgba(209,206,200,0.1)] bg-[rgba(209,206,200,0.02)] flex items-center justify-center p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={project.imageUrl} 
              alt={`${project.title} Screenshot`} 
              className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-sm"
            />
          </div>
        )}

        {/* Overview */}
        <div className="mb-20">
          <h2 className="text-2xl font-black tracking-tight mb-6 flex items-center gap-3">
            <span className="w-2 h-2 bg-[#E53935] rounded-full" />
            Overview
          </h2>
          <p className="text-lg md:text-xl text-[rgba(209,206,200,0.6)] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <div className="mb-20">
            <h2 className="text-2xl font-black tracking-tight mb-8 flex items-center gap-3">
              <span className="w-2 h-2 bg-[#E53935] rounded-full" />
              Key Features
            </h2>
            <div className="space-y-6">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-4 p-6 bg-[rgba(209,206,200,0.02)] border border-[rgba(209,206,200,0.05)] hover:border-[rgba(209,206,200,0.1)] transition-colors duration-300">
                  <Code2 className="w-6 h-6 text-[#E53935] shrink-0 mt-1" />
                  <p className="text-[rgba(209,206,200,0.8)] leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
