import React from "react";
import Hero from "../componants/Hero";
import LetestCollection from "../componants/LatestCollection";
import BestSeller from "../componants/BestSeller";
import OurPolicy from "../componants/OurPolicy";
import NewsLetterBox from "../componants/NewsLetterBox";


const Home = () => {
    return ( 
        <div>
            <Hero/>
            <LetestCollection/>
            <BestSeller/>
            <OurPolicy/>
            <NewsLetterBox/>
        </div>
     );
}
 
export default Home;