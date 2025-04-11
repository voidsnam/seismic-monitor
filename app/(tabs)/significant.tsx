import React, { useEffect, useState, useCallback } from 'react';
import {
    View,
    TouchableOpacity,
    FlatList,
    ActivityIndicator,
    RefreshControl,
} from 'react-native';
import { Text } from '~/components/ui/text';
import { Input } from '~/components/ui/input';
import { Card } from '~/components/ui/card';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { fetchEarthquakeByYear } from '~/lib/utils';
import GlobalHeader from '~/components/home/GlobalHeader';

const ITEMS_PER_PAGE = 20;

const Significant = () => {
    const insets = useSafeAreaInsets();
    const [value, setValue] = useState('2025');
    const [fullData, setFullData] = useState<any[]>([]);
    const [earthquakes, setEarthquakes] = useState<any[]>([]);
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [searhIconLoading, setSearchIconLoading] = useState(false);

    const loadEarthquakes = async (year: string) => {
        setLoading(true);

        try {
            const data = await fetchEarthquakeByYear(Number(year));
            const result = data || [];
            setFullData(result);
            setEarthquakes(result.slice(0, ITEMS_PER_PAGE));
            setVisibleCount(ITEMS_PER_PAGE);
        } catch (error) {
            console.error('Failed to fetch earthquakes', error);
            setFullData([]);
            setEarthquakes([]);
        } finally {
            setLoading(false);
            setSearchIconLoading(false);
        }
    };

    const handleSearch = () => {
        setSearchIconLoading(true);
        if (value) loadEarthquakes(value);
    };

    const loadMore = () => {
        if (visibleCount >= fullData.length) return;
        const nextCount = visibleCount + ITEMS_PER_PAGE;
        setEarthquakes(fullData.slice(0, nextCount));
        setVisibleCount(nextCount);
    };

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setValue('');
        loadEarthquakes(value).finally(() => setRefreshing(false));
    }, [value]);

    useEffect(() => {
        loadEarthquakes('2025');
    }, []);

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        return (
            date.toLocaleString('en-GB', {
                timeZone: 'Asia/Jakarta',
                hour12: false,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
            }).replace(',', '') + ' (UTC+07:00)'
        );
    };

    const renderItem = ({ item }: { item: any }) => {
        const { mag, place, time } = item.properties;
        const depth = item.geometry.coordinates?.[2]?.toFixed(1) ?? 'N/A';

        return (
            <TouchableOpacity key={item.id} activeOpacity={0.6}>
                <Card className="bg-[#eae3db] p-4 mt-2 rounded-lg border border-[#eae3db] shadow-xs">
                    <View className="flex-row items-start">
                        <View className="w-[20%] items-center">
                            <Text className="text-2xl font-bold text-[#222]">{mag.toFixed(1)}</Text>
                            <Text className="text-xs text-[#666]">Mag</Text>
                        </View>
                        <View className="w-[80%]">
                            <Text className="text-base font-bold text-[#222]" numberOfLines={1} ellipsizeMode="tail">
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
    };


    return (
        <View style={{ flex: 1, backgroundColor: '#f1efee' }}>
            <View className="px-4 z-10" style={{ paddingTop: insets.top }}>
                <GlobalHeader />
            </View>

            {loading && earthquakes.length === 0 ? (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#444" />
                    <Text className="mt-2 text-[#666]">Loading earthquakes...</Text>
                </View>
            ) : (
                <FlatList
                    data={earthquakes}
                    keyExtractor={(item, index) => item.id || index.toString()}
                    renderItem={renderItem}
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.5}
                    showsVerticalScrollIndicator={false}
                    ListHeaderComponent={
                        <View>
                            <View className="bg-[#eae3db] rounded-2xl p-4 mt-8 z-10">
                                <Text className="text-base text-[#222222] font-bold">
                                    What makes an earthquake "significant"?
                                </Text>
                                <Text className="text-base text-[#444444] mt-1">
                                    They are determined by a combination of magnitude, number of Did You Feel It responses, and PAGER alert level.
                                </Text>
                            </View>

                            <View className="mt-4 relative">
                                <TouchableOpacity
                                    onPress={handleSearch}
                                    style={{
                                        position: 'absolute',
                                        right: 8,
                                        top: 3,
                                        zIndex: 1,
                                        borderRadius: 50,
                                        padding: 8,
                                    }}
                                >
                                    {searhIconLoading ? (
                                        <ActivityIndicator color="#333" size="small" />
                                    ) : (
                                        <Feather name="search" size={18} color="#333" />
                                    )}
                                </TouchableOpacity>
                                <Input
                                    value={value}
                                    readOnly={searhIconLoading}
                                    onChangeText={setValue}
                                    placeholder="Enter a year from 1900 to 2025"
                                    returnKeyType="search"
                                    className="bg-[#eae3db] pr-20 text-[#333]"
                                />
                            </View>

                            <View className="px-1 mt-6 z-10">
                                <View className="flex-row items-center mb-2">
                                    <Ionicons name="map-sharp" size={20} color="#222" />
                                    <View className="flex-row items-center ml-2">
                                        <Text className="text-lg font-bold text-[#222]">Significant Earthquake </Text>
                                        <Text className="text-xs text-[#666] mt-[2px]">
                                            ({' '}{fullData.length} earthquakes )
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    }
                    ListFooterComponent={
                        visibleCount < fullData.length ? (
                            <View className="my-4 items-center">
                                <ActivityIndicator color="#444" />
                            </View>
                        ) : null
                    }
                    ListEmptyComponent={() =>
                        (!loading && earthquakes.length === 0) && (
                            <View className="items-center mt-6">
                                <Text className="text-sm text-[#777]">No earthquake data available.</Text>
                            </View>
                        )
                    }
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#333" />
                    }
                    contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 16 }}
                />
            )}

        </View>
    );
};

export default Significant;
