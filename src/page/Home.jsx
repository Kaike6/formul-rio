import "../style/home.css";

function Home() {
  return (
    <div className="home">
      <header className="home-header">
        <h1>PriGame 🎮</h1>
        <p>Bem-vindo ao seu mundo gamer</p>
      </header>

      <section className="home-cards">
        <div className="card">
          <h2>🎮 Jogos</h2>
          <p>Explore os melhores jogos disponíveis</p>
          <button>Ver jogos</button>
        </div>

        <div className="card">
          <h2>🕹️ Consoles</h2>
          <p>Veja PS, Xbox e muito mais</p>
          <button>Ver consoles</button>
        </div>

        <div className="card">
          <h2>🔥 Ofertas</h2>
          <p>Promoções imperdíveis</p>
          <button>Ver ofertas</button>
        </div>
      </section>
    </div>
  );
}

export default Home;