import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import StarIcon from '@material-ui/icons/Star';
import SearchItem from './SearchItem';
const useStyles = makeStyles({
    row: {
        display: 'flex',
        flexWrap: 'wrap',
        width: '65%',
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
        padding: '0 7px'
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
        bottom: 55
    },
    starIconDiv: {
        display: 'flex', alignItems: "center",
        position: "absolute", bottom: 0
    },
    starAndDollar: {
        width: '100%', display: "flex", justifyContent: 'space-between', position: "absolute", bottom: 0
    },
    rs: {
        position: 'absolute', right: 5, bottom: 2, color: "white", fontSize: 14, fontWeight: 'bold'
    },
    spanStar: {
        marginLeft: 2, fontSize: 14, color: "white", fontWeight: 'bold'
    }


});


const ImageGrid = () => {
    const classes = useStyles()
    const matches600 = useMediaQuery('(max-width:600px)');
    const matches800 = useMediaQuery('(max-width:1040px)');



    return (
        <>

            <div className={classes.center}>
                <div className={matches800 ? classes.rowMob : classes.row}>
                    <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%", borderRadius: 10 }} />
                            <div className={classes.flex}>
                                <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 18 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 36 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 54 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 72 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <div style={{ position: 'absolute', top: 3, height: '25px', width: '25px', marginLeft: 90, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                                    +50
                        </div>
                            </div>
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/wedding.jpg" style={{ width: "100%" }} />
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%", borderRadius: 10 }} />
                            <div className={classes.flex}>
                                <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 18 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 36 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 54 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 72 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <div style={{ position: 'absolute', top: 3, height: '25px', width: '25px', marginLeft: 90, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                                    +50
                        </div>
                            </div>
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} fontSize="small" />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>


                    </div>
                    <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/wedding.jpg" style={{ width: "100%" }} />
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%", borderRadius: 10 }} />
                            <div className={classes.flex}>
                                <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 18 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 36 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 54 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 72 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <div style={{ position: 'absolute', top: 3, height: '25px', width: '25px', marginLeft: 90, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                                    +50
                        </div>
                            </div>
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%", borderRadius: 10 }} />
                            <div className={classes.flex}>
                                <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 18 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 36 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 54 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 72 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <div style={{ position: 'absolute', top: 3, height: '25px', width: '25px', marginLeft: 90, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                                    +50
                        </div>
                            </div>
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>
                    </div>
                    <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%", borderRadius: 10 }} />
                            <div className={classes.flex}>
                                <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 18 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 36 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 54 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 72 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <div style={{ position: 'absolute', top: 3, height: '25px', width: '25px', marginLeft: 90, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                                    +50
                        </div>
                            </div>
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%", borderRadius: 10 }} />
                            <div className={classes.flex}>
                                <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 18 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 36 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 54 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 72 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <div style={{ position: 'absolute', top: 3, height: '25px', width: '25px', marginLeft: 90, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                                    +50
                        </div>
                            </div>
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>

                    </div>
                    <div className={matches600 ? classes.column600px : matches800 ? classes.column800px : classes.column}>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/wedding.jpg" style={{ width: "100%" }} />
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/rocks.jpg" style={{ width: "100%", borderRadius: 10 }} />
                            <div className={classes.flex}>
                                <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 22 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 44 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 66 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 88 }} src="https://www.w3schools.com/howto/img_avatar.png" width="25px" />
                                <div style={{ position: 'absolute', top: 5, height: '25px', width: '25px', marginLeft: 110, borderRadius: '50%', background: 'black', color: "lightgrey", display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 11 }}>
                                    +50
                        </div>
                            </div>
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <img className={classes.columnImg} src="https://www.w3schools.com/w3images/wedding.jpg" style={{ width: "100%" }} />
                            <div className={classes.starAndDollar} >
                                <div className={classes.starIconDiv}>
                                    <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                                    <span className={classes.spanStar}>
                                        4.8
                            </span>
                                </div>
                                <span className={classes.rs} >R$18</span>
                            </div>
                        </div>


                    </div>

                </div>

            </div>
        </>
    )
}

export default ImageGrid
