import React from 'react'
import NavBar from '../../Shared/NavBar'
import LandingFirstNav from '../../Shared/LandingFirstNav'
import ImageGrid from '../LandingPage/ImageGrid'
import Footer from '../../Shared/Footer';



const IndexLanding = () => {



    return (
        <>
            <div style={{ minHeight: "88vh" }}>
                <LandingFirstNav />
                <NavBar />
                <ImageGrid />

            </div>
            <Footer />
        </>
    )
}

export default IndexLanding
