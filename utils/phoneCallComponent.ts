import { Linking, Alert } from "react-native";

const makeACall = async (outletName: string, contactNumber: string) => {
  if(contactNumber=="Unknown"){
    alert("Contact number not valid or available");
    return;
  }
  const isSupported = await Linking.canOpenURL(`tel:${contactNumber}`);
  if (isSupported) {
    Alert.alert("Make a Call", `Do you want to call ${outletName}?`, [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Call",
        onPress: async () => await Linking.openURL(`tel:${contactNumber}`),
      },
    ]);
  } else {
    alert("Phone calls are not supported on this device");
  }
};

export default makeACall;
