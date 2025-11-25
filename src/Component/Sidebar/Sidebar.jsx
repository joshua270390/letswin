import React from 'react'
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import MenuIcon from '@mui/icons-material/Menu';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import SettingsIcon from '@mui/icons-material/Settings';
import BlockIcon from '@mui/icons-material/Block';
import SportsBaseballIcon from '@mui/icons-material/SportsBaseball';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import './Sidebar.css'
import { makeStyles } from '@mui/styles';
import {Link } from "react-router-dom";

const useStyles = makeStyles({

  sideiconbutton: {
    padding: '0'
  },
  sideicon: {
    padding: '15px 0',
    '&:hover': {
      background: '#FDD50B',
      boxShadow: '0px 0px 13px #FDD50B',
      borderRadius: '17px'
    }
  }

});

const Sidebar = () => {

  const classes = useStyles();

  return (
    <div className='sidebar-icons'>

        <List>
          <ListItem disablePadding>
            <ListItemButton className={classes.sideiconbutton}>
              <ListItemIcon className={classes.sideicon}>
                <MenuIcon />
              </ListItemIcon>
            </ListItemButton>
          </ListItem>
          {/* <ListItem disablePadding>
            <ListItemButton className={classes.sideiconbutton}>
              <ListItemIcon className={classes.sideicon}>
                <LocalFireDepartmentIcon />
              </ListItemIcon>
            </ListItemButton>
          </ListItem> */}
          <ListItem disablePadding>
            <ListItemButton className={classes.sideiconbutton}>
              <ListItemIcon className={classes.sideicon}>
              <Link to="/football"><SportsSoccerIcon /></Link>
              </ListItemIcon>
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton className={classes.sideiconbutton}>
              <ListItemIcon className={classes.sideicon}>
              <Link to="/cricket"><SportsBaseballIcon /></Link>
              </ListItemIcon>
            </ListItemButton>
          </ListItem>
        </List>
      
      
    </div>
  )
}

export default Sidebar
