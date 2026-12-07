// WUPP × FOLIE — Stats strip
const StatsStrip = ({ lang }) => {
  const t = [
    ['500', '+', 'folierte Fahrzeuge im Tal'],
    ['5', 'J', 'Garantie auf die Verarbeitung'],
    ['48', 'h', 'für die meisten Teilfolierungen'],
    ['3M', '', 'Premium-Folien · Avery · KPMF'],
  ];
  return (
    <div className="stats-strip">
      <div className="stats-strip-inner">
        {t.map(([num, unit, label], i) => (
          <div className="stat" key={i}>
            <div className="num">
              {/^\d+$/.test(num) ? <Counter to={parseInt(num, 10)} /> : num}
              {unit && <span className="unit">{unit}</span>}
            </div>
            <div className="label">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
window.StatsStrip = StatsStrip;
