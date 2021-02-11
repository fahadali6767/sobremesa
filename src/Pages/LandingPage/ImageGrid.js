import React, { useEffect, useState, useRef } from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import StarIcon from '@material-ui/icons/Star';
import SearchItem from './SearchItem';
import axiosUrl from '../../BaseUrl/axiosBaseUrl';
import { connect } from 'react-redux'
const useStyles = makeStyles({
    row: {
        display: 'flex',
        flexWrap: 'wrap',
        width: '65%',
        marginLeft: '7%',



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
        padding: '0 7px',
        flexGrow: 1

    },

    columnImg: {
        marginTop: '10px',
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
    },
    flex: {
        display: 'flex',
        position: "absolute",
        bottom: 55,
        left: 10
    },
    starIconDiv: {
        display: 'flex', alignItems: "center",
        position: "absolute", bottom: 0
    },
    starAndDollar: {
        padding: 10, width: '90%', display: "flex", justifyContent: 'space-between', position: "absolute", bottom: 5
    },
    rs: {
        position: 'absolute', right: 10, bottom: 2, color: "white", fontSize: 14, fontWeight: 'bold'
    },
    spanStar: {
        marginLeft: 4, fontSize: 14, color: "white", fontWeight: 'bold', marginBottom: -3
    }


});


const ImageGrid = ({ searchArr }) => {
    const classes = useStyles()
    const matches600 = useMediaQuery('(max-width:600px)');
    const matches800 = useMediaQuery('(max-width:1040px)');
    const [state, setState] = useState([])
    let dataRef = useRef([])
    useEffect(() => {
        axiosUrl.get('/offer/q').then(res => {
            setState(res.data)
            dataRef.current = res.data

        })

    }, [])


    useEffect(() => {


        if (searchArr.length == 0) {
            setState(dataRef.current)
        } else {

            let filterState = dataRef.current.filter(element => {
                let checker = element.tags.some(element => {
                    return searchArr.includes(element)
                })
                if (checker) return element
            })
            setState(filterState)
        }

    }, [searchArr])


    const flexFunction = () => {
        return state.map((res, index) => {
            if (index >= 12) return null
            return (

                <div style={{ position: 'relative', minHeight: "100px" }}>
                    <img className={classes.columnImg} src={res.cover.url} style={{ width: "100%", borderRadius: 10 }} />
                    {index % 2 == 0 && <div className={classes.flex}>
                        <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                        <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 16 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                        <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 32 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                        <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 48 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                        <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 64 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                        <div style={{ position: 'absolute', top: 3, height: '25px', width: '25px', marginLeft: 80, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                            {res.numberOfPeople}
                        </div>
                    </div>
                    }
                    <div className={classes.starAndDollar} >
                        <div className={classes.starIconDiv}>
                            <StarIcon style={{ color: 'rgb(254,178,0)' }} fontSize="small" />
                            <span className={classes.spanStar}>
                                4.8
                           </span>
                        </div>
                        <span className={classes.rs} >R${res.price}</span>
                    </div>
                </div>




            )
        })
    }
    const flexFunction2 = () => {
        return state.map((res, index) => {
            if (index >= 24) return null
            if (index >= 13) {
                return (

                    <div style={{ position: 'relative', minHeight: "100px" }}>
                        <img className={classes.columnImg} src={res.cover.url} style={{ width: "100%", borderRadius: 10 }} />
                        {index % 2 == 0 && <div className={classes.flex}>
                            <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 16 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 32 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 48 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 64 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <div style={{ position: 'absolute', top: 3, height: '25px', width: '25px', marginLeft: 80, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                                {res.numberOfPeople}
                            </div>
                        </div>
                        }
                        <div className={classes.starAndDollar} >
                            <div className={classes.starIconDiv}>
                                <StarIcon style={{ color: 'rgb(254,178,0)' }} fontSize="small" />
                                <span className={classes.spanStar}>
                                    4.8
                           </span>
                            </div>
                            <span className={classes.rs} >R${res.price}</span>
                        </div>
                    </div>




                )
            }
        })
    }
    const flexFunction3 = () => {
        return state.map((res, index) => {
            if (index >= 36) return null
            if (index >= 25) {
                return (

                    <div style={{ position: 'relative', minHeight: "100px" }}>
                        <img className={classes.columnImg} src={res.cover.url} style={{ width: "100%", borderRadius: 10 }} />
                        {index % 2 == 0 && <div className={classes.flex}>
                            <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 16 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 32 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 48 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 64 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <div style={{ position: 'absolute', top: 3, height: '25px', width: '25px', marginLeft: 80, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                                {res.numberOfPeople}
                            </div>
                        </div>
                        }
                        <div className={classes.starAndDollar} >
                            <div className={classes.starIconDiv}>
                                <StarIcon style={{ color: 'rgb(254,178,0)' }} fontSize="small" />
                                <span className={classes.spanStar}>
                                    4.8
                           </span>
                            </div>
                            <span className={classes.rs} >R${res.price}</span>
                        </div>
                    </div>




                )
            }
        })
    }
    const flexFunction4 = () => {
        return state.map((res, index) => {

            if (index >= 37) {
                return (

                    <div style={{ position: 'relative', minHeight: "100px" }}>
                        <img className={classes.columnImg} src={res.cover.url} style={{ width: "100%", borderRadius: 10 }} />
                        {index % 2 == 1 && <div className={classes.flex}>
                            <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 16 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 32 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 48 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 64 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                            <div style={{ position: 'absolute', top: 3, height: '25px', width: '25px', marginLeft: 80, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                                {res.numberOfPeople}
                            </div>
                        </div>
                        }
                        <div className={classes.starAndDollar} >
                            <div className={classes.starIconDiv}>
                                <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                <span className={classes.spanStar}>
                                    4.8
                           </span>
                            </div>
                            <span className={classes.rs} >R${res.price}</span>
                        </div>
                    </div>




                )
            }
        })
    }

    return (
        <>
            {!matches800 && <br />}
            <div className={classes.center}>
                <div className={matches800 ? classes.rowMob : classes.row}>

                    <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                        {flexFunction()}
                    </div>
                    <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                        {flexFunction2()}
                    </div>
                    <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                        {flexFunction3()}
                    </div>
                    <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                        {flexFunction4()}
                    </div>



                </div>

            </div >
        </>
    )
}

const mapStateToProps = state => {
    return {
        searchArr: state
    }
}
export default connect(mapStateToProps)(ImageGrid)
