import { useTheme } from 'next-themes';
import { Particles, ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

// Stable identities outside the component so tsParticles does not re-init unnecessarily.
const registerParticles = async (engine) => {
  await loadSlim(engine);
};

const createOptions = (color) => ({
  fullScreen: { enable: false },
  particles: {
    number: { value: 75, density: { enable: false } },
    paint: { color: { value: color }, fill: { enable: true } },
    opacity: {
      value: { min: 0.12, max: 0.45 },
      animation: { enable: true, speed: 0.8, sync: false },
    },
    size: { value: { min: 1.2, max: 3.2 } },
    links: { enable: false },
    move: {
      enable: true,
      random: true,
      speed: 0.75,
      direction: 'top',
      outModes: 'out',
    },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: 'bubble' },
    },
    modes: {
      bubble: { distance: 200, duration: 2, size: 0, opacity: 0 },
    },
  },
});

const lightOptions = createOptions('#3b82f6');
const darkOptions = createOptions('#93c5fd');

const fill = { position: 'absolute', inset: 0 };

export default function Background() {
  const { resolvedTheme } = useTheme();
  const options = resolvedTheme === 'dark' ? darkOptions : lightOptions;

  return (
    <ParticlesProvider init={registerParticles}>
      <Particles options={options} style={fill} />
    </ParticlesProvider>
  );
}
