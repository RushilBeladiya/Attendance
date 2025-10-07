import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AttendanceScreen from "./attendance";
import HomeScreen from "./home";
import ProfileScreen from "./profile";
import UsersScreen from "./users";

const Tab = createBottomTabNavigator();

export default function TabLayout() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Attendance" component={AttendanceScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Users" component={UsersScreen} />
    </Tab.Navigator>
  );
}
