import React, { useEffect, useState, useRef } from 'react'
import logo from '../Assets/sobremesaLogo.png';
import { makeStyles } from '@material-ui/core/styles';
import SearchIcon from '@material-ui/icons/Search';
import MenuIcon from '@material-ui/icons/Menu';
import FormatListBulletedIcon from '@material-ui/icons/FormatListBulleted';
import ShoppingBasketRoundedIcon from '@material-ui/icons/ShoppingBasketRounded';
import userImg from '../Assets/ImageDefault.jpg'
import useMediaQuery from '@material-ui/core/useMediaQuery';
import SwipeableTemporaryDrawer from './SwipeableTemporaryDrawer'
import axiosUrl from '../BaseUrl/axiosBaseUrl'
import SearchItem from '../Pages/LandingPage/SearchItem'

const useStyles = makeStyles({

    center: {
        display: 'flex',
        justifyContent: "center",
        alignItems: 'center',
    },
    marginLeft4: {
        marginLeft: 4,
    },
    subContainer: {
        width: "70%",
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        left: '7%'
    },
    subContainerMob: {
        width: "100%",
        display: 'grid',
        gridTemplateColumns: '1fr ',
        padding: 10,
        marginTop: 10

    },
    inputDiv: {
        marginLeft: 8,
        backgroundColor: 'rgb(243,243,243)',
        display: 'flex',
        paddingTop: 8,
        paddingBottom: 8,
        borderRadius: 5,
        width: '100%',

    },
    input: {
        border: 'none',
        padding: 8,
        outline: 'none',
        backgroundColor: 'rgb(243,243,243)',
        width: '100%',
        fontSize: 16,

    },
    imgRelative: {
        position: 'relative',
        top: -28
    },
    imgAbsoluteMob: {
        position: 'absolute',
        top: 5,
        left: 'calc(20% - 10px)'
    },
    imgAbsoluteMob682: {
        position: 'absolute',
        top: 5,
        left: '50%'
    },
    iconDiv: {
        display: 'flex',
        justifyContent: "space-evenly",
        alignItems: 'center',
        width: '40%'

    }

});
const NavBar = () => {
    const classes = useStyles()
    const matchMob = useMediaQuery('(max-width:800px)')
    const matchMob450 = useMediaQuery('(max-width:682px)')

    const widthChecker = matchMob ? '100%' : '50%';



    const [state, setState] = useState({
        right: false,
    });

    const [display, setDisplay] = useState(false)
    const [tagData, setTagData] = useState([])
    const [search, setSearch] = useState('');
    const [searchArr, setSearchArr] = useState([]);
    const [searchItem, setSearchItem] = useState('');
    const wrapperRef = useRef(null);
    const dropDownTagsNamesArr = useRef([]);
    let counter = 0

    useEffect(() => {
        axiosUrl.get('offer/tag').then(res => {

            setTagData(res.data)
            dropDownTagsNamesArr.current = res.data.map(ele => ele.name)
        })
    }, [])
    useEffect(() => {
        console.log("In effect6575");
        window.addEventListener("mousedown", handleClickOutside);
        return () => {
            window.removeEventListener("mousedown", handleClickOutside);
        };
    });



    const toggleDrawer = (anchor, open) => (event) => {
        if (event && event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }

        setState({ ...state, [anchor]: open });

        console.log("props..........");

    }

    const handleClickOutside = event => {
        const { current: wrap } = wrapperRef;
        if (wrap && !wrap.contains(event.target)) {
            setDisplay(false);
        }
    };
    const updateTextField = (element) => {
        setSearchItem('')
        let str = `${search} ${element.name} `;
        let strNew = ''
        let arr = str.split(' ');
        for (let i = 0; i < arr.length; i++) {
            console.log(arr[i].length)
            if (arr[i].length >= 4 || dropDownTagsNamesArr.current.includes(arr[i])) {
                strNew += `${arr[i]} `
            }
        }
        setSearch(strNew)
        setSearchArr(arr => [...arr, element])
        setDisplay(false);
    }
    const toTitleCase = (str) => {
        if (str == undefined) return
        return str.replace(
            /\w\S*/g,
            function (txt) {
                return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
            }
        );
    }

    const textChange = (e) => {
        e.preventDefault();
        setDisplay(true)
        let searchIndividual = e.target.value
        let lastIndex = searchIndividual.lastIndexOf(' ')
        setSearchItem(searchIndividual.substring(lastIndex + 1))
        setSearch(searchIndividual)
        // if (lengthOfRef < 0 || elementRef.current == null) return
        // if (counter == -1) {
        //     counter = 0
        // } else {
        //     if (counter > lengthOfRef) {
        //         counter = lengthOfRef - 1
        //     }
        // }
        // if (e.keyCode == 40 && counter < lengthOfRef - 1 && counter >= 0) {
        //     elementRef.current[counter].focus()
        //     counter++
        // }
        // if (e.keyCode == 38 && counter >= 0) {
        //     elementRef.current[counter].focus()
        //     counter--
        // }

    }
    return (
        <>
            <div ref={wrapperRef} className={classes.center}>
                <div className={matchMob ? classes.subContainerMob : classes.subContainer}>
                    <img className={matchMob450 ? classes.imgAbsoluteMob682 : matchMob ? classes.imgAbsoluteMob : classes.imgRelative} src={logo} alt="Logo" width={matchMob450 ? '30px' : "60px"} />
                    <div style={{ display: "flex", justifyContent: "center", flexDirection: "column", width: widthChecker }}>
                        <div style={matchMob ? {
                            width: '100%',
                            gridRowStart: 2,
                            gridRowEnd: 3,
                            marginTop: 9
                        } : null} className={classes.inputDiv}>
                            <input onClick={() => {
                                setDisplay(!display)

                            }} value={search} placeholder="Soblemesa Chocolate" className={classes.input} type="text" onChange={textChange} />
                            <SearchIcon color="secondary" fontSize="large" />

                        </div>
                        {display && <div style={{
                            position: "absolute", width: '210px',
                            top: matchMob ? '22%' : '85%', zIndex: 1, background: "white", listStyle: "none", borderRadius: 10, boxShadow: "13px 10px 13px -9px rgba(0,0,0,0.66)",
                            cursor: 'pointer', width: matchMob ? '85%' : '50%', padding: 10, maxHeight: '250px', overflow: "auto", scrollBehavior: "smooth"
                        }}>
                            {tagData.filter(({ name }) => name.indexOf(toTitleCase(searchItem)) > -1).map((element, index) => {
                                return <div onClick={() => updateTextField(element)} key={index} style={{ fontWeight: "bold", display: "flex", marginTop: 2, marginBottom: 4 }} tabIndex="0">  <SearchIcon color="primary" fontSize="small" /><li style={{ marginLeft: 3 }}>{element.name}</li></div>
                            })}
                        </div>}
                    </div>

                    <div style={matchMob ? { width: '100%' } : null} className={classes.iconDiv}>
                        <MenuIcon style={{ color: "gray" }} fontSize="large" />
                        <FormatListBulletedIcon style={{ color: "gray" }} fontSize="large" />
                        <ShoppingBasketRoundedIcon style={{ color: "gray" }} fontSize="large" />
                        <img onClick={toggleDrawer('right', true)} style={{ borderRadius: '50%' }} src={userImg} alt="img" width="60px" />
                    </div>
                </div >
                <SwipeableTemporaryDrawer toggleDrawer={toggleDrawer} state={state} setState={setState} />

            </div >
            <SearchItem searchArr={searchArr} setSearchArr={setSearchArr} setSearch={setSearch} search={search} />
        </>
    )
}

export default NavBar
