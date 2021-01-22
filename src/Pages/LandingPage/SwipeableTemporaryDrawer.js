import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import SwipeableDrawer from '@material-ui/core/SwipeableDrawer';
import Divider from '@material-ui/core/Divider';
import userImg from '../../Assets/ImageDefault.jpg'
import PersonIcon from '@material-ui/icons/Person';
const useStyles = makeStyles({
    list: {
        width: 250,
        backgroundColor: 'rgb(254, 0, 114)',
        height: '100vh',
        paddingTop: '20%',


    },
    fullList: {
        width: 'auto',
    },
    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
        flexDirection: 'column'
    },
    flexEvenly: {
        display: 'flex',
        justifyContent: 'space-evenly',
        alignItems: "center",
        width: '100%',
        height: '7vh'
    }
});

export default function SwipeableTemporaryDrawer({ toggleDrawer, state, setState }) {
    const classes = useStyles();
    // const [state, setState] = React.useState({
    //     top: false,
    //     left: false,
    //     bottom: false,
    //     right: false,
    // });

    // const toggleDrawer = (anchor, open) => (event) => {
    //     if (event && event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
    //         return;
    //     }

    //     setState({ ...state, [anchor]: open });

    // };

    const list = (anchor) => (
        <div
            className={classes.list}
            role="presentation"
            onClick={toggleDrawer(anchor, false)}
            onKeyDown={toggleDrawer(anchor, false)}
        >
            <div className={classes.center}>
                <img onClick={toggleDrawer('right', true)} style={{ borderRadius: '50%' }} src={userImg} alt="img" width="80px" />
                <br />
                <br />
                <span style={{ color: "white" }}>Dercy Conclaves</span>
                <span >lorem lorem lorem lorem </span>
                <br />
                <br />
                <div className={classes.flexEvenly}>
                    <PersonIcon style={{ color: 'white' }} /> <span style={{ color: "white" }}>Informacaes Perssoais</span>
                </div>
                <Divider style={{ width: '100%' }} />
                <div className={classes.flexEvenly}>
                    <PersonIcon style={{ color: 'white' }} /> <span style={{ color: "white" }}>Informacaes Perssoais</span>

                </div>
                <Divider style={{ width: '100%' }} />
                <div className={classes.flexEvenly}>
                    <PersonIcon style={{ color: 'white' }} /> <span style={{ color: "white" }}>Informacaes Perssoais</span>

                </div>
                <Divider style={{ width: '100%' }} />
                <div className={classes.flexEvenly}>
                    <PersonIcon style={{ color: 'white' }} /> <span style={{ color: "white" }}>Informacaes Perssoais</span>

                </div>
                <Divider style={{ width: '100%' }} />
                <div className={classes.flexEvenly}>
                    <PersonIcon style={{ color: 'white' }} /> <span style={{ color: "white" }}>Informacaes Perssoais</span>

                </div>
                <Divider style={{ width: '100%' }} />
            </div>


        </div>
    );

    return (
        <div style={{ backgroundColor: 'rgb(254, 0, 114)' }}>
            {['left', 'right', 'top', 'bottom'].map((anchor) => (
                <React.Fragment key={anchor}>
                    <SwipeableDrawer
                        anchor={'right'}
                        open={state[anchor]}
                        onClose={toggleDrawer(anchor, false)}
                        onOpen={toggleDrawer(anchor, true)}

                    >
                        {list(anchor)}
                    </SwipeableDrawer>
                </React.Fragment>
            ))}
        </div>
    );
}