import type { ReactNode } from 'react';
import AWSLogo from '../assets/svg/logos/aws.svg';
import GoogleLogo from '../assets/svg/logos/google.svg';
import IBMLogo from '../assets/svg/logos/ibm.svg';
import MicrosoftLogo from '../assets/svg/logos/microsoft.svg';
import OracleLogo from '../assets/svg/logos/oracle.svg';
import SlackLogo from '../assets/svg/logos/slack.svg';
import StorybookLogo from '../assets/svg/logos/storybook.svg';

export interface Technology {
  name: string;
  description: string;
  logo: ReactNode;
}

export const technologies: Technology[] = [
  {
    name: 'Microsoft Azure',
    description: 'Cloud hosting and managed databases for enterprise projects.',
    logo: <MicrosoftLogo role="img" aria-label="Microsoft" />,
  },
  {
    name: 'Amazon Web Services',
    description: 'Serverless backends, storage and content delivery.',
    logo: <AWSLogo role="img" aria-label="AWS" />,
  },
  {
    name: 'Storybook',
    description: 'Component workshop shared between designers and developers.',
    logo: <StorybookLogo role="img" aria-label="Storybook" />,
  },
  {
    name: 'Google Cloud',
    description: 'Data pipelines, analytics and machine learning services.',
    logo: <GoogleLogo role="img" aria-label="Google" />,
  },
  {
    name: 'IBM Cloud',
    description: 'Integrations with existing enterprise systems.',
    logo: <IBMLogo role="img" aria-label="IBM" />,
  },
  {
    name: 'Slack',
    description: 'Day-to-day communication with our clients.',
    logo: <SlackLogo role="img" aria-label="Slack" />,
  },
  {
    name: 'Oracle Database',
    description: 'Reliable relational storage for large datasets.',
    logo: <OracleLogo role="img" aria-label="Oracle" />,
  },
];
