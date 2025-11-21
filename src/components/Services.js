import React from 'react';
import '../StylingSheets/Services.css';
import logo from '../assets/images/logo.jpg';
import Advertisement from '../assets/images/adverisement.png';
import businessCards1 from '../assets/images/businessCards1.jpg';
import typography from '../assets/images/typography.jpg';
import InfoGraphics from '../assets/images/InfoGraphics.jpg';
import productPackaging from '../assets/images/productPackaging.jpg';
import fashionbranding from '../assets/images/fashionbranding.jpg';
import magzine from '../assets/images/magzine.jpg';
import bookcover from '../assets/images/bookcover.jpg';
import webDesign from '../assets/images/webDesign.jpeg';
import { Link } from 'react-router-dom';
const serviceData = [
  {
    name: '2D & 3D Logos',
    urlname: '2D_&_3D_Logos',
    srcPic: logo,
    disc: "I specializes in creating captivating 2D and 3D logos that represent your brand's identity with simplicity and elegance.",
  },
  {
    name: 'Advertisement',
    urlname: 'Advertisement',
    srcPic: Advertisement,
    disc: "With my creative prowess and keen eye for design, i'll elevate your brand through outstanding advertising campaigns",
  },
  {
    name: 'Website Design',
    urlname: 'Website_Design',
    srcPic: webDesign,
    disc: 'I pride myselves on being experts in website design. My passion for creating visually stunning and user-friendly websites is unmatched.',
  },
  {
    disc: 'My meticulously crafted business cards leave a lasting impression, making your contact information a memorable extension of your brand',
    name: 'Business Cards',
    urlname: 'Business_Cards',
    srcPic: businessCards1,
  },
  {
    disc: "Experience the transformative power of custom typography, where words transcend their meaning and become an exquisite visual expression of your brand's personality",
    srcPic: typography,
    name: 'Custom Typography',
    urlname: 'Custom_Typography',
  },
  {
    disc: 'My carefully crafted infographics combine data-driven insights with artistic design, delivering visually compelling narratives that inform and inspire.',
    srcPic: InfoGraphics,
    name: 'InfoGraphics',
    urlname: 'InfoGraphics',
  },
  {
    disc: 'My exceptional product packaging solutions go beyond mere protection, creating an immersive brand experience that entices and delights consumers.',
    srcPic: productPackaging,
    name: 'Product Packaging',
    urlname: 'Product_Packaging',
  },
  {
    disc: "Discover the art of fashion branding, where every element, from logos to visual identity, evokes the essence of your brand's style and allure.",
    srcPic: fashionbranding,
    name: 'Fashion Branding',
    urlname: 'Fashion_Branding',
  },
  {
    disc: 'I go beyond traditional boundaries of art to create captivating magazine layouts that engage and inspire. ',
    srcPic: magzine,
    name: 'magzine designing',
    urlname: 'magzine_designing',
  },
  {
    disc: 'Step into a world of imagination and intrigue with book covers that entice readers, encapsulating the essence of a story in a single captivating image.',
    srcPic: bookcover,
    name: 'Book Covers',
    urlname: 'Book_Covers',
  },
];

const Services = () => {
  return (
    <div className="services" id="services">
      <div style={{ marginBottom: '6vw' }}></div>
      <div>
        <h1 className="title" style={{ marginBottom: '2vw' }}>
          My Services
        </h1>

        <div className="servicesContainer">
          {serviceData.map((data, id) => {
            return (
              <Link key={id} to={`/serviceDetail/${data.urlname}`}>
                <div className="card">
                  <div className="cardup">
                    <img
                      className="cardImg"
                      src={data.srcPic}
                      alt={data.srcPic}
                    />
                  </div>
                  <div className="carddown">
                    <h5 className="cardTitle"> {data.name}</h5>
                    <p className="dis">{data.disc}</p>
                    <button className="cardBtn">
                      {' '}
                      check Details
                    </button>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;
