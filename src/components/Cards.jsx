import Card from "react-bootstrap/Card";
import "./Cards.css";

function Cards({ data = [] }) {
  return (
    <div className="home-container">
      {data.map((item, index) => (
        <Card key={index} className="product-card">

           <div className="img-wrapper">
          <img src={item.img} alt={item.title} />
          </div>

         <div className="card-info">
            <p className="title">{item.title}</p>

            <div className="price-row">
              <span className="price">₹{item.price}</span>
              <span className="mrp">₹{item.mrp}</span>
              <span className="off">{item.off}% OFF</span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default Cards;
