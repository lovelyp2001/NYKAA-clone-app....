
import "./Section.css";

import sos from "../assets/sos.avif";
import bridesmaids from "../assets/bridesmaids.avif";

import {sosproducts} from "../data/category2data";
import shopall from "../assets/shopall.avif";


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



function ImageCards() {
  return (
    <>
      <div className="Section-top">
        <img src={sos} alt="sos-banner" />
  

    
             <div className="Section-middle">

        <CardGrid data = {sosproducts}/>
             </div>


 </div>

         <div className="Section-footer">
            <img src={bridesmaids}/>
         </div>
         <div className="Section-Last">
             <img src ={shopall}/>
         </div>


    </>
  );
}

export default ImageCards;
