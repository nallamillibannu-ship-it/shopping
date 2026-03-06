
import React, {useState} from "react";
import Header from "../components/Header";
import Banner from "../components/Banner";
import Collection from "../components/collection";
import WomenCollection from "../components/WomenCollection";
import Footer from "../components/Footer";

import{Gents} from '../data'
import { Ladies } from "../data";


const Mainpage = () => {

  const [gentsfashion, setGentsfashion] = useState(Gents);
 const [ladiesfashion, setLadiesfashion] = useState(Ladies);
  console.log(gentsfashion);
  console.log(ladiesfashion);

  return (
    <div>
      <Header />
      <Banner />
      <Collection gentsfashion={gentsfashion} />
      <WomenCollection ladiesFashion={ladiesfashion} />
      <Footer />
    </div>
  )
}

export default Mainpage;