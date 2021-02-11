import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import StarIcon from '@material-ui/icons/Star';
import RemoveIcon from '@material-ui/icons/Remove';
import AddIcon from '@material-ui/icons/Add';
import Button from '@material-ui/core/Button'
import { CarouselProvider, Slider, Slide, Dot, ImageWithZoom } from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';
import Modal from '@material-ui/core/Modal';
const useStyles = makeStyles({
    row: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 18,
        width: '80%',
        minHeight: '60vh',
        marginTop: 7,
        position: 'relative',
        left: '8%'

    },
    rowMob: {
        display: 'grid',
        gridTemplateColumns: '1fr',


    },


    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },
    arthmeticDiv: {
        width: '30%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',

    },
    arthmeticDivMob: {
        marginTop: '2%',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        marginBottom: '2%',

    },
    justifyCenter: {
        justifySelf: "center"
    },
    borderRadius10: {
        borderRadius: 10
    },
    gridItem2: {
        justifySelf: "start", marginTop: 8, width: '100%'
    },
    gridItem2Mob: {
        marginTop: 8, width: '100%'
    },
    productHeading: {
        display: "flex", justifyContent: 'space-between', width: '70%'
    },
    productHeadingMob: {
        display: "flex", justifyContent: 'space-between', width: '100%'
    },
    flex: {
        display: 'flex'
    },
    starIconDiv: {
        display: 'flex', alignItems: "center", marginTop: '8%'
    },
    starIconDivMob: {
        display: 'flex', alignItems: "center", justifyContent: "flex-end", width: '100%'
    },
    userImgDIv: {
        display: 'flex', justifyContent: "start", alignItems: "center"
    },
    removeAddIconDiv: {
        justifySelf: 'start', width: '100%', display: 'flex', justifyContent: 'start', marginTop: '5%'
    },
    removeAddIconDivMob: {
        display: 'flex', justifyContent: 'center', flexDirection: 'column', width: '100%', marginTop: '5%'
    },
    corousal: {
        outline: 'none !important',
        '&:focus': {
            outline: 'none !important',
        }
    }
})
const productImg = [
    {
        id: 1,
        img: 'https://www.llandudnopier.com/wp-content/uploads/2016/03/foodImg.jpg'
    },
    {
        id: 2,
        img: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&ixid=MXwxMjA3fDB8MHxleHBsb3JlLWZlZWR8Mnx8fGVufDB8fHw%3D&w=1000&q=80'
    }
]

