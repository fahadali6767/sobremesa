import React from 'react'
import NavBar from '../../Shared/NavBar'
import LandingFirstNav from './LandingFirstNav'
import ImageGrid from '../LandingPage/ImageGrid'
import SwipeableTemporaryDrawer from './SwipeableTemporaryDrawer'

const IndexLanding = () => {


    const [state, setState] = React.useState({
        right: false,
    });
    const toggleDrawer = (anchor, open) => (event) => {
        if (event && event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }

        setState({ ...state, [anchor]: open });

        console.log("props..........");

    }
    return (
        <>
            <LandingFirstNav />
            <NavBar toggleDrawer={toggleDrawer} state={state} setState={setState} />
            <ImageGrid />
            <SwipeableTemporaryDrawer toggleDrawer={toggleDrawer} state={state} setState={setState} />
        </>
    )
}

export default IndexLanding
