import { useMediaQuery } from '@material-ui/core'
import React from 'react'
import Footer from '../../Shared/Footer'
import LandingFirstNav from '../../Shared/LandingFirstNav'
import NavBar from '../../Shared/NavBar'
import Grid from './Grid'
import Profile from './Profile'

const IndexProfile = () => {
    const matchMob = useMediaQuery('(max-width:800px)')

    return (
        <>
            <div style={matchMob ? { minHeight: "88vh" } : { minHeight: "88vh", position: "relative", top: -35 }}>
                <LandingFirstNav />
                <NavBar />
                <Profile />


            </div>
            <Footer />
        </>
    )
}

export default IndexProfile
