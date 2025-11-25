import React from 'react'
import howtoplayimg from '../../imges/how-to-play-img.png'
import htp1 from '../../imges/htp-1.png'
import htp2 from '../../imges/htp-2.png'
import htp3 from '../../imges/htp-3.png'
import getappbg from '../../imges/get-ap-bg.png'
import getappmob from '../../imges/get-app-mob.png'
import googleplay from '../../imges/googleplay.png'
import appstore from '../../imges/appstore.png'
import './HomeRight.css'
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { makeStyles } from '@mui/styles';
import Events from '../Events/Events'
import TopWinner from '../TopWinners/TopWinner'

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));


const useStyles = makeStyles({

    // homecontleft: {
    //     background:'#172144',
    //     boxShadow: 'none !important'
    // },
    // homecontright: {
    //     background:'#11162a',
    //     boxShadow: 'none !important',
    //     borderRadius: '0 0 8px 8px !important',
    //     paddingBottom: '60px'
    // },
    // homecontleftitem: {
    //     background:'#172144 !important',
    //     boxShadow: 'none !important',
    //     borderRadius: '0px !important',
    //     paddingTop: '50px !important',

    //     '& button': {
    //         fontSize: '20px',
    //         color: '#fff',
    //         padding: '5px',
    //         fontFamily: 'Josefin Sans !important',
    //         textTransform: 'none'
    //     }
    // },
    // homecontrightitem: {
    //     background:'#11162a !important',
    //     boxShadow: 'none !important',
    //     borderRadius: '0px !important',
    // },
    getanappleftitem:{
      background:'transparent !important',
        boxShadow: 'none !important',
        borderRadius: '0px !important',
        paddingLeft: '22px !important',
        paddingBottom: '0px !important',
        paddingTop: '0px !important',
        "@media (max-width: 767.98px)": {
          paddingLeft: '10px !important',
        }
    },
    getanapprightitem: {
      background:'transparent !important',
        boxShadow: 'none !important',
        borderRadius: '0px !important',
        height: '98% !important'
    },
    getanappbottom: {
      position: 'relative', 
      marginTop: '150px',
      "@media (max-width: 767.98px)": {
        marginTop: '100px',
      }
    },
    getanappcontleftitem: {
      background:'transparent !important',
        boxShadow: 'none !important',
        borderRadius: '0px !important',
    },
    getanappcontrightitem: {
      background:'transparent !important',
      boxShadow: 'none !important',
      borderRadius: '0px !important',
      height: '100%',
      display: 'flex',
      justifyContent: 'flex-end',
      paddingRight: '50px !important',
      alignItems: 'center'
    },
    getanappcontent: {
      position: 'absolute',
      top: '-120px',
      width: '100%',
      "@media (max-width: 767.98px)": {
        top: '0px',
        position: 'relative',
      }
    },
    eventsrecommenditem: {
       background:'transparent !important',
        boxShadow: 'none !important',
        borderRadius: '0px !important',
        marginTop: '25px',
      paddingTop: '0px !important',
      paddingBottom: '0px !important',
    }
});

const HomeRight = () => {

  const classes = useStyles();

  return (
    <>

  <Box sx={{ flexGrow: 1 }} className={classes.eventsrecommend}>
      <h3 className='right-cont-head-recommend'>Recommended Video</h3>
    <Grid container spacing={0} className={classes.eventsrecommendinner}>

    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} className={classes.eventsrecommendleft}>
    <Item className={classes.eventsrecommenditem}>
       <Events/>
    </Item>
    </Grid>

    </Grid>
  </Box>



  <Box sx={{ flexGrow: 1 }} className={classes.eventsrecommend}>
      <h3 className='right-cont-head-recommend'>Top Winners</h3>
    <Grid container spacing={0} className={classes.eventsrecommendinner}>

    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} className={classes.eventsrecommendleft}>
    <Item className={classes.eventsrecommenditem}>
       <TopWinner/>
    </Item>
    </Grid>

    </Grid>
  </Box>



    
    <Box sx={{ flexGrow: 1 }} className={classes.getanapp}>
      <h3 className='right-cont-head'>How To Play</h3>
    <Grid container spacing={0} className={classes.getanappinner}>

    <Grid item xs={12} sm={12} md={12} lg={7} xl={7} className={classes.getanappleft}>
    <Item className={classes.getanappleftitem}>
       <div className='getanapp-img-outer'>
       <div className='getanapp-img-inner'><img src={howtoplayimg} alt={howtoplayimg} /></div> 
       <h2>PREDICTION POWERED BY BLOCKCHAIN</h2>
        </div> 
    </Item>
    </Grid>

    <Grid item xs={12} sm={12} md={12} lg={5} xl={5} className={classes.getanappright}>
    <Item className={classes.getanapprightitem}>

      <div className='steps-follow'>

      <div className='step-1-htp cmn-stp'>
      <div className='step-1-htp-img cmn-stp-img'><img src={htp1}/></div>
      <div className='step-1-htp-detail cmn-stp-dtl'>
        <div className='numeric-part'>1</div>
        <h4>Select Game</h4>
        <h5>Choose an upcoming match that you want to play</h5>
      </div>
      </div>

      <div className='step-2-htp cmn-stp'>
      <div className='step-2-htp-img cmn-stp-img'><img src={htp2}/></div>
      <div className='step-2-htp-detail cmn-stp-dtl'>
        <div className='numeric-part'>2</div>
        <h4>Choose Match</h4>
        <h5>Research, Use our statistical data, Pray to the gods & pick the right odds</h5>
      </div>
      </div>

      <div className='step-3-htp cmn-stp'>
      <div className='step-3-htp-img cmn-stp-img'><img src={htp3}/></div>
      <div className='step-3-htp-detail cmn-stp-dtl'>
        <div className='numeric-part'>3</div>
        <h4>Prediction</h4>
        <h5>Choose between different contests & compete</h5>
      </div>
      </div>


      </div>
        
    </Item>
    </Grid>

    </Grid>
    </Box>
    


    <Box sx={{ flexGrow: 1 }} className={classes.getanappbottom}>

    <Grid container spacing={0} className={classes.getanappbotinner}>
    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} className={classes.getanappleft}>
    <Item className={classes.getanappleftitem}>
       <div className='getanapp-img-outer-bg'>
       <div className='getanapp-img-inner-bg'><img src={getappbg} alt={getappbg} /></div> 
       </div> 
    </Item>
    </Grid>
    </Grid>

    <Grid container spacing={0} className={classes.getanappcontent}>

    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} className={classes.getanappcontentleft}>
    <Item className={classes.getanappcontleftitem}>
       <div className='getanapp-img-outer-left-img'>
       <div className='getanapp-img-inner-left-img'><img src={getappmob} alt={getappmob} /></div> 
       </div> 
    </Item>
    </Grid>

    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} className={classes.getanappcontentright}>
    <Item className={classes.getanappcontrightitem}>
       <div className='getanapp-img-outer-right-img'>
        <div className='text-right-get-an-app'>
          <h2 className='white-text'>GET THE APP </h2>
          <h2 className='white-text'>&</h2>
          <h2 className='yellow-text'>WIN</h2> 
          <h2 className='yellow-text'>TOKENS</h2>
        </div>
       <div className='getanapp-img-inner-right-img'><img src={googleplay} alt={googleplay} /><img src={appstore} alt={appstore} /></div> 
       </div> 
    </Item>
    </Grid>

    </Grid>

    </Box>
    


    </>
  )
}

export default HomeRight
