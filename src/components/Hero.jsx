
import "./Hero.css";

import luxury from "../assets/luxury.avif";
import weddingkit from "../assets/weddingkit.avif";
import bridetribe from "../assets/bridetribe.avif";
import savings from "../assets/savings.avif";

import { luxuryProducts, Savingsproducts } from "../data/category2data";

function CardGrid({ data }) {
  return (
    <div className="category2-cards-grid">
      {data.map((item, index) => (
        <div key={index} className="category2-card">
          <img src={item.img} alt={item.title} />

        </div>
      ))}
    </div>
  );
}


function Hero() {
  return (
    <div className="category2-wrapper">

      <img src={savings} width="100%" />

     
      <CardGrid data={Savingsproducts} />

      <img src={luxury} width="100%" />

     <div className="category2-middle">
     
      <CardGrid data={luxuryProducts} />
    </div>
    
      <img src={weddingkit} width="100%" />
      <img src={bridetribe} width="100%" />


    </div>
  );
}

export default Hero;
