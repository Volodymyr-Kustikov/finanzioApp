import { Tabs,Stack } from 'expo-router';
import React from 'react';
import { MyTabBar } from '../components/TabBar';



export default function TabLayout() {
  return(

    <Tabs tabBar={props => < MyTabBar {...props} />}>
      <Tabs.Screen name='Photofeature' options={{title: "Ai photo"}}/>
      <Tabs.Screen name='Statistik' options={{title: "spents"}}/>
    </Tabs>
  
  )
}
