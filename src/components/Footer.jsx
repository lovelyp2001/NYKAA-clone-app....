
import "./Footer.css";

import free from '../assets/Free-shipping.svg';
import Rtn from '../assets/rtn.svg';
import Brands from '../assets/Brands.svg';
import Authenticity from '../assets/Authenticity.svg';
function Footer() {
    return (
        <>

            <footer className="footer">
                
                <div className="footer-top">
                    <div className="footer-top-box">

                  
                        <div className="footer-top-item">
                           <div>
                                <p className="title">Get special discount on your inbox</p>
                                <div className="email-box">
                                    <input type="email" placeholder="Your Email" />
                                    <button>SEND</button>
                                </div>
                            </div>
                        </div>

                
                        <div className="footer-top-item">
                            <div>
                                <p className="title">Experience the Nykaa Mobile App</p>
                                <div className="app-btns">
                                    <img
                                        src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                                        alt="playstore"
                                    />
                                    <img
                                        src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                                        alt="appstore"
                                    />
                                </div>
                            </div>
                        </div>

                   
                        <div className="footer-top-item">
                            <div>
                                <p className="title">For any help, you may call us at</p>
                                <p className="phone">1800-267-4444</p>
                                <p className="time">(All days, 8 AM to 10 PM)</p>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="footer-container">

                    <div className="footer-col">
                        <h6>NYKAA</h6>
                        <p>Who are we ?</p>
                        <p>Careers</p>
                        <p>Autheticity</p>
                        <p>Press</p>
                        <p>Testimonials</p>
                        <p>Nykaa CSR</p>
                        <p>Sustainability</p>
                        <p>Responsible Disclosure</p>
                        <p> Investor Relations</p>
                        <p>Link to Smart ODR</p>
                    </div>


                    <div className="footer-col">
                        <h6>Help</h6>
                        <p>Contact Us</p>
                        <p>Frequently Asked Questions</p>
                        <p>Store Locator</p>
                        <p>Cancellation & Return</p>
                        <p>Shipping & Delivery</p>
                        <p>Sell on Nykaa</p>
                    </div>


                    <div className="footer-col">
                        <h6>Inspire Me</h6>
                        <p>Beauty Book</p>
                        <p>Games Board</p>
                        <p>Buying Guides</p>
                    </div>


                    <div className="footer-col">
                        <h6>Quick Links</h6>
                        <p>Offer Zone</p>
                        <p>New Launches</p>
                        <p>Nykaa Man</p>
                        <p>Nykaa Fashion</p>
                        <p>Nykaa Pro</p>
                        <p>Sitemap</p>
                    </div>


                    <div className="footer-col">
                        <h6>Top Categories</h6>
                        <p>Makeup</p>
                        <p>Skin</p>
                        <p>Hair</p>
                        <p>Bath & Body</p>
                        <p>Aplliances</p>
                        <p>Mom and Baby</p>
                        <p>Health & Wellness</p>
                        <p>Fragrance</p>
                        <p> Natural</p>
                        <p>Luxe</p>
                    </div>
                </div>

                <div className="footer-section">
                    <div className="footer-feature">
                        <div className="icon">
                            <img src={free}/>
                            <p className="title">FREE SHIPPING</p>
                        </div>
                            <p>On Orders Above ₹299</p>
                    </div>

                    <div className="footer-feature">
                        <div className="icon">
                          <img src={Rtn}/>
                            <p className="title">EASY RETURNS</p>
                        </div>
                            <p>15-Day Return Policy</p>
                    </div>

                    <div className="footer-feature">
                        <div className="icon">
                            <img src={Authenticity}/>
                            <p className="title">100% AUTHENTIC</p>
                        </div>
                            <p>Products Sourced Directly</p>
                    </div>

                    <div className="footer-feature">
                        <div className="icon">
                            <img src = {Brands}/>
                            <p className="title">1900+ BRANDS</p>
                        </div>
                            <p>1.2 Lakh+ Products</p>
                    </div>
                </div>


                <div className="footer-middle">
                    <p>
                        Terms & Conditions | Shipping Policy | Cancellation Policy | Privacy Policy
                    </p>
                    <p>© 2026 NYKAA E-RETAIL LIMITED All Rights Reserved.</p>
                </div>


                <div className="footer-popular">
                    <h6>Popular Links</h6>
                    <p>
                        Lipstick, Highlighter, Hair Serum, Concealer, Face Mask, Biotique,
                        Lip Gloss, Perfume For Women, Facial Kit, BB Cream, Victoria Secret,
                        Love Beauty And Planet Shampoo, Eyeliner, Hair Mask, Face Wash For Oily Skin,
                        Ordinary, Toner, Eyeshadow Palette, Cleanser, Chemist At Play, Mascara,
                        Loreal Professional, Hair Extensions, Olay Cream, Fogg, Lip Tint,
                        Under Eye Cream, Wax Strips, Shower Gel, Sunscreen For Face,
                        Insight Cosmetics, Foundation, Hair Removal Machine, Makeup Pouch,
                        Olaplex, Body Mist, Wella Shampoo, Huda Beauty Foundation, Night Cream,
                        Cetaphil Face Wash, Neutrogena Sunscreen, Pears Soap, Ordinary, Toner, Eyeshadow Palette, Cleanser, Chemist At Play, Mascara,Facial Kit, BB Cream, Victoria Secret,
                        Loreal Professional, Hair Extensions, Olay Cream, Fogg, Lip Tint,
                        Under Eye Cream, Wax Strips, Shower Gel, Sunscreen For Face,
                        Insight Cosmetics, Foundation, Hair Removal Machine, Makeup Pouch,
                    </p>
                </div>


            </footer>
        </>

    )
}
export default Footer;