import { makeStyles } from '@material-ui/core'
import React, { useState } from 'react'
import CancelIcon from '@material-ui/icons/Cancel';
const useStyles = makeStyles({
    container: {
        background: "rgb(253,1,114)",
        padding: '4px 25px',
        color: "white",
        display: 'inline-flex',
        borderRadius: "25px",
        width: "100px",
        justifyContent: "space-between",
        marginTop: 4,
        marginLeft: 2,
        fontWeight: "bold",
        alignItems: "center"


    },
    containerWidth: {
        width: "50%"
    },
    root: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    }
})
const SearchItem = ({ searchItem, setSearchArr }) => {
    const classes = useStyles()


    const handleRemoveItem = (e) => {
        const name = e.target.getAttribute("name")
        setSearchArr(searchItem.filter(item => item.name !== name));
        console.log("In Handle", e.target);
    };
    return (
        <div className={classes.root}>
            <div className={classes.containerWidth}>

                {searchItem?.length > 0 && searchItem.map((element, i) => <div key={i} className={classes.container}> {element.name}<CancelIcon style={{ padding: 10 }} onClick={handleRemoveItem} name={element.name} /></div>)}

            </div>

        </div>
    )
}

export default SearchItem
