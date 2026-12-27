import ProductDetailsCard from "@/components/Cards/ProductDetailsCard";
import { StopItem } from "@/services/tripService";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Screen displaying the list of products for a delivery stop
const ProductDetails = () => {
  const router = useRouter();
  const { productDetails } = useLocalSearchParams<{ productDetails: string }>();

  // Parse product items passed via route params
  const productDetailsList: StopItem[] = JSON.parse(productDetails as string);

  // Search bar rendered above the product list
  const searchComponent = (
    <>
      <View className="flex-row bg-white p-4 rounded-[14px] my-4 border-2 border-[#E3E6EB] items-center">
        <EvilIcons name="search" size={24} color="black" />

        <TextInput
          className="flex-1 ml-2 font-Poppins-Medium"
          placeholderTextColor="#000000"
          placeholder="Search Product"
        />
      </View>
    </>
  );
  return (
    <SafeAreaView className="flex-1 p-4" edges={["top", "left", "right"]}>
      {/* Top navigation bar */}
      <View className="flex-row items-center justify-center relative mb-2">
        <Pressable
          className="absolute left-0 bg-white p-2 rounded-full"
          onPress={() => router.back()}
        >
          <MaterialIcons name="arrow-back" size={24} color="black" />
        </Pressable>

        <Text className="text-xl font-Poppins-Medium">ABC Stores</Text>
      </View>

      {/* Product items list */}
      <FlatList
        ListHeaderComponent={searchComponent}
        showsVerticalScrollIndicator={false}
        data={productDetailsList}
        renderItem={({ index, item }) => (
          <ProductDetailsCard
            name={item.productName || ""}
            quantity={item.allocatedQty || 0}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default ProductDetails;
