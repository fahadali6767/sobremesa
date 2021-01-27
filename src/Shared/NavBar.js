import React from 'react'
import logo from '../Assets/sobremesaLogo.png';
import { makeStyles } from '@material-ui/core/styles';
import SearchIcon from '@material-ui/icons/Search';
import MenuIcon from '@material-ui/icons/Menu';
import FormatListBulletedIcon from '@material-ui/icons/FormatListBulleted';
import ShoppingBasketRoundedIcon from '@material-ui/icons/ShoppingBasketRounded';
import userImg from '../Assets/ImageDefault.jpg'
import useMediaQuery from '@material-ui/core/useMediaQuery';
import SwipeableTemporaryDrawer from './SwipeableTemporaryDrawer'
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
        left: '7%'
    },
    subContainerMob: {
        width: "100%",
        display: 'grid',
        gridTemplateColumns: '1fr ',
        padding: 10,
        marginTop: 10

    },
    inputDiv: {
        marginLeft: 8,
        backgroundColor: 'rgb(243,243,243)',
        display: 'flex',
        paddingTop: 8,
        paddingBottom: 8,
        borderRadius: 5,
        width: '50%',

    },
    input: {
        border: 'none',
        padding: 8,
        outline: 'none',
        backgroundColor: 'rgb(243,243,243)',
        width: '100%',
        fontSize: 16,

    },
    imgRelative: {
        position: 'relative',
        top: -28
    },
    imgAbsoluteMob: {
        position: 'absolute',
        top: 5,
        left: 'calc(20% - 10px)'
    },
    imgAbsoluteMob682: {
        position: 'absolute',
        top: 5,
        left: '50%'
    },
    iconDiv: {
        display: 'flex',
        justifyContent: "space-evenly",
        alignItems: 'center',
        width: '40%'

    }

});
const NavBar = () => {
    const classes = useStyles()
    const matchMob = useMediaQuery('(max-width:800px)')
    const matchMob450 = useMediaQuery('(max-width:682px)')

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
        <div className={classes.center}>
            <div className={matchMob ? classes.subContainerMob : classes.subContainer}>
                <img className={matchMob450 ? classes.imgAbsoluteMob682 : matchMob ? classes.imgAbsoluteMob : classes.imgRelative} src={logo} alt="Logo" width={matchMob450 ? '30px' : "60px"} />
                <div style={matchMob ? {
                    width: '100%',
                    gridRowStart: 2,
                    gridRowEnd: 3,
                    marginTop: 9
                } : null} className={classes.inputDiv}>
                    <input placeholder="Soblemesa Chocolate" className={classes.input} type="text" />
                    <SearchIcon color="secondary" fontSize="large" />
                </div>
                <div style={matchMob ? { width: '100%' } : null} className={classes.iconDiv}>
                    <MenuIcon style={{ color: "gray" }} fontSize="large" />
                    <FormatListBulletedIcon style={{ color: "gray" }} fontSize="large" />
                    <ShoppingBasketRoundedIcon style={{ color: "gray" }} fontSize="large" />
                    <img onClick={toggleDrawer('right', true)} style={{ borderRadius: '50%' }} src={userImg} alt="img" width="60px" />
                </div>
            </div >
            <SwipeableTemporaryDrawer toggleDrawer={toggleDrawer} state={state} setState={setState} />
        </div>
    )
}

export default NavBar
