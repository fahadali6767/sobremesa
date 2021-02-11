import React, { useRef, useEffect } from 'react'
import CameraAltOutlinedIcon from '@material-ui/icons/CameraAltOutlined';
import CloseSharp from '@material-ui/icons/CloseSharp';
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import RemoveIcon from '@material-ui/icons/Remove';
import AddIcon from '@material-ui/icons/Add';
import Button from '@material-ui/core/Button';
import Modal from '@material-ui/core/Modal';
const useStyles = makeStyles({
    row: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 8,
        width: '80%',
        minHeight: '60vh',

    },
    rowMob: {
        display: 'grid',

        width: '100%',



        gridTemplateColumns: '1fr',

    },
    input: {
        border: 'none',
        padding: 8,
        outline: 'none',
        backgroundColor: 'rgb(243,243,243)',
        width: '100%',
        fontSize: 16,
        borderRadius: 8,
        marginTop: 5,
        '&::placeholder': {
            color: "rgb(253,1,114)"
        }

    },

    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },
    photoDiv: {
        background: "lightgrey",
        height: "23vh",
        width: '100%',
        position: 'relative'
    },
    iconDiv: {
        height: '100%',
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
        flexDirection: 'column'
    },
    arthmeticDiv: {
        width: '30%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly'
    }

})
const AddItem = () => {
    const classes = useStyles()
    const matchMob = useMediaQuery('(max-width:800px)')
    const matchMob600 = useMediaQuery('(max-width:600px)')
    const inputFileRef = useRef()
    const [imgArr, setImgArr] = React.useState([])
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

            <div style={{ overflow: "auto", padding: !matchMob ? 20 : 5, position: 'absolute', top: matchMob600 ? '25%' : '2%', left: !matchMob ? '20%' : '0%', background: "white", width: !matchMob ? "63%" : '100%', maxHeight: "90vh" }}>
                <img src={product} width="100%" />
            </div>


        )


    }
    const handleFile = (e) => {
        const file = e.target.files[0]
        const reader = new FileReader();
        reader.onload = () => {
            setImgArr([...imgArr, reader.result])
        };
        reader.readAsDataURL(file);
    }
    const removeImg = (index) => {
        imgArr.splice(index, 1)
        setImgArr([...imgArr])
    }
    return (
        <div className={classes.center}>
            <div className={matchMob ? classes.rowMob : classes.row}>

                <div style={matchMob ? { justifySelf: "center", width: '100%', padding: '0 15' } : { justifySelf: "end", width: '40%' }}>
                    <h2>Adicionar item</h2>
                    <div style={{ display: "inline-block" }} onClick={() => inputFileRef.current.click()} className={classes.photoDiv}>
                        <div className={classes.iconDiv}> <CameraAltOutlinedIcon style={{ color: "white", fontSize: '505%' }} /><span>Adicionar Photo</span></div>
                    </div>
                    {imgArr?.length > 0 ? imgArr.map((element, index) => {
                        return <> <div style={{ marginTop: 5, position: "relative", display: "flex", justifyContent: "flex-start", alignItems: "flex-start", flexDirection: 'column' }}>
                            <img style={{ cursor: "pointer" }} onClick={() => handleOpen(element)} src={element} alt="img" width="100%" />
                            <div onClick={() => removeImg(index)} style={{ position: "absolute", top: 0, right: 0, background: "rgba(63,63,63,0.5)" }} >
                                <CloseSharp style={{ color: "white" }} fontSize="large" />
                            </div>
                        </div>

                        </>

                    }) : null}
                </div>
                <input onChange={handleFile} ref={inputFileRef} style={{ display: 'none' }} type="file" name="Image" />
                <div style={matchMob ? { justifySelf: "start", width: '100%', marginTop: '12%' } : { justifySelf: "start", width: '60%', marginTop: '12%' }}>
                    <div style={{ width: '100%' }}>

                        <span>Sobre o seu item</span>
                        <br />
                        <input placeholder="Nome do prato" className={classes.input} type="text" />
                        <textarea placeholder="Decricao" className={classes.input} rows="4" cols="50">

                        </textarea>
                        <input placeholder="Preco em Reais" className={classes.input} type="number" />

                        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', marginTop: '5%' }}>
                            <span>Quantas pessoas serve</span>
                            <div className={classes.arthmeticDiv}><div style={{ padding: 2, background: 'gray', borderRadius: '50%' }} className={classes.center}>
                                <RemoveIcon style={{ color: 'white' }} />
                            </div>
                                <span>1
                                    </span>
                                <div style={{ padding: 2, background: 'rgb(253,1,114)', borderRadius: '50%' }} className={classes.center}>
                                    <AddIcon style={{ color: 'white' }} />
                                </div>
                            </div>
                        </div>

                        <div style={{ width: '100%', marginTop: '4%' }}>
                            <span>Tipo de encomenda</span>
                            <div style={{ marginTop: '2%', display: 'flex', width: '100%', justifyContent: "space-evenly" }}>
                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">Entrega</Button>
                                <Button variant="contained" color="secondary">
                                    Retrida
                                </Button>
                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">Default</Button>
                            </div>
                        </div>

                        <div style={{ width: '100%', marginTop: '4%' }}>
                            <span>Horario de retirada</span>
                            <div style={{ marginTop: '2%', display: 'flex', width: '100%', justifyContent: "space-evenly" }}>
                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">18:00</Button>

                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">19:00</Button>
                                <Button variant="contained" color="secondary">
                                    20:00
                                </Button>
                            </div>
                        </div>

                        <div style={{ width: '100%', marginTop: '4%' }}>
                            <span>Preferencias</span>
                            <div style={{ marginTop: '2%', display: 'grid', width: '100%', gridTemplateColumns: '1fr 1fr 1fr', gap: 4 }}>
                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">Pretos</Button>

                                <Button variant="contained" color="secondary">
                                    Sobremesa
                                </Button>
                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">Drinks</Button>
                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">Veganos</Button>

                                <Button variant="contained" color="secondary">
                                    Doces
                                </Button>
                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">Salgados</Button>
                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">Diet</Button>

                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">Fit</Button>
                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">Light</Button>
                            </div>
                        </div>


                        <div style={{ width: '100%', marginTop: '4%' }}>

                            <div style={{ marginTop: '6%', display: 'flex', width: '100%', justifyContent: "flex-start", gap: 4 }}>
                                <Button style={{ color: 'rgb(253,1,114)' }} variant="contained">SALVAR</Button>


                                <Button variant="contained" color="secondary">
                                    VISUALIZAR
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
        </div >
    )
}

export default AddItem
