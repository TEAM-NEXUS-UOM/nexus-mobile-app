import { Stack } from "expo-router";
import { ActivityIndicator,View } from "react-native";
import { useFonts } from "expo-font";


export default function RootLayout() {




  return (
    <Stack>
     
      <Stack.Screen name="welcomePage" options={{ headerShown: false }} />
      
      
     
    </Stack>
  );
}
