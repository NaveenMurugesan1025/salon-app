function Home() {
  return (
    <div className="home">
      <h1>Vantha vettuvom Hair</h1>
      <p>Chennai, Tamil Nadu</p>

      <div className="gallery">
        <div className="image-box">
          <img
            src="https://plus.unsplash.com/premium_photo-1682090689948-2c8b24f501b7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG1lbnMlMjBoYWlyY3V0fGVufDB8fDB8fHww"
            alt="Men Hair Cut"
            className="gallery-item"
            width="900"
            height="600"
          />
          <h1><strong>Men's Hair Cut At Affordable Price</strong> <span style={{ color: 'black' }}>₹99</span></h1>
        </div>


         <div className="image-box">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e"
            alt="Women Hair Cut"
            className="gallery-item"
            width="900"
            height="600"
          />
            <h1><strong>Women's Hair Cut At Affordable Price</strong> <span style={{ color: 'black' }}>₹149</span></h1>
        </div>

        <div className="image-box">
          <img
            src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250"
            alt="Salon Services"
            className="gallery-item"
            width="900"
            height="600"
          />
             <h1><strong>Experience Premium Salon Services</strong> <span style={{ color: 'black' }}>At Budget Friendly Prices</span></h1>
            
        </div>
      </div>
    </div>
  );
}

export default Home;
