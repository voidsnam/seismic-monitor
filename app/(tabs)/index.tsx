import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  RefreshControl,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeRightImages from '~/components/home/RightImages';
import LatestEarthQuake from '~/components/home/LatestEarthQuake';
import { fetchLatestEarthquake } from '~/lib/utils';
import Welcome from '~/components/home/Welcome';
import GlobalHeader from '~/components/home/GlobalHeader';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [earthquakes, setEarthquakes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await fetchLatestEarthquake();
      setEarthquakes(data.features || []);
    } catch (error) {
      console.error('Failed to fetch earthquakes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchData().finally(() => setRefreshing(false));
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#f1efee' }}>
      <View className="px-4 z-10" style={{ paddingTop: insets.top }}>
        <GlobalHeader />
      </View>

      <ScrollView
      showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#333333']}
            tintColor="#333333"
          />
        }
      >
        <View className="absolute top-0 right-0 left-0 z-0">
          <HomeRightImages />
        </View>

        <Welcome />
        <LatestEarthQuake
          loading={loading}
          data={earthquakes}
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      </ScrollView>
    </View>
  );
}
