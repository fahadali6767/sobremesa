import React from 'react'
import ErrorIcon from '@material-ui/icons/Error'
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles({
    root: {

        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column'
    },
    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
        flexDirection: 'column'
    }

});
const Error = () => {
    const classes = useStyles();
    return (
        <div className={classes.root}>
            <div className={classes.center} style={{ height: '60vh', width: '90vh', padding: 10, borderRadius: 30, boxShadow: ' 1px 1px  100000px 2px #888888' }}>
                <ErrorIcon color="error" fontSize="large" />
                <h1>Error No Page Found</h1>
            </div>
        </div>
    )
}

export default Error
