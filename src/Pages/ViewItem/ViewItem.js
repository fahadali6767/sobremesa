import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';

const useStyles = makeStyles({
    row: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 8,
        width: '80%',
        minHeight: '60vh',
        background: "red"

    },
    rowMob: {
        display: 'grid',
        width: '100%',
        gridTemplateColumns: '1fr',

    },


    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },

})
const ViewItem = () => {
    const classes = useStyles()
    const matchMob = useMediaQuery('(max-width:800px)')
    return (
        <div className={classes.center}>
            <div className={matchMob ? classes.rowMob : classes.row}>
                ViewItem
        </div>
        </div>
    )
}

export default ViewItem
