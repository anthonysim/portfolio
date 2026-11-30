import Image from 'next/image';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Fade } from 'react-awesome-reveal';

const projects = [
  {
    title: 'Pathfinder',
    image: '/gallery.png',
    alt: 'Pathfinder photo gallery preview',
    demoUrl: 'https://drive.google.com/file/d/1rfPGLxtbYbj-o4c6W4brkdPLLKnoJXWw/view?usp=sharing',
    githubUrl: 'https://github.com/rpt26-fec-pathfinder/anthony-photo-gallery-service',
    description:
      'Pathfinder is a React full-stack application for online video game purchases (desktop only).',
    tags: [
      'react',
      'aws',
      'styled-components',
      'framer-motion',
      'docker',
      'express',
      'mongo',
    ],
  },
  {
    title: 'Factory',
    image: '/title.png',
    alt: 'Factory course platform preview',
    githubUrl: 'https://github.com/rpt26-sdc-factory/anthony-titleBanner-service',
    description:
      'Factory is a React full-stack application for online courses available for purchase.',
    tags: [
      'react',
      'aws',
      'express',
      'postgres',
      'k6',
      'loaderio',
      'newrelic',
      'redis',
    ],
  },
  {
    title: 'Portfolio',
    image: '/portfolio.png',
    alt: 'Personal portfolio site preview',
    githubUrl: 'https://github.com/anthonysim/portfolio',
    description:
      'My personal portfolio site that you are currently on, developed using Next.js and Tailwind CSS and deployed on Vercel.',
    tags: [
      'nextjs',
      'next-themes',
      'tailwindcss',
      'react-icons',
      'nodemailer',
      'react-awesome-reveal',
      'tsparticles',
      'vercel',
    ],
  },
];

export default function Cards() {
  return (
    <div className="w-full">
      <Fade triggerOnce duration={800}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {projects.map((project) => (
            <article
              key={project.title}
              className="surface-card surface-card-interactive overflow-hidden flex flex-col"
            >
              <div className="overflow-hidden border-b border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900">
                <Image
                  className="image-card transition duration-500 transform hover:scale-105"
                  src={project.image}
                  alt={project.alt}
                  width={400}
                  height={250}
                  loading="eager"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold tracking-tight mb-2">
                  {project.title}
                </h2>
                <p className="text-sm text-secondary leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-pill">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-800 flex items-center gap-3">
                  {project.demoUrl && (
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href={project.demoUrl}
                      className="btn-primary text-xs py-2 px-4 flex-1"
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      <span>Demo</span>
                    </a>
                  )}
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href={project.githubUrl}
                    className="btn-secondary text-xs py-2 px-4 flex-1"
                  >
                    <FaGithub className="text-sm" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Fade>
    </div>
  );
}
