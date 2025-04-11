import { View } from 'react-native';
import { Text } from '~/components/ui/text';
import React, { useEffect, useState, useRef } from 'react';

const scrambleText = (target: string, progress: number) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*';
  return target
    .split('')
    .map((char, i) => {
      if (i < progress) return char;
      return chars[Math.floor(Math.random() * chars.length)];
    })
    .join('');
};

const useLoopingScrambledText = (text: string, speed = 30, loopDelay = 3000) => {
  const [displayed, setDisplayed] = useState('');
  const progressRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const loopRef = useRef<NodeJS.Timeout | null>(null);

  const startScramble = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    progressRef.current = 0;

    intervalRef.current = setInterval(() => {
      progressRef.current += 1;
      setDisplayed(scrambleText(text, progressRef.current));

      if (progressRef.current >= text.length) {
        clearInterval(intervalRef.current!);
      }
    }, speed);
  };

  useEffect(() => {
    startScramble();
    loopRef.current = setInterval(() => {
      startScramble();
    }, loopDelay);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, [text, speed, loopDelay]);

  return displayed;
};

const Welcome = () => {
  const title_animated = useLoopingScrambledText('Seismic Alert', 40, 5000);

  return (
    <View className="px-4">
    <View className="bg-[#eae3db] rounded-2xl p-4 mt-8 z-10 w-[65%]">
      <View className="flex-row items-baseline flex-wrap">
        <Text className="text-base text-[#222222] font-bold">{title_animated}</Text>
      </View>
      <Text className="text-base text-[#444444] mt-1">Real-time earthquake alerts</Text>
      <Text className="text-base text-[#444444]">delivered to seismic community</Text>
      <Text className="text-base text-[#888888] mt-1">Stay safe. Stay informed.</Text>
    </View>
    </View>
  );
};

export default Welcome;
