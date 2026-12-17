
import { Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { useFonts } from "expo-font";
import "../../global.css";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AuthProvider, AuthContext } from "@/context/AuthContext";
import { useContext,useEffect } from "react";



function RootNavigator() {
  const auth = useContext(AuthContext);
  // loading screen
  if (!auth || auth.isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#2A44D4" />
      </View>
    );
  }

  useEffect(() => {
    console.log("Device time:", new Date().toString());
    console.log("UTC time:", new Date().toISOString());
  
    console.log(
      "Sri Lanka time:",
      new Date().toLocaleString("en-GB", {
        timeZone: "Asia/Colombo",
        hour12: false,
      })
    );
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>

      {/* Protected application screens */}
      <Stack.Protected guard={auth.isAuthenticated}>
        <Stack.Screen name="(maintabs)" />
        <Stack.Screen name="(supporttabs)" />
      </Stack.Protected>

      {/* Authentication screens */}
      <Stack.Protected guard={!auth.isAuthenticated}>
        <Stack.Screen name="(wauth)" />
      </Stack.Protected>

    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Google-sans": require("../../assets/fonts/GoogleSans.ttf"),
    "GoogleSans": require("../../assets/fonts/GoogleSans.ttf"),
    "Poppins-Black": require("../../assets/fonts/Poppins-Black.ttf"),
    "Poppins-BlackItalic": require("../../assets/fonts/Poppins-BlackItalic.ttf"),
    "Poppins-Bold": require("../../assets/fonts/Poppins-Bold.ttf"),
    "Poppins-BoldItalic": require("../../assets/fonts/Poppins-BoldItalic.ttf"),
    "Poppins-ExtraBold": require("../../assets/fonts/Poppins-ExtraBold.ttf"),
    "Poppins-ExtraBoldItalic": require("../../assets/fonts/Poppins-ExtraBoldItalic.ttf"),
    "Poppins-ExtraLight": require("../../assets/fonts/Poppins-ExtraLight.ttf"),
    "Poppins-ExtraLightItalic": require("../../assets/fonts/Poppins-ExtraLightItalic.ttf"),
    "Poppins-Italic": require("../../assets/fonts/Poppins-Italic.ttf"),
    "Poppins-Light": require("../../assets/fonts/Poppins-Light.ttf"),
    "Poppins-LightItalic": require("../../assets/fonts/Poppins-LightItalic.ttf"),
    "Poppins-Medium": require("../../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-MediumItalic": require("../../assets/fonts/Poppins-MediumItalic.ttf"),
    "Poppins-Regular": require("../../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-SemiBold": require("../../assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-SemiBoldItalic": require("../../assets/fonts/Poppins-SemiBoldItalic.ttf"),
    "Poppins-Thin": require("../../assets/fonts/Poppins-Thin.ttf"),
    "Poppins-ThinItalic": require("../../assets/fonts/Poppins-ThinItalic.ttf"),
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#2A44D4" />
      </View>
    );
  }

  return (
    <AuthProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <RootNavigator />
      </GestureHandlerRootView>
    </AuthProvider>
  );
}
