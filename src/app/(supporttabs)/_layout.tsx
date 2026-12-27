import { Stack } from "expo-router";
import { ActivityIndicator,View } from "react-native";
import { useFonts } from "expo-font";


export default function SupportLayout() {




  return (
    <Stack>
     
      <Stack.Screen name="ActiveDeliveryDetails" options={{ headerShown: false }} />
      <Stack.Screen name="ActivePickupDetails" options={{ headerShown: false }} />
      <Stack.Screen name="ProductDetails" options={{ headerShown: false }} />
      <Stack.Screen name="ViewOngoingRoute" options={{ headerShown: false }} />
      <Stack.Screen name="DeliveryCheckList" options={{ headerShown: false }} />
      <Stack.Screen name="RecordNextDetails" options={{ headerShown: false }} />
      <Stack.Screen name="PickupChecklist" options={{ headerShown: false }} />
      <Stack.Screen name="ReportIssue" options={{ headerShown: false }} />
      <Stack.Screen name="FileAComplaint" options={{ headerShown: false }} />
      <Stack.Screen name="ViewLocations" options={{ headerShown: false }} />
      
     
    </Stack>
  );
}
