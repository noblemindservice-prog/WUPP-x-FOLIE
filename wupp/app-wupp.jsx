// WUPP × FOLIE — same v2 composition, single global 3D bg video.
const App = () => {
  const [lang, setLang] = React.useState('de');

  const tickerItems = ['Vollfolierung', 'Teilfolierung', 'Farbwechsel', 'Lackschutzfolie (PPF)', 'Scheibentönung', 'Chrome Delete'];

  return (
    <>
      <GlobalVideoBg />
      <Navbar lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <StatsStrip lang={lang} />
      <Ticker items={tickerItems} />
      <WhyWerk lang={lang} />
      <Features lang={lang} />
      <VideoShowcase lang={lang} />
      <Process lang={lang} />
      <Pricing lang={lang} />
      <Comparison lang={lang} />
      <FAQ lang={lang} />
      <CTABanner lang={lang} />
      <Footer lang={lang} setLang={setLang} />
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
