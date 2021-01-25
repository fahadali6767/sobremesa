import React from 'react'
import Footer from '../../Shared/Footer'
import LandingFirstNav from '../../Shared/LandingFirstNav'
import NavBar from '../../Shared/NavBar'
import AddItem from './AddItem'

const Index = () => {
    return (
        <>
            <div style={{ minHeight: "88vh" }}>
                <LandingFirstNav />
                <NavBar />
                <AddItem />
            </div>
            <Footer />
        </>
    )
}

export default Index
