import { useState } from 'react';
import { Text, View } from 'react-native';

interface Props {
    name: string;
    quantity: number
}

// Card displaying a product's name and quantity
const ProductDetailsCard = ({ name, quantity }: Props) => {
    return (
        <View className='flex-row bg-white p-4 my-2 items-center rounded-[24px] justify-around border-2 border-[#E3E6EB]'>
            {/* Product name */}
            <View className='p-2 flex-1 items-left'>

                <Text className='font-Poppins-Medium '>
                    {name}
                </Text>
            </View>
            {/* Quantity badge */}
            <View className='mx-2 flex-row justify-center bg-[#F2F2F7] rounded-[14px] w-20'>

                <Text className='bg-[#F2F2F7] font-Poppins-Light text-xl py-3 mx-4 rounded-[5px]'>x {quantity}</Text>

            </View>

        </View>
    )
}

export default ProductDetailsCard