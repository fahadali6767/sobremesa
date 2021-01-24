import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import StarIcon from '@material-ui/icons/Star';
import RemoveIcon from '@material-ui/icons/Remove';
import AddIcon from '@material-ui/icons/Add';
import Button from '@material-ui/core/Button'
const useStyles = makeStyles({
    row: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 8,
        width: '80%',
        minHeight: '60vh',
        marginTop: 7,
        position: 'relative',
        left: '8%'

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
    arthmeticDiv: {
        width: '30%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',

    }

})
const BuyItem = () => {
    const classes = useStyles()
    const matchMob = useMediaQuery('(max-width:800px)')
    return (
        <div className={classes.center}>
            <div className={matchMob ? classes.rowMob : classes.row}>
                <div style={{ justifySelf: "center" }}>
                    <div >
                        <img style={{ borderRadius: 10 }} src="https://www.llandudnopier.com/wp-content/uploads/2016/03/foodImg.jpg" width={matchMob ? '100%' : '450px'} />
                    </div>
                    <div style={{ display: "flex", justifyContent: 'start', gap: 8, marginTop: 4 }}>
                        <img style={{ borderRadius: 10 }} src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&ixid=MXwxMjA3fDB8MHxleHBsb3JlLWZlZWR8Mnx8fGVufDB8fHw%3D&w=1000&q=80" width="80px" />
                        <img style={{ borderRadius: 10 }} src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&ixid=MXwxMjA3fDB8MHxleHBsb3JlLWZlZWR8Mnx8fGVufDB8fHw%3D&w=1000&q=80" width="80px" />
                    </div>
                </div>
                <div style={{ justifySelf: "start", marginTop: 8, width: '100%' }}>
                    <div style={{ display: "flex", justifyContent: 'space-between', width: '70%' }}>
                        <h1 >Gelinho natural</h1>
                        <h1 style={{ textAlign: 'center' }}>R$18</h1>
                    </div>
                    <div style={{ display: 'flex' }}>
                        <img style={{ position: 'absolute', borderRadius: '50%' }} src="https://www.w3schools.com/howto/img_avatar.png" width="30px" />
                        <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 22 }} src="https://www.w3schools.com/howto/img_avatar.png" width="30px" />
                        <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 44 }} src="https://www.w3schools.com/howto/img_avatar.png" width="30px" />
                        <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 66 }} src="https://www.w3schools.com/howto/img_avatar.png" width="30px" />
                        <img style={{ position: 'absolute', borderRadius: '50%', marginLeft: 88 }} src="https://www.w3schools.com/howto/img_avatar.png" width="30px" />
                        <div style={{ position: 'absolute', height: '30px', width: '30px', marginLeft: 110, borderRadius: '50%', background: 'gray', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            +50
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: "center", marginTop: '8%' }}>
                        <StarIcon style={{ color: 'rgb(254,178,0)' }} />
                        <span style={{ marginLeft: 2 }}>
                            4.8
                            </span>
                    </div>
                    <br />
                    <span style={{ color: "gray" }}>Receita com frutas e leite, tudo natural e <br /> muito gostoso!</span>
                    <br />
                    <br />
                    <div style={{ display: 'flex', justifyContent: "start", alignItems: "center" }}>
                        <img style={{ borderRadius: '50%' }} alt="img" src="https://www.w3schools.com/howto/img_avatar.png" width="50px" />
                        <div style={{ display: "flex", marginLeft: 10, flexDirection: 'column' }}>
                            <span style={{ color: "gray", fontSize: 14 }}>feito com carinho por </span>
                            <span style={{ color: "gray", fontSize: 20 }}>Sandro Marcos Oliveira </span>
                        </div>
                    </div>

                    <div>
                        <div style={{ justifySelf: 'start', width: '100%', display: 'flex', justifyContent: 'start', marginTop: '5%' }}>

                            <div style={{ position: 'relative', right: '4%' }} className={classes.arthmeticDiv}>
                                <div style={{ padding: 2, background: 'gray', borderRadius: '50%' }} className={classes.center}>
                                    <RemoveIcon style={{ color: 'white' }} />
                                </div>
                                <span>1
                                    </span>
                                <div style={{ padding: 2, background: 'rgb(253,1,114)', borderRadius: '50%' }} className={classes.center}>
                                    <AddIcon style={{ color: 'white' }} />
                                </div>
                            </div>
                            <Button variant="contained" color="secondary">
                                ENCOMENDAR <span style={{ marginLeft: 14 }}>R$18</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BuyItem
