import { Fade } from 'react-awesome-reveal';
import { FaLaptopCode, FaServer, FaVial, FaTools } from 'react-icons/fa';

const categories = [
  {
    title: '< FrontEnd />',
    icon: FaLaptopCode,
    items: [
      'React.js',
      'Next.js',
      'JavaScript',
      'TypeScript',
      'HTML / CSS / SASS',
      'Redux',
      'Tailwind CSS',
      'Bootstrap',
      'Styled Components',
    ],
  },
  {
    title: '< BackEnd />',
    icon: FaServer,
    items: [
      'Express.js',
      'Node.js',
      'MongoDB',
      'Mongoose',
      'Postgres',
      'MySQL',
    ],
  },
  {
    title: '< Testing />',
    icon: FaVial,
    items: [
      'Chai',
      'Mocha',
      'New Relic',
      'LoaderIO',
      'Enzyme',
      'Jest',
    ],
  },
  {
    title: '< Other />',
    icon: FaTools,
    items: [
      'Git / GitHub',
      'Webpack',
      'Babel',
      'NPM',
      'Azure DevOps',
    ],
  },
];

export default function TechList() {
  return (
    <section className="w-full">
      <Fade triggerOnce duration={800}>
        <div className="text-center mb-12">
          <span className="section-eyebrow mb-4">Tech Stack</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Technologies &amp; <span className="accent-gradient-text">Tools</span>
          </h2>
        </div>
      </Fade>

      <Fade triggerOnce direction="up" duration={700}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="surface-card surface-card-interactive p-6 flex flex-col"
              >
                <div className="flex items-center space-x-3 mb-5">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400">
                    <Icon className="text-lg" />
                  </div>
                  <h3 className="font-mono text-sm font-semibold tracking-tight">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Fade>
    </section>
  );
}
