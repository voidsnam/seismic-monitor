import React from 'react';
import { View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Text } from '~/components/ui/text';
import { Card } from '~/components/ui/card';
import Ionicons from '@expo/vector-icons/Ionicons';

interface EarthquakeFeature {
    id: string;
    properties: {
        mag: number;
        place: string;
        time: number;
    };
    geometry: {
        coordinates: [number, number, number];
    };
}

interface LatestEarthQuakeProps {
    loading: boolean;
    data: EarthquakeFeature[];
    refreshing: boolean;
    onRefresh: () => void;
}

const LatestEarthQuake: React.FC<LatestEarthQuakeProps> = ({
    loading,
    data,
    refreshing,
}) => {
    const earthquakes = data ?? [];
    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        return (
            date
                .toLocaleString('en-GB', {
                    timeZone: 'Asia/Jakarta',
                    hour12: false,
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                })
                .replace(',', '') + ' (UTC+07:00)'
        );
    };

    return (
        <View className="px-4 mt-10 z-10 space-y-4">
            <View className="flex-row items-center mb-2">
                <Ionicons name="map-sharp" size={20} color="#222" />
                <View className="flex-row items-center ml-2">
                    <Text className="text-lg font-bold text-[#222]">Latest Earthquake </Text>
                    <Text className="text-xs text-[#666] mt-[2px]">( {earthquakes.length} earthquakes )</Text>
                </View>
            </View>


            {(loading || refreshing) &&  (
                <View className="items-center mt-6">
                    <ActivityIndicator size="small" color="#333" />
                </View>
            )}

            {!loading && !refreshing && earthquakes.length === 0 && (
                <View className="items-center mt-6">
                    <Text className="text-sm text-[#777]">No earthquake data available.</Text>
                </View>
            )}

            {!loading && !refreshing && earthquakes.map((item, index) => {
                const { mag, place, time } = item.properties;
                const depth = item.geometry.coordinates?.[2]?.toFixed(1) ?? 'N/A';

                return (
                    <TouchableOpacity key={item.id || index.toString()} activeOpacity={0.6}>
                        <Card className="bg-[#eae3db] p-4 mt-2 rounded-lg border border-[#eae3db] shadow-xs">
                            <View className="flex-row items-start">
                                <View className="w-[20%] items-center">
                                    <Text className="text-2xl font-bold text-[#222]">{mag.toFixed(1)}</Text>
                                    <Text className="text-xs text-[#666]">Mag</Text>
                                </View>
                                <View className="w-[80%]">
                                    <Text
                                        className="text-base font-bold text-[#222]"
                                        numberOfLines={1}
                                        ellipsizeMode="tail"
                                    >
                                        {place}
                                    </Text>
                                    <Text className="text-sm text-[#444] mt-1">
                                        {formatDate(time)}   {depth} km
                                    </Text>
                                </View>
                            </View>
                        </Card>
                    </TouchableOpacity>

                );
            })}
        </View>
    );
};

export default LatestEarthQuake;
