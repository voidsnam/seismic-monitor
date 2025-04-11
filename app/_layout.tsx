import { Stack } from 'expo-router/stack';
import SeismicLayout from '~/components/home/SeismicLayout';

export default function Layout() {
  return (
    <SeismicLayout>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      </SeismicLayout>
  );
}
