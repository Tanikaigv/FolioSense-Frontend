import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const Brand = ({ light = false }) => (
  <Link to="/" className={'brand ' + (light ? 'light' : '')}>
    <span className="brand-icon">
      <BookOpen size={19} />
    </span>
    folio<span>sense</span>
    <i>.</i>
  </Link>
);

export default Brand;
