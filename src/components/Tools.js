import React from 'react';

import '../StylingSheets/Tools.css';
import illustrator from '../assets/images/skills/illustrator.png';
import PhotoShop from '../assets/images/skills/photoshop.png';
import Lightroom from '../assets/images/skills/lightroom.png';
import Indesign from '../assets/images/skills/indesign.png';
import CoralDraw from '../assets/images/skills/corel.jpeg';
import PicsArt from '../assets/images/skills/picsart.png';
import dreamWaver from '../assets/images/skills/dreamweaver.png';
import Photopea from '../assets/images/skills/photopea.png';
import Canva from '../assets/images/skills/canva.png';
import css from '../assets/images/skills/css.png';
import html from '../assets/images/skills/html.png';
import aftereffects from '../assets/images/skills/aftereffects.jpeg';
import Javascript from '../assets/images/skills/js.png';
import Figma from '../assets/images/skills/figma.png';
const Tools = () => {
  const skillsData = [
    {
      name: 'Adobe Illustrator',
      pic: illustrator,
      perc: 'Expert',
    },
    {
      name: 'Adobe PhotoShop',
      pic: PhotoShop,
      perc: 'Expert',
    },
    {
      name: 'Adobe Lightroom',
      pic: Lightroom,
      perc: 'Expert',
    },
    {
      name: 'Adobe Indesign',
      pic: Indesign,
      perc: 'Intermediate',
    },
    {
      name: 'Figma',
      pic: Figma,
      perc: 'Expert',
    },
    {
      name: 'Coral Draw',
      pic: CoralDraw,
      perc: 'Expert',
    },
    {
      name: 'PicsArt',
      pic: PicsArt,
      perc: 'Expert',
    },
    {
      name: 'Adobe Dreamweaver',
      pic: dreamWaver,
      perc: 'intermediate',
    },
    {
      name: 'Photopea',
      pic: Photopea,
      perc: 'Expert',
    },
    {
      name: 'Canva',
      pic: Canva,
      perc: 'Expert',
    },
    {
      name: 'CSS',
      pic: css,
      perc: 'Expert',
    },
    {
      name: 'HTML',
      pic: html,
      perc: 'Expert',
    },
    {
      name: 'Adobe After Effects',
      pic: aftereffects,
      perc: 'Intermediate',
    },
    {
      name: 'JavaScript',
      pic: Javascript,
      perc: 'Intermediate',
    },
  ];

  return (
    <div id="tools">
      <div className="space"></div>
      <div className="tools">
        <h1 className="titleName">Software Tools</h1>
        <div className="toolContainerTop">
          <div className="Left">
            <p className="tools_discription">
            I am committed to delivering exceptional graphic design services to my valued clients. As part of my dedication to delivering high-quality results, I harness the power of industry-leading software tools, specifically the Adobe suite of products. I am proud to inform you that I utilize a comprehensive range of Adobe software, tailored to meet the specific requirements of your projects. With these cutting-edge tools at my disposal, I can create stunning visual designs, captivating illustrations, and impactful branding materials. My proficiency in Adobe software allows me to leverage the unique capabilities of each application to optimize your designs. From the versatility and precision of Adobe Photoshop to the scalability and precision of Adobe Illustrator, I employ the most suitable software for every design element. Furthermore, I harness the power of Adobe InDesign for creating professional layouts, whether it's for brochures, magazines, or print materials. Adobe XD enables me to design interactive prototypes and user interfaces, ensuring a seamless user experience for your digital products. By utilizing the complete Adobe suite, I can unlock limitless creativity, productivity, and innovation, enabling me to transform your ideas into visually compelling designs that resonate with your target audience. Rest assured, I am highly skilled and experienced in working with Adobe software, continuously staying up to date with the latest features and techniques to deliver exceptional results. I strive for excellence in every project, ensuring that your vision is brought to life with meticulous attention to detail. If you have any specific requirements or preferences regarding the use of Adobe software, please don't hesitate to let me know. I am committed to tailoring my approach to meet your unique needs and exceed your expectations. Thank you for considering me for your graphic design needs. I look forward to the opportunity to collaborate with you and create visually stunning designs that make a lasting impression.







            </p>
          </div>
          <div className="Right">
            <div id="box" className={`container`}>
              {skillsData.map((data, index) => (
                <div className="skillCOntainer" key={index}>
                  <img
                    className="img"
                    src={data.pic}
                    alt={data.name}
                  />
                  <h4 className="skillName">{data.name}</h4>
                  <p className="Experties">{data.perc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tools;
