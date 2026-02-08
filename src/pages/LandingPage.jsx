import Aos from 'aos';
import 'aos/dist/aos.css';
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaHdd } from "react-icons/fa";
import { HiLightBulb } from "react-icons/hi";
import { LuBrain, LuChartNoAxesCombined, LuCode, LuHeadphones, LuLaptop, LuSmartphone } from 'react-icons/lu';
import { TfiUser } from 'react-icons/tfi';
import hero from '../assets/hero-bg.jpg';
import item1 from '../assets/slide-item-1.jpg';
import item2 from '../assets/slide-item-2.jpg';
import item3 from '../assets/slide-item-3.jpg';
import item4 from '../assets/slide-item-4.jpg';
import item5 from '../assets/slide-item-5.jpg';
import item6 from '../assets/slide-item-6.jpg';
import item7 from '../assets/slide-item-7.jpg';
import item8 from '../assets/slide-item-8.jpg';
import item9 from '../assets/slide-item-9.jpg';
import item10 from '../assets/slide-item-10.jpg';
import service from '../assets/services.jpg'
import blog1 from '../assets/blog-1.jpg';
import blog2 from '../assets/blog-2.jpg';
import blog3 from '../assets/blog-3.jpg';
import blog4 from '../assets/blog-4.jpg';
import partner1 from "../assets/partner-1.jpg";
import partner2 from "../assets/partner-2.jpg";
import partner3 from "../assets/partner-3.jpg";
import partner4 from "../assets/partner-4.jpg";
import cta from '../assets/cta.jpg'



