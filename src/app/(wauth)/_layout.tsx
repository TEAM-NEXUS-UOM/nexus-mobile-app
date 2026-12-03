import { Stack } from "expo-router";
import { ActivityIndicator,View } from "react-native";
import { useFonts } from "expo-font";


export default function RootLayout() {




  return (
    <Stack>
     
      <Stack.Screen name="welcomePage" options={{ headerShown: false }} />
      <Stack.Screen name="loginscreen" options={{ headerShown: false }} />
      <Stack.Screen name="signupscreen" options={{ headerShown: false }} />
      <Stack.Screen name="forgotPassword" options={{ headerShown: false }} />
      
      
     
    </Stack>
  );
}
