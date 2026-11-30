import { caseStudies } from '../../data/caseStudies';
import CaseBox from '../CaseBox';
import { Column, Row } from '../Grid';

const CaseStudiesGrid = ({ link }: { link?: string }) => (
  <Row float>
    {caseStudies.map(caseStudy => (
      <Column key={caseStudy.title} sizes={{ md: 6 }}>
        <CaseBox {...caseStudy} to={link} />
      </Column>
    ))}
  </Row>
);

export default CaseStudiesGrid;
