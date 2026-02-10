import "./Category.css";
import bigdaybeauty from "../assets/bigdaybeauty.avif";
import looksinspired from "../assets/looksinspired.avif";
import worthy from "../assets/worthy.avif";

import { beautyEssentials, looksInspired } from "../data/category2data";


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

function Category2() {
  return (
    <div className="category2-wrapper">

      <img src={bigdaybeauty} />


      <CardGrid data={beautyEssentials} />


      <img src={looksinspired} />


      <CardGrid data={looksInspired} />

      <img src={worthy}  />

    </div>
  );
}

export default Category2;
