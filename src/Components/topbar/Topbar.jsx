import React from 'react'
// import NotificationsIcon from '@mui/icons-material/Notifications';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import LanguageIcon from '@mui/icons-material/Language';
import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';


const Topbar = () => {
  return (
    <div className='topbar'>
        <div className='topbarWrapper'>
            <div className='top-left'>
               <span className='logo'>Popular Admin</span>
                </div>
            <div className='top-right'>
             <div className="topbarIconsContainer">            
              <NotificationsNoneIcon />            
              <span className='topbarIconsBadge'>2</span>
             </div>

             <div className="topbarIconsContainer">              
              <LanguageIcon />
              <span className='topbarIconsBadge'>2</span>
             </div>

             <div className="topbarIconsContainer">             
              <SettingsApplicationsIcon />
              {/* <span className='topbarIconsBadge'>2</span> */}
             </div>
             <img src="https://images.pexels.com/photos/1526814/pexels-photo-1526814.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500" alt='' className='topAvatar'/>
            </div>
        </div>     
    </div>
  );
}

export default Topbar;














