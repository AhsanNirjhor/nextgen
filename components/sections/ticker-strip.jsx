import { TICKER_ITEMS } from "../../data/site-content";

export function TickerStrip() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section className="ticker" aria-label="Service highlights">
      <div className="ticker-track">
        {items.map((item, index) => (
          <div key={`${item}-${index}`} className="ticker-item">
            {item}
            <span className="ticker-sep">◆</span>
          </div>
        ))}
      </div>
    </section>
  );
}
