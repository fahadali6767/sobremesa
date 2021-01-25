import React from 'react'
import Footer from '../../Shared/Footer'
import LandingFirstNav from '../../Shared/LandingFirstNav'
import NavBar from '../../Shared/NavBar'
import Grid from './Grid'
import Profile from './Profile'

const IndexProfile = () => {
    return (
        <>
            <div style={{ minHeight: "88vh" }}>
                <LandingFirstNav />
                <NavBar />
                <Profile />
                <Footer />

            </div>
            <Footer />
        </>
    )
}

export default IndexProfile
