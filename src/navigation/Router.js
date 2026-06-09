import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// IMPORT SCREEN (PASTIKAN PATH BENAR!)
import Home from "../components/Home";
import History from "../components/History";
import Profile from "../components/Profile";
import Foodreview from "../components/Foodreview";

const Tab = createBottomTabNavigator();

export default function Router() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Review" component={Foodreview} />
      <Tab.Screen name="History" component={History} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}