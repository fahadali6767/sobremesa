import React from 'react'
import NavBar from '../../Shared/NavBar'
import LandingFirstNav from '../../Shared/LandingFirstNav'
import ImageGrid from '../LandingPage/ImageGrid'
import Footer from '../../Shared/Footer';
import Auto from '../../Shared/Auto'


const IndexLanding = () => {



    return (
        <>
            <div style={{ minHeight: "88vh" }}>
                <LandingFirstNav />
                <NavBar />
                <ImageGrid />
                <Auto />
            </div>
            <Footer />
        </>
    )
}

export default IndexLanding
