import { makeStyles } from '@material-ui/core'
import React, { useState, useEffect } from 'react'
import ClearIcon from '@material-ui/icons/Clear';
import { connect } from 'react-redux'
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
const SearchItem = ({ inputRef, searchArr, setSearchArr, search, setSearch, filter }) => {
    const classes = useStyles()


    useEffect(() => {
        let searchNames = searchArr.map(element => element.name)
        filter(searchNames)
        if (searchArr.length == 0) {
            inputRef.current.value = ''
            inputRef.current.blur()
        }
    }, [searchArr])

    const handleRemoveItem = (e) => {
        const name = e.target.getAttribute("name")
        setSearchArr(searchArr.filter(item => item.name !== name));


        if (search.includes(name)) {
            let newStr = search.replace(name, '')
            setSearch(newStr)
        }
        console.log(searchArr, "searchArr::::::::::::::");


    };
    return (
        <div className={classes.root}>
            <div className={classes.containerWidth}>

                {searchArr?.length > 0 && searchArr.map((element, i) => <div key={i} className={classes.container}> {element.name}<ClearIcon style={{ padding: 10 }} onClick={handleRemoveItem} name={element.name} /></div>)}

            </div>

        </div>
    )
}
const mapDispatchToProps = dispatch => {
    return {
        filter: (data) => {
            dispatch({
                type: 'Filter',
                payload: data
            })
        }
    }
}

export default connect(null, mapDispatchToProps)(SearchItem)
