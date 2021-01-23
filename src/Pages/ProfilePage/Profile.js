import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import userImg from '../../Assets/ImageDefault.jpg'
import Grid from './Grid';
const useStyles = makeStyles({
    row: {
        display: 'flex',
        flexWrap: 'wrap',
        width: '80%',
        marginLeft: '7%',
        minHeight: '60vh',
        justifyContent: "start",
        alignItems: 'center',
        paddingTop: 25,
        flexDirection: 'column'
    },
    rowMob: {
        display: 'flex',
        flexWrap: 'wrap',
        width: '100%',
        minHeight: '60vh',
        justifyContent: "start",
        alignItems: 'center',
        paddingTop: 25,
        flexDirection: 'column'
    },

    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },
    gridDiv: {
        width: '50%',
        marginTop: 8
    },
    gridDivMob: {
        width: '100%', marginTop: 8
    }
})
const Profile = () => {
    const classes = useStyles()
    const matchMob = useMediaQuery('(max-width:800px)')
    return (
        <div className={classes.center}>
            <div className={matchMob ? classes.rowMob : classes.row}>
                <img style={{ borderRadius: '50%' }} src={userImg} alt="img" width="80px" />
                <br />
                <span >Dercy Conclaves</span>
                <span style={{ color: "gray" }}>lorem lorem lorem lorem </span>
                <div className={matchMob ? classes.gridDivMob : classes.gridDiv}>
                    <Grid />
                </div>
            </div>

        </div>
    )
}

export default Profile
