import { StaticImage } from 'gatsby-plugin-image';
import GithubIcon from '../../assets/svg/icons/github.svg';
import { site } from '../../data/site';
import Container from '../Container';
import SimpleList from '../SimpleList';
import TextLink from '../TextLink';
import Title from '../Title';
import { FooterSourceStyled, FooterStyled } from './styled';

const Footer = () => (
  <FooterStyled id="contact">
    <Container>
      <Title as="h2" size="medium">
        Let&apos;s work together!
      </Title>
      <SimpleList
        featured
        items={[
          <TextLink key="email" href={`mailto:${site.email}`}>
            {site.email}
          </TextLink>,
          <TextLink key="phone" href={`tel:${site.phone.replaceAll(' ', '')}`}>
            {site.phone}
          </TextLink>,
          <TextLink key="estimate" href={`mailto:${site.email}?subject=Project%20estimate`}>
            Estimate project
          </TextLink>,
        ]}
      />
      <StaticImage src="../../assets/images/footer.png" alt="" width={1360} placeholder="none" />
      <FooterSourceStyled>
        <TextLink href={site.repositoryUrl} aria-label="Source code on GitHub">
          <GithubIcon aria-hidden="true" />
        </TextLink>
      </FooterSourceStyled>
    </Container>
  </FooterStyled>
);

export default Footer;
