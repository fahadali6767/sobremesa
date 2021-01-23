import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';

const useStyles = makeStyles({
    row: {
        display: 'flex',
        flexWrap: 'wrap',
        width: '80%',
        marginLeft: '7%'
    },
    rowMob: {
        display: 'flex',
        flexWrap: 'wrap',
        width: '100%',
        padding: 10

    },
    column: {
        flex: '20%',
        maxWidth: '24%',
        padding: '0 4px'
    },

    columnImg: {
        marginTop: '8px',
        verticalAlign: 'middle',
        width: '100%'
    },
    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },
    column600px: {
        flex: '80%',
        maxWidth: '100%'
    },
    column800px: {
        flex: '40%',
        maxWidth: '100%'
    }

});


const ImageGrid = () => {
    const classes = useStyles()
    const matches600 = useMediaQuery('(max-width:600px)');
    const matches800 = useMediaQuery('(max-width:800px)');



    return (
        <div className={classes.center}>
            <div className={matches800 ? classes.rowMob : classes.row}>
                <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/wedding.jpg" style={{ width: "100%" }} />

                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/falls2.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/paris.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/mist.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/paris.jpg" style={{ width: "100%" }} />
                </div>
                <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/wedding.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/falls2.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/paris.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/mist.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/paris.jpg" style={{ width: "100%" }} />
                </div>
                <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/falls2.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/paris.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/mist.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/paris.jpg" style={{ width: "100%" }} />
                </div>
                <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/wedding.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/falls2.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/paris.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/mist.jpg" style={{ width: "100%" }} />
                    <img className={classes.columnImg} src="https://www.w3schools.com/w3images/paris.jpg" style={{ width: "100%" }} />
                </div>

            </div>

        </div>
    )
}

export default ImageGrid
