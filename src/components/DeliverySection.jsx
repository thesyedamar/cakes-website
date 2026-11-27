import { delivery, formatKSh } from '../data.js';

export default function DeliverySection() {
  return (
    <section
      id="delivery"
      className="section-band section-kiwi"
      aria-labelledby="delivery-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">{delivery.eyebrow}</p>
            <h2 id="delivery-heading" className="section-title">
              Chilled delivery across <span className="section-title-accent">Nairobi</span>
            </h2>
          </div>
          <p className="section-lead" style={{ margin: 0, maxWidth: '42ch' }}>
            {delivery.note}
          </p>
        </div>

        <div className="delivery-grid">
          <div className="delivery-table-card">
            <table className="delivery-table">
              <thead>
                <tr>
                  <th scope="col">Nairobi zone</th>
                  <th scope="col">Window</th>
                  <th scope="col">Fee</th>
                </tr>
              </thead>
              <tbody>
                {delivery.zones.map((row) => (
                  <tr key={row.zone}>
                    <td>{row.zone}</td>
                    <td className="tabular">{row.window}</td>
                    <td className="tabular">{formatKSh(row.fee)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pickup-card">
            <div>
              <h3 className="pickup-title">{delivery.pickup.name}</h3>
              <p className="pickup-address">{delivery.pickup.address}</p>
            </div>

            <div className="pickup-hours">
              {delivery.pickup.hours.map((item) => (
                <div key={item.days} className="pickup-hour-row">
                  <span>{item.days}</span>
                  <strong className="tabular">{item.time}</strong>
                </div>
              ))}
            </div>

            <div className="map-frame-wrap">
              <iframe
                title="Zawadi Cakes Kilimani Bakery Location Map"
                src={delivery.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
