import Image from 'next/image';
import { Fade } from 'react-awesome-reveal';

const photos = [
  { src: '/berlin.jpg', alt: 'Berlin', eager: true },
  { src: '/book.jpg', alt: 'Reading', eager: true },
  { src: '/saving.jpg', alt: 'Investing', eager: true },
  { src: '/space.jpg', alt: 'Open space', eager: false },
  { src: '/coding.jpg', alt: 'Coding', eager: false },
  { src: '/steak.jpg', alt: 'Good food', eager: false },
];

export default function Gallery() {
  return (
    <section className="w-full mt-14">
      <Fade triggerOnce duration={800}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className="surface-card surface-card-interactive overflow-hidden"
            >
              <Image
                className="image-card transition duration-500 transform hover:scale-105"
                src={photo.src}
                width={400}
                height={250}
                alt={photo.alt}
                loading={photo.eager ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </div>
      </Fade>
    </section>
  );
}
