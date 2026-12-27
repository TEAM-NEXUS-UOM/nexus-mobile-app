
import { AuthContext } from '@/context/AuthContext';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useContext } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';

const Header_V2 = () => {
  const today = new Date();
  const authContext = useContext(AuthContext)

  const hour = today.getHours();

  let greeting;

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }
  return (
    <View className='flex-row justify-between items-center m-1 p-3 rounded-[15px] bg-white/20'>
      <View>
        <Text className='font-Poppins-Regular font-bold text-md text-white'>
          {greeting}
        </Text>
        <Text className='font-Poppins-Medium font-bold text-2xl text-white'>
          Hello Eranjana
        </Text>
      </View>
      <Pressable onPress={() => {
        Alert.alert(
          "Do you want to log-out",
          "",
          [
            {
              text: "Cancel",
              style: "cancel",
            },
            {
              text: "Yes",
              onPress: () =>
                authContext?.logout(),
            },
          ]
        );
      }}>
        <AntDesign name="logout" size={24} color="white" />
      </Pressable>


    </View>
  )
}

export default Header_V2