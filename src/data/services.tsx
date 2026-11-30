import type { ReactNode } from 'react';
import MobileIcon from '../assets/svg/icons/mobile.svg';
import ProductIcon from '../assets/svg/icons/product.svg';
import StaffIcon from '../assets/svg/icons/staff.svg';
import WebIcon from '../assets/svg/icons/web.svg';

export interface Service {
  title: [string, string];
  description: string;
  icon: ReactNode;
}

export const services: Service[] = [
  {
    title: ['Web', 'Development'],
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Aliquam vestibulum morbi blandit cursus risus mi.',
    icon: <WebIcon aria-hidden="true" />,
  },
  {
    title: ['Mobile', 'Development'],
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Natoque penatibus et magnis dis parturient.',
    icon: <MobileIcon aria-hidden="true" />,
  },
  {
    title: ['Product', 'Design'],
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Faucibus turpis in eu mi neque egestas congue.',
    icon: <ProductIcon aria-hidden="true" />,
  },
  {
    title: ['Team', 'Augmentation'],
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ullamcorper sit amet risus nullam eget.',
    icon: <StaffIcon aria-hidden="true" />,
  },
];
