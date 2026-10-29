import React from "react";
import {
  Alert,
  Animated,
  StyleSheet,
  TouchableOpacity,
  View,
  ImageBackground,
} from "react-native";
import { CurvedBottomBarExpo } from "react-native-curved-bottom-bar";
import Ionicons from "@expo/vector-icons/Ionicons";
import { NavigationContainer } from "@react-navigation/native";
import ValueScreen from "./src/screens/ValueScreen";
import RepairScreen from "./src/screens/RepairScreen";
import ShopScreen from "./src/screens/ShopScreen";
import UploadScreen from "./src/screens/UploadScreen";
import SellScreen from "./src/screens/SellScreen";
export default function App() {
  const _renderIcon = (routeName, selectedTab) => {
    let icon = "";

    switch (routeName) {
      case "Repair":
        icon = "hammer-outline";
        break;
      case "Sell":
        icon = "trash-outline";
        break;
      case "Shop":
        icon = "card-outline";
        break;
      case "Value Your Device":
        icon = "pricetag-outline";
        break;
      case "Repairs Near Me":
        icon = "hammer-outline";
        break;
    }

    return (
      <Ionicons
        name={icon}
        size={25}
        color={routeName === selectedTab ? "black" : "gray"}
      />
    );
  };
  const renderTabBar = ({ routeName, selectedTab, navigate }) => {
    return (
      <TouchableOpacity
        onPress={() => navigate(routeName)}
        style={styles.tabbarItem}
      >
        {_renderIcon(routeName, selectedTab)}
      </TouchableOpacity>
    );
  };

  return (
    <NavigationContainer>
      <CurvedBottomBarExpo.Navigator
        type="DOWN"
        style={styles.bottomBar}
        shadowStyle={styles.shadow}
        height={55}
        circleWidth={50}
        bgColor="white"
        initialRouteName="Value Your Device"
        borderTopLeftRight
        renderCircle={({ selectedTab, navigate }) => (
          <Animated.View style={styles.btnCircleUp}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigate("Upload")}
            >
              <Ionicons name={"add-outline"} color="gray" size={25} />
            </TouchableOpacity>
          </Animated.View>
        )}
        tabBar={renderTabBar}
      >
        <CurvedBottomBarExpo.Screen
          name="Repairs Near Me"
          position="RIGHT"
          component={RepairScreen}
        />

        <CurvedBottomBarExpo.Screen
          name="Value Your Device"
          component={ValueScreen}
          position="RIGHT"
        />
        <CurvedBottomBarExpo.Screen
          name="Shop"
          component={ShopScreen}
          position="LEFT"
        />
        <CurvedBottomBarExpo.Screen
          name="Sell"
          component={SellScreen}
          position="LEFT"
        />
        <CurvedBottomBarExpo.Screen
          name="Upload"
          component={UploadScreen}
        />
      </CurvedBottomBarExpo.Navigator>
    </NavigationContainer>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  shadow: {
    shadowColor: "#DDDDDD",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 5,
  },
  button: {
    flex: 2,
    justifyContent: "center",
  },
  bottomBar: {},
  btnCircleUp: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E8E8E8",
    bottom: 30,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 1,
  },
  imgCircle: {
    width: 30,
    height: 30,
    tintColor: "gray",
  },
  tabbarItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  img: {
    width: 30,
    height: 30,
  },
  screen1: {
    flex: 1,
    backgroundColor: "#BFEFFF",
  },
  screen2: {
    flex: 1,
    backgroundColor: "#FFEBCD",
  },
});
