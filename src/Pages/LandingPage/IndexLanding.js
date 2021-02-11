import React from 'react'
import NavBar from '../../Shared/NavBar'
import LandingFirstNav from '../../Shared/LandingFirstNav'
import ImageGrid from '../LandingPage/ImageGrid'
import Footer from '../../Shared/Footer';
import { useMediaQuery } from '@material-ui/core';



const IndexLanding = () => {

    const matchMob = useMediaQuery('(max-width:800px)')

    return (
        <>
            <div style={matchMob ? { minHeight: "88vh" } : { minHeight: "88vh", position: "relative", top: -35 }}>
                <LandingFirstNav />
                <NavBar />
                <ImageGrid />

            </div>
            <Footer />
        </>
    )
}

export default IndexLanding
