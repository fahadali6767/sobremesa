import { makeStyles } from '@material-ui/core';
import logo from '../Assets/sobremesaLogo.png';
import React from 'react'


const useStyles = makeStyles({
    footer: {
        padding: 15,
        background: "lightgray",
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',

    }
})

const Footer = () => {
    const classes = useStyles()
    return (
        <footer className={classes.footer}>

            <img src={logo} alt="Logo" width={"30px"} />

        </footer>
    )
}

export default Footer
