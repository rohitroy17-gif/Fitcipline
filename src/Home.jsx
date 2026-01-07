import React from 'react';
import Banner from './Banner';
import FeaturesSection from './FeaturesSection';
import HowItWorks from './HowItWorks';
import ShowcaseSection from './ShowcaseSection';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <FeaturesSection></FeaturesSection>
            <HowItWorks></HowItWorks>
            <ShowcaseSection></ShowcaseSection>
        </div>
    );
};

export default Home;