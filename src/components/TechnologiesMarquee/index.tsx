import { technologies } from '../../data/technologies';
import LogoCard from '../LogoCard';
import Marquee from '../Marquee';

const TechnologiesMarquee = () => (
  <Marquee
    label="Technologies we use"
    items={technologies.map(({ name, description, logo }) => (
      <LogoCard key={name} logo={logo}>
        {description}
      </LogoCard>
    ))}
  />
);

export default TechnologiesMarquee;
