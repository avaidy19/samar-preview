import { CustomerMap } from './CustomerMap';

export function CustomersSection() {
  return <section className="customers-section" aria-labelledby="customers-title">
    <header className="customers-heading"><p className="eyebrow">ACROSS INDIA</p><h2 id="customers-title">Our customers</h2></header>
    <div className="customer-map-panel">
      <CustomerMap />
      <p className="customer-map-note">Tap a city to see our customers. Locations are approximate.</p>
    </div>
  </section>;
}
