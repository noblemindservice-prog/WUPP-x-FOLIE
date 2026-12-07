// WUPP × FOLIE — FAQ
const FAQ = ({ lang }) => {
  const t = {
    eyebrow: 'Fragen',
    title: 'Häufige Fragen',
    items: [
      ['Wie lange hält eine Folierung?',
       'Bei guter Pflege hält eine hochwertige Folierung fünf bis sieben Jahre. Auf unsere Verarbeitung geben wir fünf Jahre Garantie.'],
      ['Schädigt die Folie den Lack?',
       'Nein — im Gegenteil. Die Folie schützt den Originallack vor Steinschlag und UV. Sie lässt sich später rückstandsfrei und lackschonend wieder entfernen.'],
      ['Wie lange dauert eine Vollfolierung?',
       'Eine komplette Vollfolierung dauert je nach Fahrzeug und Aufwand zwei bis fünf Werktage. Teilfolierungen oft an einem einzigen Tag.'],
      ['Kann ich jede Wunschfarbe bekommen?',
       'Ja. Wir arbeiten mit 3M, Avery und KPMF und haben hunderte Farbtöne in Matt, Glanz, Satin und Struktur. Muster gibt es im Studio zum Anfassen.'],
      ['Muss ich die Folierung anmelden?',
       'Ein reiner Farbwechsel per Folie muss in Deutschland in die Fahrzeugpapiere eingetragen werden. Wir beraten Sie dazu und stellen die nötigen Unterlagen bereit.'],
    ],
  };

  const [open, setOpen] = React.useState(0);

  return (
    <section className="block bg-soft" id="faq">
      <div className="container" style={{ maxWidth: 960 }}>
        <div className="section-head left">
          <Reveal><span className="tag-pill"><span className="dot"></span><span className="tag">{t.eyebrow}</span></span></Reveal>
          <Reveal delay={80}><h2 className="display-section">{t.title}</h2></Reveal>
        </div>
        <Reveal>
          <div className="faq-list">
            {t.items.map(([q, a], i) => (
              <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{q}</span>
                  <span className="plus">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 5v14 M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                  </span>
                </button>
                <div className="faq-a"><div><div className="faq-a-inner">{a}</div></div></div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
window.FAQ = FAQ;
