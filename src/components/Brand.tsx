import { Link } from 'react-router-dom';

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Samar Instruments home">
      <span className="brand-mark" aria-hidden="true">
        <img className="brand-outer" src={`${import.meta.env.BASE_URL}images/logo-outer.svg`} alt="" width="47" height="55" />
        <img className="brand-inner" src={`${import.meta.env.BASE_URL}images/logo-inner.svg`} alt="" width="14" height="16" />
      </span>
      <span className="brand-name"><span>Samar</span><span>instruments</span></span>
    </Link>
  );
}
