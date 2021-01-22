import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
const useStyles = makeStyles({
    root: {
        padding: 15,
        marginLeft: '3%'

    },
    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    }

});
const LandingFirstNav = () => {
    const classes = useStyles()

    return (
        <div className={classes.root}>
            <div style={{ width: '70%' }} className={classes.center}>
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
