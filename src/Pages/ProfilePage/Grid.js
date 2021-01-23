import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import StarIcon from '@material-ui/icons/Star';
const useStyles = makeStyles({
    gridContainer: {
        display: "grid",
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 8
    },
    gridContainerMob: {
        display: "grid",
        gridTemplateColumns: '1fr 1fr',
        gap: 8
    },
    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },
    gray: {
        color: "gray"
    }

})
const Grid = () => {
    const classes = useStyles()
    const mobileMatch = useMediaQuery('(max-width:800px)')
    return (
        <>
            <div className={classes.gridContainer}>
                <div style={{ justifySelf: 'end', color: 'gray' }} >120 Vendas</div>
                <div style={{ justifySelf: 'center', color: 'gray' }} className={classes.center}><StarIcon style={{ color: 'rgb(254,178,0)' }} /><span style={{ marginLeft: 2 }}>4.8</span></div>
                <div style={{ justifySelf: 'start', color: 'gray' }} >deside 2021</div>
            </div>
            <div style={{ marginTop: 6 }} className={classes.gridContainer}>
                <div ><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max" alt="img" width="100%" /></div>
                <div ><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max" alt="img" width="100%" /></div>
                <div ><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max" alt="img" width="100%" /></div>
                <div ><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max" alt="img" width="100%" /></div>
                <div ><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max" alt="img" width="100%" /></div>
                <div ><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max" alt="img" width="100%" /></div>
                <div ><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max" alt="img" width="100%" /></div>
                <div ><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max" alt="img" width="100%" /></div>

            </div>
        </>
    )
}

export default Grid
