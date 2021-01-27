import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import ClearIcon from '@material-ui/icons/Clear';
import Button from '@material-ui/core/Button';
const useStyles = makeStyles({
    row: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 8,
        width: '65%',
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
        display: 'flex',
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: 'flex-start'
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
const ViewItem = () => {
    const classes = useStyles()
    const matchMob = useMediaQuery('(max-width:800px)')
    return (
        <div className={classes.center}>
            <div className={matchMob ? classes.addItemHeadingMob : classes.addItemHeading}>
                <div>
                    <span style={{ fontSize: 19 }}>Adicionar item/</span><span style={{ fontWeight: "bold", fontSize: 28 }}>Visualizer Item</span>
                </div>
            </div>
            <br />
            <div className={matchMob ? classes.rowMob : classes.row}>

                <div className={classes.JustifyEnd}>
                    <div className={matchMob ? classes.imgDivMob : classes.imgDiv}>
                        <img style={{ borderRadius: 10 }} src={"https://lh3.googleusercontent.com/proxy/nJb9ejpUhmNpLIj-6Hxqs00NSkfa7Bx2DYeFLt3S56sy7r5iHewwK_ePWZAZdx8V_N7H6bw0dH4VQ7arvXnHgApPQOziZSVyjfi3AaAJP9NSLa7aEQDJqC-40DfL5atfJZYZO9o"} alt="img" width="100%" />
                        <div style={{ position: 'absolute', top: 5, left: 5, color: "white", display: "flex", justifyContent: "center", alignItems: "center", padding: 4, borderRadius: '50%', backgroundColor: 'rgb(253,1,114)' }}>
                            <ClearIcon fontSize="large" />
                        </div>
                    </div>
                    <div style={{ width: '28%', marginTop: 4, position: "relative" }}>
                        <img style={{ borderRadius: 5 }} src={"https://funcakes.com/content/uploads/2019/11/FunCakes-recept-mega-cupcake-taart-website-1-960x960-c-default.jpg"} alt="img" width="100%" />
                        <div style={{ position: 'absolute', top: 5, left: 5, color: "white", display: "flex", justifyContent: "center", alignItems: "center", padding: 4, borderRadius: '50%', backgroundColor: 'rgb(253,1,114)' }}>
                            <ClearIcon fontSize="large" />
                        </div>
                    </div>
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
        </div>
    )
}

export default ViewItem
