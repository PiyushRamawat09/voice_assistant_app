import { View, Text, Image } from 'react-native';
import React from 'react';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../utils/dimensions';

const Features = () => {
  return (
    <View className="space-y-4" style = {{
      height: verticalScale(540),
    }}>

      <Text
        className="text-gray-700 font-semibold"
        style={{
          fontSize: moderateScale(24),
        }}
      >
        Features
      </Text>

      <View className="bg-emerald-200 p-4 rounded-xl space-y-2 mt-5">
        <View className="flex-row items-center space-x-1">
          <Image
            source={require('../../assets/images/jarvis.jpg')}
            style={{
              width: horizontalScale(40),
              height: horizontalScale(40),
            }}
            className="rounded-lg"
          />
          <Text
            style={{
              fontSize: moderateScale(20),
            }}
            className="font-medium text-gray-700 ml-3"
          >
            JARVIS
          </Text>
        </View>

        <Text
          style={{
            fontSize: moderateScale(15),
          }}
          className="font-medium text-gray-600 mt-2 tracking-wider leading-6"
        >
          Jarvis can provide you with instant and knowledgeable response, assist
          you with creative ideas on a wide range of topics.
        </Text>
      </View>

      {/* ----------------------------------- */}

      <View className="bg-purple-200 p-4 rounded-xl space-y-2 mt-5">
        <View className="flex-row items-center space-x-1">
          <Image
            source={require('../../assets/images/jarvis.jpg')}
            style={{
              width: horizontalScale(40),
              height: horizontalScale(40),
            }}
            className="rounded-lg"
          />
          <Text
            style={{
              fontSize: moderateScale(20),
            }}
            className="font-medium text-gray-700 ml-3"
          >
            DALL-E
          </Text>
        </View>

        <Text
          style={{
            fontSize: moderateScale(15),
          }}
          className="font-medium text-gray-600 mt-2 tracking-wider leading-6"
        >
          Jarvis can provide you with instant and knowledgeable response, assist
          you with creative ideas on a wide range of topics.
        </Text>
      </View>

      {/* ------------------------------- */}

      <View className="bg-cyan-200 p-4 rounded-xl space-y-2 mt-5">
        <View className="flex-row items-center space-x-1">
          <Image
            source={require('../../assets/images/jarvis.jpg')}
            style={{
              width: horizontalScale(40),
              height: horizontalScale(40),
            }}
            className="rounded-lg"
          />
          <Text
            style={{
              fontSize: moderateScale(20),
            }}
            className="font-medium text-gray-700 ml-3"
          >
            Smart AI
          </Text>
        </View>

        <Text
          style={{
            fontSize: moderateScale(15),
          }}
          className="font-medium text-gray-600 mt-2 tracking-wider leading-6"
        >
          A powerful voice assistant with the abilities of chatGPT and Dall-E, providing you the best of both worlds.
        </Text>
      </View>

      {/* -------------------------------- */}
      
    </View>
  );
};

export default Features;
