import { StaticImage } from 'gatsby-plugin-image';
import type { ReactNode } from 'react';

export interface CaseStudy {
  title: string;
  tags: string[];
  image: ReactNode;
  hoverImage?: ReactNode;
  big?: boolean;
}

// StaticImage needs literal paths, so the images are declared here instead of being built from file names.
export const caseStudies: CaseStudy[] = [
  {
    title: 'Magician Frank',
    tags: ['React', 'Product Design'],
    image: <StaticImage src="../assets/images/case-studies/magician-frank.jpg" alt="" />,
    hoverImage: <StaticImage src="../assets/images/case-studies/magician-frank-back.jpg" alt="" />,
  },
  {
    title: 'Direct Cameras',
    tags: ['WordPress', 'Product Design'],
    image: <StaticImage src="../assets/images/case-studies/direct-cameras.jpg" alt="" />,
    big: true,
  },
  {
    title: 'True Bedding',
    tags: ['Shoplo', 'Product Design'],
    image: <StaticImage src="../assets/images/case-studies/true-bedding.jpg" alt="" />,
    big: true,
  },
  {
    title: 'Mali Resort',
    tags: ['Angular', 'Product Design'],
    image: <StaticImage src="../assets/images/case-studies/mali-resort.jpg" alt="" />,
    hoverImage: <StaticImage src="../assets/images/case-studies/mali-resort-back.jpg" alt="" />,
  },
];
