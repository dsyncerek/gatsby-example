import { services } from '../../data/services';
import { Column, Row } from '../Grid';
import SimpleBox from '../SimpleBox';
import Text from '../Text';
import Title from '../Title';

const ServicesGrid = ({ link }: { link?: string }) => (
  <Row>
    {services.map(({ title: [first, second], description, icon }) => (
      <Column key={`${first} ${second}`} sizes={{ md: 6, xxl: 3 }}>
        <SimpleBox link={link} icon={icon} btnContext={`about ${first} ${second}`}>
          <Title as="h3" size="tiny">
            {first}
            <br />
            {second}
          </Title>
          <Text tight>{description}</Text>
        </SimpleBox>
      </Column>
    ))}
  </Row>
);

export default ServicesGrid;
