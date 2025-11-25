import * as React from 'react';
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import MenuIcon from '@mui/icons-material/Menu';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import SettingsIcon from '@mui/icons-material/Settings';
import BlockIcon from '@mui/icons-material/Block';
import SportsBaseballIcon from '@mui/icons-material/SportsBaseball';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import {Link } from "react-router-dom";


export default function BottomNavi() {

  const [value, setValue] = React.useState(0);

  

  return (
    <Box className="bottom-fixed-bar">
      <BottomNavigation
        showLabels
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <BottomNavigationAction icon={<MenuIcon />} />
        <BottomNavigationAction icon={<LocalFireDepartmentIcon />} />
        <Link to="/football"><BottomNavigationAction icon={<SportsSoccerIcon />} /></Link>
        <Link to="/cricket"><BottomNavigationAction icon={<SportsBaseballIcon />} /></Link>
      </BottomNavigation>
    </Box>
  );
}