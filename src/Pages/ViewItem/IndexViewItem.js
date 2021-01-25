import React from 'react'
import Footer from '../../Shared/Footer'
import LandingFirstNav from '../../Shared/LandingFirstNav'
import NavBar from '../../Shared/NavBar'
import ViewItem from './ViewItem'

const IndexViewItem = () => {
    return (
        <>
            <div style={{ minHeight: "88vh" }}>
                <LandingFirstNav />
                <NavBar />
                <ViewItem />

            </div>
            <Footer />
        </>
    )
}

export default IndexViewItem