const LandingPage = () => {

   useEffect(() => {
    Aos.init({
      duration: 1000,
      // once: true,     //  animation should happen only once
    });
  }, []);

  const carouselImages = [
   item1, 
   item2, 
   item3, 
   item4, 
   item5, 
   item6, 
   item7, 
   item8, 
   item9, 
   item10,
  ]

  return (
   <>
      {/* HERO SECTION */}
      <div className='hero bg-cover bg-no-repeat bg-center' style={{backgroundImage: `url(${hero})`}} data-aos="zoom-in-down">
         <div className='max-md:py-5 md:h-[600px] flex items-center '>
            <div className=' p-2 md:p-5 mx-3 md:w-2/4 md:mx-auto my-0 text-center flex flex-col items-center justify-center'>
               <h1 className='text-white text-6xl font-bold'>
                  {/* Promote Your <span className='badge'>Brand</span> where it matters most */}
                  {/* Empowering Businesses & Individuals Through Technology */}
                  Building Skills. Creating Software. Powering Digital Growth.
               </h1>
               <p className='text-xl my-4 text-white'>
                  We provide end-to-end ICT solutions - training, development, and digital innovation to help you build skills, launch products, and scale with confidence.
               </p>
               <div className='flex flex-row space-x-2 my-4'>
                  <Link to='/' className='bg-white rounded-md p-3 px-6'>Get Started Today</Link>
                  {/* <Link to='/' className='bg-transparent border-e-white border-2 p-3 rounded-md text-white px-6'>Learn more</Link> */}
               </div>
            </div>
         </div>
      </div>

      {/* RESULTS SECTION */}
      {/* <div className=' md:mx-[7%]' data-aos="zoom-in">
         <h3 className=' max-md:mx-3 section-head font-bold text-4xl text-gray-700 my-5 '>RESULTS</h3>
         <div className='px-3 flex flex-col md:flex-row justify-center md:items-center md:justify-between md:space-x-5 md:h-52 bg-gray-100 '>
            <div className='flex flex-row items-center md:w-1/4 max-md:my-5'>
               <h1 className='font-bold text-5xl'>
                  <span className='text-blue-600'>$2M</span>
                  <span className='text-orange-600'>+</span>
               </h1>
               <p className='text-2xl text-gray-900 mx-1'>Ad Revenue Generated</p>
            </div>
            <div className='flex flex-row items-center md:w-1/4 max-md:my-5 '>
               <h1 className='font-bold text-5xl'>
                  <span className='text-blue-600'>300</span>
                  <span className='text-orange-600'>+</span>
               </h1>
               <p className='text-2xl text-gray-900 mx-1'>Successful Campaigns</p>
            </div>
            <div className='flex flex-row items-center md:w-1/4 max-md:my-5 '>
               <h1 className='font-bold text-5xl'>
                  <span className='text-blue-600'>500</span>
                  <span className='text-orange-600'>%</span>
               </h1>
               <p className='text-2xl text-gray-900 mx-1'>Increase in Organic Traffic</p>
            </div>
         </div>
      </div> */}

      {/* PROMOTED ADS SLIDES */}
      <div className='mx-3 md:mx-[7%] my-9' data-aos="zoom-in-left">      
         <h3 className=' section-head font-bold text-4xl text-gray-700 my-5 '>Promotion</h3>
      </div>
      <div className='carou flex space-x-2 w-full overflow-x-auto scroll-hidden whitespace-nowrap p-4 '>
         {carouselImages.map((images, index) => (
            <img src={images} key={index} alt=""  className='w-40 h-48 object-cover rounded' />
         ))}
      </div>

      {/* OUR SERVICE SECTION */}
      <div className='bg-gray-100 py-16 mt-10  'id='services'>
         <div className='mx-3 md:mx-[7%]'>      
            <h3 className=' section-head font-bold text-4xl text-gray-700 mb-10 ' data-aos="zoom-in-left">
               Our Services
            </h3>
            <div className='flex flex-col md:flex-row items-center justify-between space-y-6 '>
               <div className='md:w-[45%] md:hidden'>
                  <p className='mb-5'>
                     JoersTech Communications and Innovation is a professional training platform that equips individuals and 
                     organizations with practical computer and ICT skills. Our programs are designed 
                     to be hands-on, industry-relevant, and accessible—helping learners build 
                     confidence, improve productivity, and stay competitive in today’s digital world.
                  </p>
                  <img src={service} alt="services" data-aos="zoom-in"/>
               </div>
               <div className='flex flex-col space-y-3 md:w-[45%]'>
                  <div className='flex flex-row items-start space-x-5' data-aos="fade-up">
                     <span className='bg-[#FEC401] h-auto p-3 rounded-xl'>
                        <LuLaptop color='white'/>
                     </span>
                     <div>
                        <h3 className='md:font-semibold font-bold'>Computer Training</h3>
                        <p>
                           Industry-focused computer training programs covering basic to advanced 
                           ICT skills, designed for students, professionals, and organizations.
                        </p>
                     </div>
                  </div>
                  <div className='flex flex-row items-start space-x-5' data-aos="fade-up" >
                     <span className='bg-[#FEC401] h-auto p-3 rounded-xl'>
                        <LuCode color='white'/>
                     </span>
                     <div>
                        <h3 className='md:font-semibold font-bold'>Web Design & Development</h3>
                        <p>
                          We design and develop responsive, secure, and scalable websites tailored 
                          to your business goals—corporate sites, landing pages, portals, and web applications.
                        </p>
                     </div>
                  </div>
                  <div className='flex flex-row items-start space-x-5' data-aos="fade-up">
                     <span className='bg-[#FEC401] h-auto p-3 rounded-xl'>
                        <LuSmartphone color='white'/>
                     </span>
                     <div>
                        <h3 className='md:font-semibold font-bold'>Computer Programming & App Development</h3>
                        <p>
                           Hands-on training and development in modern programming languages
                            and frameworks, including mobile and desktop application development.
                        </p>
                     </div>
                  </div>
                  <div className='flex flex-row items-start space-x-5' data-aos="fade-up">
                     <span className='bg-[#FEC401] h-auto p-3 rounded-xl'>
                        <LuBrain  color='white'/>
                     </span>
                     <div>
                        <h3 className='md:font-semibold font-bold'>Data Science & Artificial Intelligence</h3>
                        <p>
                           Training and solutions in data analysis, machine learning, and AI, 
                           helping organizations extract insights and make data-driven decisions.
                        </p>
                     </div>
                  </div>
                  <div className='flex flex-row items-start space-x-5' data-aos="fade-up">
                     <span className='bg-[#FEC401] h-auto p-3 rounded-xl'>
                        <LuHeadphones  color='white'/>
                     </span>
                     <div>
                        <h3 className='md:font-semibold font-bold'>ICT Consultancy & Support</h3>
                        <p>
                           General ICT services, technical support, system maintenance, and 
                           consultancy tailored to your business or institutional needs.
                        </p>
                     </div>
                  </div>
               </div>
               <div className='md:w-[45%] max-md:hidden'>
                  <p className='mb-5'>
                     JoersTech Communications and Innovation is a professional training platform that equips individuals and 
                     organizations with practical computer and ICT skills. Our programs are designed 
                     to be hands-on, industry-relevant, and accessible—helping learners build 
                     confidence, improve productivity, and stay competitive in today’s digital world
                  </p>
                  <img src={service} alt="services" data-aos="zoom-in"/>
               </div>
            </div>
         </div>
      </div>

      <div className='py-12  '>
         <div className=' mx-3 md:mx-[7%]'>
            <h3 className=' section-head font-bold text-4xl text-gray-700 my-5 '>WHO WE ARE</h3>
            <p className='mb-10'>
               JoersTech Communications and Innovation  is a next-generation technology and ICT hub built to empower individuals, businesses, and institutions in an ever-evolving digital world. Driven by innovation, practical expertise, and modern technology, we deliver reliable training and digital solutions that are efficient, scalable, and future-ready. At JoersTech Communications and Innovation, we specialize in transforming ideas into functional systems and skills through hands-on learning, software development, and cutting-edge ICT solutions.
               <br />We are more than just a technology service provider—we are a smart hub designed to build capacity and drive digital growth. From computer training and programming to web and app development, networking, CBT platforms, data science, and AI solutions, our services are designed to meet real-world needs with precision and professionalism. Our approach combines technical excellence with practical execution, ensuring results that go beyond theory.
               <br />Our mission is simple: to equip people and organizations with the skills, systems, and technology needed to succeed in a digital-first world.
   
               <br /><br />Forget outdated methods and guesswork. We design, develop, and deploy technology solutions that are purposeful, efficient, and built for growth. Whether you’re learning new tech skills, launching a digital product, or upgrading your ICT infrastructure, we provide the tools, expertise, and support to help you move forward with confidence
               <br />We’re not just a service provider—we’re your technology partner, your innovation hub, and your pathway to digital excellence.
               <br />Technology evolves fast.<br />
               <br />We help you stay ahead.<br />
               
               <b>Welcome to Joers-Tech Communications & Innovation — where skills meet innovation, and ideas become reality.</b>
            </p>
            <img src={cta} alt="about" className='h-[500px] w-full object-cover object-top' data-aos='zoom-in' />
         </div>
      </div>

      {/* PREOVEN RESULTS */}
      

      {/* TESTIMONIALS */}
      
      <div className='bg-gray-100 py-14'>
         <div className='mx-3 md:mx-[7%]'>
            <h3 className=' section-head font-bold text-4xl text-gray-700 mb-10 ' data-aos="zoom-in-left">
               TESTIMONIES
            </h3>
         </div>
         <div className='mx-3 md:mx-[7%] flex flex-col md:flex-row max-md:space-y-10 md:space-x-10 pt-5 pb-32'>
            <div className='md:w-1/2 flex flex-col items-center' data-aos="zoom-in-right">
               <img src={partner1}  alt="partner1" className='w-[80%] h-[300px]  object-contain  relative z-10'/>
               <div className='p-badge flex flex-col relative z-[1] '>
                  <div className='bg-white px-5 py-8 '>
                     <p className='mb-6 font-semibold'>
                        "JoersTech Communications and Innovation provided practical, hands-on training that truly improved my 
                        technical skills. The instructors explained complex concepts clearly, and I 
                        was able to apply what I learned immediately.."
                     </p>
                     <h3>— Adewale T.</h3>
                  </div>
               </div>
            </div>
            <div className='md:w-1/2 flex flex-col items-center' data-aos="zoom-in-left">
               <img src={partner2} alt="partner2" className='w-[80%] h-[300px] object-contain relative z-10'/>
               <div className='p-badge flex flex-col relative z-[1] '>
                  <div className='bg-white px-5 py-8 rounded-tr-lg-xl '>
                     <p className='mb-6 font-semibold'>
                     "Working with JoersTech Communications and Innovation was a great experience. They delivered a professional 
                     website that matched our brand and business needs perfectly. The process was smooth, 
                     and communication was excellent."
                  </p>
                  <h3>— Ms. Kemi A.</h3>
                  </div>
               </div>
            </div>
            
         </div>
         <div className='mx-3 md:mx-[7%] flex flex-col md:flex-row max-md:space-y-10 md:space-x-10 pt-5 pb-32'>
            <div className='md:w-1/2 flex flex-col items-center' data-aos="zoom-in-left">
               <img src={partner3} alt="partner2" className='w-[80%] h-[300px] object-contain  relative z-10'/>
               <div className='p-badge flex flex-col relative z-[1] '>
                  <div className='bg-white px-5 py-8 '>
                     <p className='mb-6 font-semibold'>
                     "JoersTech Communications and Innovation helped us deploy a reliable CBT system for our examinations. 
                     The platform was easy to use, secure, and efficient. Their support team was 
                     responsive throughout the process."
                  </p>
                  <h3>— ICT Coordinator</h3>
                  </div>
               </div>
            </div>
            <div className='md:w-1/2 flex flex-col items-center' data-aos="zoom-in-left">
               <img src={partner4} alt="partner2" className='w-[80%] h-[300px] object-contain  relative z-10'/>
               <div className='p-badge flex flex-col relative z-[1] '>
                  <div className='bg-white px-5 py-8 '>
                     <p className='mb-6 font-semibold'>
                     "Their ICT support and networking services helped stabilize our systems and 
                     improve productivity. JoersTech Communications and Innovation demonstrated strong technical expertise 
                     and professionalism."
                  </p>
                  <h3>— Operations Manager</h3>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* CALL TO ACTION SECTION */}
      <div className='bg-[#E2F2FF] py-14'>
         <div className='mx-3 md:mx-[7%] flex flex-col md:flex-row md:space-x-5 max-md:space-y-5 justify-between items-center'>
            <div>
               <h1 className='font-bold text-3xl mb-[5px]'>Ready to grow with technology?</h1>
               <p className='mb-2'>Partner with JoersTech to learn, build, and innovate with confidence.</p>
               <Link to='/' className='bg-[#F39B0B] text-white p-2 px-7 rounded-md inline-block'>Contact Us</Link>
            </div>
            <img src={cta} alt="cta" className='md:w-1/2' data-aos="zoom-in"/>
         </div>
      </div>

      {/* TESTIMONIAL SECTION */}
      <div>
         <div className='mx-3 md:mx-[7%] py-16'>
            <div>
               <h3 className=' section-head font-bold text-4xl text-gray-700 mb-3' data-aos="zoom-in-left">
                  Testimonial
               </h3>
               <p className='text-center'>
                  Don’t just take our word for it — hear from people who have experienced our services firsthand.
               </p>
            </div>
         </div>
      </div>
   </>
  )
}

export default LandingPage