import React from 'react';
import { View, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Text } from '~/components/ui/text';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { openURL } from '~/lib/utils';
import A16Z from '~/lib/svg/a16z';
import GlobalHeader from '~/components/home/GlobalHeader';

const Settings = () => {
    const insets = useSafeAreaInsets();

    const generalLinks = [
        {
            title: 'DEVELOPER DOCS',
            desc: 'Read the Seismic book',
            url: 'https://docs.seismic.systems/',
        },
        {
            title: 'DM FOUNDER',
            desc: 'Message the founder on TG',
            url: 'https://t.me/lyronc',
        },
        {
            title: 'Blog',
            desc: 'See our latest writing',
            url: 'https://www.seismic.systems/blog',
        },
        {
            title: 'COMMUNITY DISCORD',
            desc: 'Talk to us directly',
            url: 'https://discord.gg/tuePPgyB',
        },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: '#f1efee' }}>
            <View className="px-4 z-10" style={{ paddingTop: insets.top }}>
                <GlobalHeader />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-4 py-6">

                <View className="bg-[#eae3db] rounded-2xl p-4 mb-4">
                    <Text className="text-base text-black mt-2">
                        This app is a global seismic monitor and information hub — built for the Seismic community
                    </Text>
                </View>


                <View className="space-y-3 mb-10">
                    {generalLinks.map((item, idx) => (
                        <TouchableOpacity key={idx} activeOpacity={0.7} onPress={() => openURL(item.url)}>
                            <View className="px-4 py-4 rounded-2xl flex-row items-center justify-between">
                                <View>
                                    <Text className="text-base font-semibold text-black ">{item.title}</Text>
                                    <Text className="text-xs text-gray-500 ">{item.desc}</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="#888" />
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                <View className="items-center mt-10 mb-6">
                    <Text className="text-xs text-gray-500 mb-3">Backed by</Text>
                    <View className="flex-row items-center justify-center space-x-6 bg-[#f1efee] px-4 py-2 rounded-full shadow-sm">
                        <View className="p-1">
                            <A16Z />
                        </View>
                        <Text className="text-gray-400 text-lg px-3">|</Text>
                        <Image
                            source={require('~/assets/seismic/polichain.png')}
                            style={{ width: 100, height: 40 }}
                            resizeMode="contain"
                        />
                    </View>
                </View>

            </ScrollView>
        </View>
    );
};

export default Settings;
