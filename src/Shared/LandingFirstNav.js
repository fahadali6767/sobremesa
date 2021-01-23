import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
const useStyles = makeStyles({
    root: {
        padding: 15,

    },
    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },
    subContainer: {
        width: '70%',
        left: '4%',
        zIndex: 100,
        position: 'relative',
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },
    subContainer800px: {
        width: '100%',
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
        zIndex: 100,
        position: 'relative'
    }

});
const LandingFirstNav = () => {
    const classes = useStyles()

    const match800 = useMediaQuery('(max-width:800px)')

    return (
        <div className={classes.root}>
            <div className={match800 ? classes.subContainer800px : classes.subContainer}>
                <span style={{ color: 'rgb(208,208,208)', fontSize: 18 }}>
                    Sua localizacao
                    <span style={{ marginLeft: 8, color: 'rgb(128,128,128)', fontSize: 18 }}>
                        R.Ernesta Pilosine</span>
                    <span style={{ color: 'rgb(185,86,133)', marginLeft: 8, fontSize: 18 }}>
                        mudar</span>
                </span>
            </div>
        </div>

    )
}

export default LandingFirstNav
