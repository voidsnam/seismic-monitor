import { Link, Stack } from 'expo-router';
import { View } from 'react-native';
import { Text } from '~/components/ui/text';
import GlobalHeader from '~/components/home/GlobalHeader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NotFoundScreen() {
  const insets = useSafeAreaInsets();

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          contentStyle: { backgroundColor: '#f1efee' },
        }}
      />
      <View style={{ flex: 1, backgroundColor: '#f1efee' }}>
        <View className="px-4 z-10" style={{ paddingTop: insets.top }}>
          <GlobalHeader />
        </View>

        <View className="flex-1 items-center justify-center px-4 -mt-16">
          <Text className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</Text>
          <Text className="text-base text-gray-600 mb-6 text-center">
            The page you're looking for doesn't exist.
          </Text>

          <Link href="/" className="bg-[#333] px-6 py-3 rounded-full">
            <Text className="text-white font-medium">Back to Home</Text>
          </Link>
        </View>
      </View>
    </>
  );
}
