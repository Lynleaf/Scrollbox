import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />

      <Drawer
        screenOptions={{
        drawerStyle: {
          width: 280,
          backgroundColor: "#111827",
        },
        drawerActiveTintColor: "#FFD54F",
        drawerInactiveTintColor: "#FFFFFF",
        headerTintColor: "#FFFFFF",
        headerStyle: {
          backgroundColor: "#111827",
        },
      }}
      >
        <Drawer.Screen
          name="index"
          options={{
            title: "home",
          }}
        />

        <Drawer.Screen
          name="boxes"
          options={{
            title: "boxes",
          }}
        />

        <Drawer.Screen
          name="settings"
          options={{
            title: "settings",
          }}
        />

        <Drawer.Screen
          name="boxes/[id]"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        
      </Drawer>
    </ThemeProvider>
  );
}