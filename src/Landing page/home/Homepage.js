import React from "react"; 
import Hero from './Hero';
import Awards from './Awards';
import Education from './Education';
import Navbar from '../Navbar';
import Openaccount from '../Createaccount';
import Pricing from './Pricing';
import Stats from './Stats';
import Footer from '../Footer';
function Homepage() {
    return ( <> 
    <Navbar/>
    <Hero/>
    <Awards/>
    <Stats/>
    <Pricing/>
    <Education/>
    <Openaccount/>
    <Footer/>
   </> );
}

export default Homepage;