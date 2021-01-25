import React from 'react'
import Footer from '../../Shared/Footer'
import LandingFirstNav from '../../Shared/LandingFirstNav'
import NavBar from '../../Shared/NavBar'
import BuyItem from './BuyItem'


const IndexBuyItem = () => {
    return (
        <>
            <div style={{ minHeight: "88vh" }}>
                <LandingFirstNav />
                <NavBar />
                <BuyItem />

            </div>
            <Footer />
        </>
    )
}

export default IndexBuyItem
