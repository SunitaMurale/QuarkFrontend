import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from './home';
import ProfileScreen from './profile';
import SettingsScreen from './settings';

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tabs
function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Drawer
export default function AppLayout() {
  return (
    <Drawer.Navigator initialRouteName="Tabs" screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="Tabs" component={Tabs} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
    </Drawer.Navigator>
  );
}
