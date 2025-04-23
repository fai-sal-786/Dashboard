import React from 'react'
import LineStyleIcon from '@mui/icons-material/LineStyle';
import TimelineIcon from '@mui/icons-material/Timeline';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PersonIcon from '@mui/icons-material/Person';
import InventoryIcon from '@mui/icons-material/Inventory';
import PaidIcon from '@mui/icons-material/Paid';
import AssessmentIcon from '@mui/icons-material/Assessment';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import GradingIcon from '@mui/icons-material/Grading';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';
import ReportIcon from '@mui/icons-material/Report';

const Sidebar = () => {
  return (
    <div className='sidebar'>
        <div className="sidebarWrapper">
            <div className="sidebarMenu">
               <h3 className='sidebarTitle'>
                DashBoard
               </h3>
               <ul className='sidebarList'>
                 <li className='sidebarListItem active'>
                   <LineStyleIcon className='sidebarIcon'/>
                   HOME
                 </li>
                 <li className='sidebarListItem '>
                   <TimelineIcon className='sidebarIcon'/>
                   Analytics
                 </li>
                 <li className='sidebarListItem'>
                   <TrendingUpIcon className='sidebarIcon'/>
                   Sales
                 </li>
               </ul>
            </div>
            <div className="sidebarMenu">
               <h3 className='sidebarTitle'>
                Quick Menu
               </h3>
               <ul className='sidebarList'>
                 <li className='sidebarListItem  '>
                <PersonIcon />
                 Users
                 </li>
                 <li className='sidebarListItem'>
                   <InventoryIcon />
                   products
                 </li>
                 <li className='sidebarListItem'>
                   <PaidIcon />                   
                    Transaction
                 </li>
                 <li className='sidebarListItem'>
                   <AssessmentIcon />                   
                    Reports
                 </li>
               </ul>
            </div>
            <div className="sidebarMenu">
               <h3 className='sidebarTitle'>
                 Notifications
               </h3>
               <ul className='sidebarList'>
                 <li className='sidebarListItem  '>
                   <MailOutlineIcon />
                   Mail
                 </li>
                 <li className='sidebarListItem'>
                   <GradingIcon />
                   Feedback
                 </li>
                 <li className='sidebarListItem'>
                   <ChatBubbleOutlineIcon />
                   Messages
                 </li>
               </ul>
            </div>
            <div className="sidebarMenu">
               <h3 className='sidebarTitle'>
              Staff
               </h3>
               <ul className='sidebarList'>
                 <li className='sidebarListItem  '>
                   <ManageHistoryIcon />
                   Manage
                 </li>
                 <li className='sidebarListItem'>
                   <TimelineIcon />
                 Analytics
                 </li>
                 <li className='sidebarListItem'>
                   <ReportIcon />
                  Reports
                 </li>
               </ul>
            </div>            
        </div>
    </div>
  );
}

export default Sidebar;

