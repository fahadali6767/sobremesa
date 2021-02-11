import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import ClearIcon from '@material-ui/icons/Clear';
import Button from '@material-ui/core/Button';
import { CarouselProvider, Slider, Slide, Dot, ImageWithZoom } from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';
import Modal from '@material-ui/core/Modal';
const useStyles = makeStyles({
    row: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 8,
        width: '83%',
        minHeight: '60vh',
        marginTop: 4,
        position: "relative",
        left: '8%',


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
        flexDirection: 'column'
    },
    editCompartilharDiv: {
        position: 'relative', left: '-15%', marginTop: 7, width: '100%', display: 'flex', justifyContent: 'space-evenly', alignItems: "center"
    },
    editCompartilharDivMob: {
        marginTop: 7, width: '100%', display: 'flex', justifyContent: 'space-evenly', alignItems: "center"
    },
    description: {
        color: "gray", lineHeight: '1.3rem', wordSpacing: '0.4rem', textAlign: "justify"
    },
    addItemHeading: {
        display: 'flex', justifyContent: "start", width: '48%'
    },
    addItemHeadingMob: {
        display: 'flex', justifyContent: "start", width: '100%'
    },
    JustifyEnd: {
        justifySelf: 'end',

    },
    gridItemSecond: {
        justifySelf: 'start', marginTop: 8
    },
    gridItemSecondMob: {
        marginTop: 8
    },
    imgDiv: {
        width: '100%', borderRadius: 10, position: "relative"
    },
    imgDivMob: {
        width: '100%', borderRadius: 10, position: "relative", marginTop: 10
    },
    btnDiv: {
        width: '70%', marginTop: 12
    },
    btnDivMob: {
        width: '100%', marginTop: 12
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
const ViewItem = () => {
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
        <div className={classes.center}>
            <div className={matchMob ? classes.addItemHeadingMob : classes.addItemHeading}>
                <div>
                    <span style={{ fontSize: 19 }}>Adicionar item/</span><span style={{ fontWeight: "bold", fontSize: 28 }}>Visualizer Item</span>
                </div>
            </div>
            <br />
            <div className={matchMob ? classes.rowMob : classes.row}>

                <div style={{ width: '70%', height: "100%" }} className={classes.JustifyEnd}>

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
                                        <div style={{ position: 'absolute', top: 5, left: 5, color: "white", display: "flex", justifyContent: "center", alignItems: "center", padding: 4, borderRadius: '50%', backgroundColor: 'rgb(253,1,114)' }}>
                                            <ClearIcon fontSize="normal" />
                                        </div>
                                    </Slide>
                                )
                            })}


                        </Slider>
                        <br />
                        {
                            productImg.map((element, index) => {
                                return (<div style={{ position: "relative", display: "inline-block" }}>
                                    <Dot slide={index} className={classes.corousal} style={{ border: 'none' }}>     <img className={classes.borderRadius10} alt="img" src={element.img} width="120px" /></Dot>
                                    <div style={{ position: 'absolute', top: 5, left: 5, color: "white", display: "flex", justifyContent: "center", alignItems: "center", padding: 4, borderRadius: '50%', backgroundColor: 'rgb(253,1,114)' }}>
                                        <ClearIcon fontSize="normal" />
                                    </div>
                                </div>
                                )
                            })
                        }


                    </CarouselProvider>

                    {/* <div className={matchMob ? classes.imgDivMob : classes.imgDiv}>
                        <img style={{ borderRadius: 10 }} src={"https://funcakes.com/content/uploads/2019/11/FunCakes-recept-mega-cupcake-taart-website-1-960x960-c-default.jpg"} alt="img" width="100%" />
                        <div style={{ position: 'absolute', top: 5, left: 5, color: "white", display: "flex", justifyContent: "center", alignItems: "center", padding: 4, borderRadius: '50%', backgroundColor: 'rgb(253,1,114)' }}>
                            <ClearIcon fontSize="large" />
                        </div>
                    </div>
                    <div style={{ width: '28%', marginTop: 4, position: "relative" }}>
                        <img style={{ borderRadius: 5 }} src={"https://funcakes.com/content/uploads/2019/11/FunCakes-recept-mega-cupcake-taart-website-1-960x960-c-default.jpg"} alt="img" width="100%" />
                        <div style={{ position: 'absolute', top: 5, left: 5, color: "white", display: "flex", justifyContent: "center", alignItems: "center", padding: 4, borderRadius: '50%', backgroundColor: 'rgb(253,1,114)' }}>
                            <ClearIcon fontSize="large" />
                        </div>
                    </div> */}
                </div>
                <div className={matchMob ? classes.gridItemSecondMob : classes.gridItemSecond}>
                    <span style={{ fontSize: 24, fontWeight: "bold" }}>Mini Pudim</span><br />
                    <span style={{ color: "gray" }}>18h - 20h &nbsp; &nbsp; 0.2km &nbsp; &nbsp;       Retirada</span>
                    <br />
                    <br />

                    <span className={classes.description}>Receita com ingredients de qualidade e <br /> sempre frescos. Porcao ideal para uma <br /> pessoa  faca a sua encomada sobado <br /> a noite e dita de pa na jaca!</span><br />
                    <div className={matchMob ? classes.btnDivMob : classes.btnDiv}>
                        <Button style={{ width: '100%' }} variant="contained" color="secondary">
                            Publicar
                                </Button>
                    </div>
                    <br />
                    <div className={matchMob ? classes.editCompartilharDivMob : classes.editCompartilharDiv}>
                        <span style={{ color: "rgb(253,1,114)" }}>COMPARTILHAR</span>
                        <span style={{ color: "rgb(253,1,114)" }}>EDITAR</span>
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
        </div>
    )
}

export default ViewItem
