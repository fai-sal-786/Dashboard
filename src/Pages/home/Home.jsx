import React from 'react'
import FeaturedInfo from '../../Components/featuredInfo/FeaturedInfo'
import Chart from '../../Components/chart/Chart';
import { userData } from '../../dummy/Data';
import WidgetSm from '../../widgetsm/WidgetSm';
import WidgetLg from '../../widgetlg/WidgetLg';

function Home() {
  return (
    <div className='home'>
      <FeaturedInfo />
      <Chart data={userData} title='User Analytics' grid dataKey="Active User"/>
      <div className='homeWidgets'>
        <WidgetSm />
        <WidgetLg />
      </div>
    </div>
  );
}

export default Home;



