import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { horizontalScale, moderateScale } from '../utils/dimensions';
import { useNavigation } from '@react-navigation/native';

const WelcomeScreen = () => {
  const navigation = useNavigation();
  return (
    <View className="flex-1 flex justify-around bg-white">
      <View className="space-y-2">
        <Text
          style={{
            fontSize: moderateScale(40),
          }}
          className="text-center font-bold text-gray-700"
        >
          Jarvis
        </Text>
        <Text
          style={{
            fontSize: moderateScale(15),
          }}
          className="mt-2 text-center tracking-wider font-semibold text-gray-600"
        >
          The Future is here, powered by AI.
        </Text>
      </View>

      <View className="flex-row justify-center">
        <Image
          source={require('../../assets/images/bot.png')}
          style={{
            width: horizontalScale(250),
            height: horizontalScale(250),
          }}
        />
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Home')}
        className="bg-emerald-600 mx-5 p-4 rounded-2xl"
      >
        <Text
          style={{
            fontSize: moderateScale(20),
          }}
          className="text-center font-bold text-white"
        >
          Get Started
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default WelcomeScreen;
