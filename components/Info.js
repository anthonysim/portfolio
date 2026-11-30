import Image from 'next/image';
import { Fade } from 'react-awesome-reveal';

export default function Info() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <Fade triggerOnce duration={800}>
        <div className="surface-card p-8 sm:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-10">
          <div className="flex-shrink-0 avatar-ring">
            <Image
              className="image-avatar rounded-full bg-white dark:bg-gray-900"
              src="/me.png"
              width={200}
              height={200}
              alt="Anthony Sim"
              loading="eager"
            />
          </div>

          <div className="text-center md:text-left space-y-4">
            <p className="text-base sm:text-lg leading-relaxed">
              Hello, my name is <span className="font-semibold">Anthony Sim</span>. I am a Software Engineer from Los Angeles, CA with a background in Accounting, Auditing, and Finance.
            </p>
            <p className="text-base sm:text-lg text-secondary leading-relaxed">
              Besides tech, I enjoy traveling, thinking, investing, eating good food, as well as quiet and open spaces.
            </p>
          </div>
        </div>
      </Fade>
    </div>
  );
}
