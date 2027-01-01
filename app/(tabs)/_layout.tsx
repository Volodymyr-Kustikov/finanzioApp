import { Tabs } from 'expo-router';
import React from 'react';
import { MyTabBar } from '../components/TabBar';



export default function TabLayout() {
  return(

    <Tabs tabBar={props => < MyTabBar {...props} />}>
      <Tabs.Screen name='Camera' options={{title: "Ai photo"}}/>
      <Tabs.Screen name='Statistik' options={{title: "spents"}}/>
      <Tabs.Screen name='Subscription' options={{title: "profile"}}/>

    </Tabs>
  
  )
}