const BuyItem = () => {
    const classes = useStyles()
    const matchMob = useMediaQuery('(max-width:800px)')
    const matchMob600 = useMediaQuery('(max-width:600px)')
    const [open, setOpen] = React.useState(false);
    const [product, setProduct] = React.useState();

    const handleOpen = (product) => {
        console.log(product);
        setProduct(product)
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };
    const imgShow = () => {
        return (

            <div style={{ overflow: "auto", padding: !matchMob ? 20 : 5, position: 'absolute', top: matchMob600 ? '25%' : '5%', left: !matchMob ? '20%' : '0%', background: "white", width: !matchMob ? "63%" : '100%', maxHeight: "90vh" }}>
                <img src={product?.img} width="100%" />
            </div>


        )


    }
    return (
        <>
            <br />
            <div className={classes.center}>

                <div className={matchMob ? classes.rowMob : classes.row}>
                    <div style={{ width: '100%' }} className={classes.justifyCenter}>
                        <CarouselProvider

                            naturalSlideWidth={400}
                            naturalSlideHeight={280}
                            totalSlides={3}
                            visibleSlides={1}


                        >

                            <Slider >
                                {productImg.map((element, index) => {
                                    return (
                                        <Slide index={index}>
                                            <ImageWithZoom onClick={() => { handleOpen(element) }} className={classes.borderRadius10} src={element.img} width={'100%'} alt="img" />
                                        </Slide>
                                    )
                                })}


                            </Slider>
                            <br />
                            {productImg.map((element, index) => {
                                return (
                                    <Dot slide={index} className={classes.corousal} style={{ border: 'none' }}>     <img className={classes.borderRadius10} alt="img" src={element.img} width="120px" /></Dot>
                                )
                            })}


                        </CarouselProvider>
                        {/* <div >
                        <img className={classes.borderRadius10} src="https://www.llandudnopier.com/wp-content/uploads/2016/03/foodImg.jpg" width={'100%'} alt="img" />
                    </div>
                    <div style={{ display: "flex", justifyContent: 'start', gap: 8, marginTop: 4 }}>
                        <img className={classes.borderRadius10} alt="img" src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&ixid=MXwxMjA3fDB8MHxleHBsb3JlLWZlZWR8Mnx8fGVufDB8fHw%3D&w=1000&q=80" width="120px" />
                        <img className={classes.borderRadius10} alt="img" src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&ixid=MXwxMjA3fDB8MHxleHBsb3JlLWZlZWR8Mnx8fGVufDB8fHw%3D&w=1000&q=80" width="120px" />
                    </div> */}
                    </div>
                    <div className={matchMob ? classes.gridItem2Mob : classes.gridItem2}>
                        <div className={matchMob ? classes.productHeadingMob : classes.productHeading}>
                            <h1 >Gelinho natural</h1>
                            <h1 style={{ textAlign: 'center' }}>R$18</h1>
                        </div>
                        <div className={classes.flex}>
                            <img style={{ position: 'absolute', borderRadius: '50%' }} alt="img" src="https://www.w3schools.com/howto/img_avatar.png" width="30px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 22 }} alt="img" src="https://www.w3schools.com/howto/img_avatar.png" width="30px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 44 }} alt="img" src="https://www.w3schools.com/howto/img_avatar.png" width="30px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 66 }} alt="img" src="https://www.w3schools.com/howto/img_avatar.png" width="30px" />
                            <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 88 }} alt="img" src="https://www.w3schools.com/howto/img_avatar.png" width="30px" />
                            <div style={{ position: 'absolute', height: '30px', width: '30px', marginLeft: 110, borderRadius: '50%', background: 'gray', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                +50
                        </div>
                        </div>
                        <div className={matchMob ? classes.starIconDivMob : classes.starIconDiv}>
                            <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                            <span style={{ marginLeft: 2 }}>
                                4.8
                            </span>
                        </div>
                        <br />
                        <span style={{ color: "gray" }}>Receita com frutas e leite, tudo natural e {!matchMob && <br />} muito gostoso!</span>
                        <br />
                        <br />
                        <div className={classes.userImgDIv}>
                            <img style={{ borderRadius: '50%' }} alt="img" src="https://www.w3schools.com/howto/img_avatar.png" width="50px" />
                            <div style={{ display: "flex", marginLeft: 10, flexDirection: 'column' }}>
                                <span style={{ color: "gray", fontSize: 14 }}>feito com carinho por </span>
                                <span style={{ color: "gray", fontSize: 20 }}>Sandro Marcos Oliveira </span>
                            </div>
                        </div>

                        <div>
                            <div className={matchMob ? classes.removeAddIconDivMob : classes.removeAddIconDiv}>

                                <div style={matchMob ? null : { position: 'relative', right: '4%' }} className={matchMob ? classes.arthmeticDivMob : classes.arthmeticDiv}>
                                    <div style={{ padding: 2, background: 'gray', borderRadius: '50%' }} className={classes.center}>
                                        <RemoveIcon style={{ color: 'white' }} />
                                    </div>
                                    <span>1
                                    </span>
                                    <div style={{ padding: 2, background: 'rgb(253,1,114)', borderRadius: '50%' }} className={classes.center}>
                                        <AddIcon style={{ color: 'white' }} />
                                    </div>
                                </div>
                                <Button style={{ display: 'flex', justifyContent: "space-evenly" }} variant="contained" color="secondary">
                                    <span>ENCOMENDAR </span><span style={matchMob ? null : { marginLeft: 14, width: '100%' }}>R$18</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="simple-modal-title"
                aria-describedby="simple-modal-description"
            >
                {imgShow()}
            </Modal>
        </>
    )
}

export default BuyItem
