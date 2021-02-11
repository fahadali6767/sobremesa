import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
const useStyles = makeStyles(theme => ({
    root: {
        padding: 15,
        position: 'relative',
        top: 30,
    },
    root800: {
        paddingTop: 15,
        position: 'relative',
    },
    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },
    subContainer: {
        width: 'calc(70% + 1rem)',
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
    },
    subContainer682px: {
        width: '100%',
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
        zIndex: 100,
        position: 'relative',
        marginTop: '8%'

    }

}));
const LandingFirstNav = () => {
    const classes = useStyles()

    const match1200 = useMediaQuery('(max-width:1200px)')
    const matchMob682 = useMediaQuery('(max-width:682px)')
    const matchMob800 = useMediaQuery('(max-width:800px)')

    return (
        <div className={matchMob800 ? classes.root800 : classes.root}>
            <div className={matchMob682 ? classes.subContainer682px : match1200 ? classes.subContainer800px : classes.subContainer}>
                <span style={{ color: 'rgb(208,208,208)', fontSize: 18 }}>
                    Sua localizacao
                    <span style={{ marginLeft: 8, color: 'rgb(128,128,128)', fontSize: 18 }}>
                        R.Ernesta Pilosine</span>
                    <span style={{ color: 'rgb(185,86,133)', marginLeft: 8, fontSize: 18 }}>
                        mudar</span>
                </span>
            </div>
        </div >

    )
}

export default LandingFirstNav
