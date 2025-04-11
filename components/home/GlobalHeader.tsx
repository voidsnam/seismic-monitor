import { View, TouchableOpacity } from 'react-native'
import { Text } from '~/components/ui/text'
import FontAwesome6 from '@expo/vector-icons/FontAwesome6'
import Seismic from '~/lib/svg/Seismic'
import React from 'react'
import { openURL } from '~/lib/utils'

const GlobalHeader = () => {
    return (
        <View className="flex-row justify-between items-center">
            <View className="flex-row items-center space-x-2">
                <Seismic />
                <View className="flex-row items-end ml-2">
                    <Text className="text-2xl font-bold text-[#222]">Seismic</Text>
                    <Text className="text-sm font-semibold text-[#555] ml-1 mb-1">Monitor</Text>
                </View>
            </View>
            <TouchableOpacity onPress={() => openURL('https://discord.gg/tuePPgyB')}>
                <FontAwesome6 name="discord" size={20} color="#333333" />
            </TouchableOpacity>
        </View>
    )
}

export default GlobalHeader