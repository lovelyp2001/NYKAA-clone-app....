import "./Category.css";
import Category2 from "./Category2";
import Cards from "./Cards";
import Hero from "./Hero";
import Section from "./Section";
import Footer from "./Footer";

import products from "../data/products";
import products2 from "../data/products2";

import flower from "../assets/flower.avif";
import codee from "../assets/codee.avif"; 
import bridalbeauty from "../assets/bridalbeauty.avif";
import mehndi from "../assets/mehndi.avif";
import sangeet from "../assets/sangeet.avif";
import wedding from "../assets/wedding.avif";
import haldi from "../assets/haldi.avif";
import reception from "../assets/reception.avif";
import flashdeals from "../assets/flashdeals.webp";
import off from "../assets/off.gif";
import oooff from "../assets/oooff.gif";


function Category() {
  return (
    <div className="category-bar">

   
      <div className="category-container">
        <span>Makeup</span>
        <span>Skin</span>
        <span>Hair</span>
        <span>Appliances</span>
        <span>Bath & Body</span>
        <span>Natural</span>
        <span>Mom & Baby</span>
        <span>Health & Wellness</span>
        <span>Men</span>
        <span>Fragrance</span>
        <span>Lingerie & Accessories</span>
        <span className="sale">SALE</span>
      </div>
      

      <img src={flower} width="100%" />
      <img src={codee} width="100%" />

      <div className="flash-wrapper">
        <img src={flashdeals} />
        <div className="flash-cards-row">
          <img src={off} />
          <img src={oooff} />
        </div>
      </div>

      <img src={bridalbeauty} width="100%" />

      <div className="category-wedding-essentials">
        <img src={mehndi} />
        <img src={sangeet} />
        <img src={wedding} />
        <img src={haldi} />
        <img src={reception} />
      </div>

  
      <Category2 />

      <Cards data={products} />

      <Hero />


      <Cards data={products2} />

      <Section/>
      <Footer/>

    </div>
  );
}

export default Category;
