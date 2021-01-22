import React from 'react'
import logo from '../Assets/sobremesaLogo.png';
import { makeStyles } from '@material-ui/core/styles';
import SearchIcon from '@material-ui/icons/Search';
import MenuIcon from '@material-ui/icons/Menu';
import FormatListBulletedIcon from '@material-ui/icons/FormatListBulleted';
import ShoppingBasketRoundedIcon from '@material-ui/icons/ShoppingBasketRounded';
import userImg from '../Assets/ImageDefault.jpg'
const useStyles = makeStyles({

    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },
    marginLeft4: {
        marginLeft: 4,
    },
    subContainer: {
        width: "70%",
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        left: '6%'
    },
    inputDiv: {
        marginLeft: 8,
        backgroundColor: 'rgb(243,243,243)',
        display: 'flex',
        padding: 2,
        borderRadius: 5,
        width: '50%'
    },
    input: {
        border: 'none',
        padding: 5,
        outline: 'none',
        backgroundColor: 'rgb(243,243,243)',
        width: '100%',
        fontSize: 16
    },
    imgRelative: {
        position: 'relative',
        top: -28
    },
    iconDiv: {
        display: 'flex',
        justifyContent: "space-evenly",
        alignItems: 'center',
        width: '40%'

    }

});
const NavBar = ({ toggleDrawer }) => {
    const classes = useStyles()
    return (
        <div className={classes.center}>
            <div className={classes.subContainer}>
                <img className={classes.imgRelative} src={logo} alt="Logo" width="60px" />
                <div className={classes.inputDiv}>
                    <input placeholder="Soblemesa Chocolate" className={classes.input} type="text" />
                    <SearchIcon color="secondary" fontSize="large" />
                </div>
                <div className={classes.iconDiv}>
                    <MenuIcon style={{ color: "gray" }} fontSize="large" />
                    <FormatListBulletedIcon style={{ color: "gray" }} fontSize="large" />
                    <ShoppingBasketRoundedIcon style={{ color: "gray" }} fontSize="large" />
                    <img onClick={toggleDrawer('right', true)} style={{ borderRadius: '50%' }} src={userImg} alt="img" width="60px" />
                </div>
            </div >
        </div>
    )
}

export default NavBar
