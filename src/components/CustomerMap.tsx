import { useEffect, useRef, useState } from 'react';
import { customerCities, indiaOutline, mapPoint } from '../data/customers';

export function CustomerMap() {
  const [selectedCity, setSelectedCity] = useState('');
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const city = customerCities.find(item => item.id === selectedCity);
  const anchor = city ? mapPoint(city) : null;
  const anchorY = city && anchor ? (anchor.y + city.labelOffset[1]) / 5.6 : 0;
  const anchorX = city && anchor ? (anchor.x + city.labelOffset[0]) / 5.6 : 50;
  useEffect(() => {
    if (!selectedCity) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setSelectedCity(''); buttons.current[selectedCity]?.focus(); }
    };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [selectedCity]);
  function close() { setSelectedCity(''); buttons.current[selectedCity]?.focus(); }
  function select(id: string) { setSelectedCity(current => current === id ? '' : id); }
  return <div className="customer-map" role="group" aria-label="Customer locations in India. Click a city to see its customers.">
    <svg viewBox="0 0 560 560" aria-hidden="true" focusable="false" onClick={event => { if (event.target === event.currentTarget) setSelectedCity(''); }}>
      <path className="customer-map-outline" d={indiaOutline} onClick={() => setSelectedCity('')} />
      {customerCities.map(item => {
        const { x, y } = mapPoint(item);
        return <g key={item.id}>
          <path className="customer-map-leader" d={`M${x},${y} L${x + item.labelOffset[0]},${y + item.labelOffset[1]}`} />
          <circle className={selectedCity === item.id ? 'customer-map-dot is-selected' : 'customer-map-dot'} cx={x} cy={y} r={selectedCity === item.id ? 7 : 4} />
          <circle className="customer-map-hit" cx={x} cy={y} r="12" fill="transparent" onClick={() => select(item.id)} />
        </g>;
      })}
    </svg>
    {customerCities.map(item => {
      const { x, y } = mapPoint(item);
      return <button key={item.id} ref={node => { buttons.current[item.id] = node; }} type="button" className={`customer-map-label ${selectedCity === item.id ? 'is-selected' : ''}`}
        style={{ left: `${(x + item.labelOffset[0]) / 5.6}%`, top: `${(y + item.labelOffset[1]) / 5.6}%` }}
        aria-label={`${item.name}, ${item.customers.length} ${item.customers.length === 1 ? 'customer' : 'customers'}`}
        aria-expanded={selectedCity === item.id} aria-controls={selectedCity === item.id ? 'customer-map-popup' : undefined} onClick={() => select(item.id)}>
        {item.name}<span>{item.customers.length}</span>
      </button>;
    })}
    <span className="customer-map-country" aria-hidden="true">INDIA</span>
    {city && <div id="customer-map-popup" className="customer-map-popup" role="region" aria-label={`Customers in ${city.name}`} aria-live="polite"
      style={{ left: `clamp(142px, ${anchorX}%, calc(100% - 142px))`, ...(anchorY > 50 ? { bottom: `${100 - anchorY + 6}%` } : { top: `${anchorY + 6}%` }) }}>
      <div className="customer-popup-heading"><h3>{city.name}</h3><button type="button" onClick={close} aria-label="Close customer popup">×</button></div>
      <ul>{city.customers.map(name => <li key={name}>{name}</li>)}</ul>
    </div>}
  </div>;
}
