import {
  View,
  Image,
  Text,
  ScrollView,
  TouchableOpacity,
  PermissionsAndroid,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../utils/dimensions';
import Features from '../components/Features';
//import { dummyMessagse } from '../constants';

import Voice from '@react-native-voice/voice';
import { apiCall } from '../api/openAI';
import Tts from 'react-native-tts';

const HomeScreen = () => {
  const [messages, setMessages] = useState([]);
  const [recording, setRecording] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const [result, setResult] = useState('');

  const [loading, setLoading] = useState(false);

  const scrollRef = useRef();

  const speechStartHandler = e => {
    console.log('Speech start handler');
  };

  const speechEndHandler = e => {
    setRecording(false);
    console.log('Speech end handler', e);
  };

  const speechResultsHandlers = e => {
    console.log('Voice Event: ', e);
    const text = e.value[0];
    setResult(text);
    fetchResponse(text);
  };

  const speechErrorHandlers = e => {
    console.log('Speech error handler: ', e);
  };

  const clearMessages = () => {
    setMessages([]);
    Tts.stop();
     setSpeaking(false);
  };

  const stopSpeaking = () => {
    Tts.stop();
    setSpeaking(false);
  };

  const startRecording = async e => {
    const hasPermission = await requestPermission();
    if (!hasPermission) {
      console.warn('Microphone permission denied');
      return;
    }

    setRecording(true);
    Tts.stop();
    console.log('Voice object: ', Voice);
    try {
      await Voice.start('en-US');
    } catch (error) {
      console.log('error ', error);
    }
  };

  const stopRecording = async e => {
    try {
      await Voice.stop();
      setRecording(false);

      // Fetch response
      fetchResponse(result);
    } catch (error) {
      console.log('error ', error);
    }
  };

  const requestPermission = async () => {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      {
        title: 'Microphone Permission',
        message: 'App needs access to your microphone to record your voice.',
        buttonPositive: 'OK',
      },
    );

    return granted === PermissionsAndroid.RESULTS.GRANTED;
  };

  const fetchResponse = text => {
    if (text.trim().length === 0) return;
    setMessages(prevMessages => {
      const newMessages = [
        ...prevMessages,
        {
          role: 'user',
          content: text.trim(),
        },
      ];

      updateScrollView();
      setLoading(true);
      apiCall(text.trim(), newMessages).then(res => {
        console.log('Got API data: ', res.data);

        setLoading(false);

        if (res?.success) {
          setMessages(res.data);
          updateScrollView();
          setResult('');
          startTextToSpeech(res.data[res.data.length - 1]);
        } else {
          Alert.alert('Error: ', res.msg);
        }
      });

      return newMessages;
    });
  };

  const startTextToSpeech = message => {
    if (!message?.content?.includes('https')) {
      if (Platform.OS === 'ios') {
        setSpeaking(true)
        Tts.speak(message.content, {
          iosVoiceId: 'com.apple.ttsbundle.Moira-compact',
          rate: 0.5,
        });
      } else {
        setSpeaking(true)
        Tts.speak(message.content, {
          androidParams: {
            KEY_PARAM_PAN: -1,
            KEY_PARAM_VOLUME: 0.8,
            KEY_PARAM_STREAM: 'STREAM_MUSIC',
          },
        });
      }
    }
  };

  const updateScrollView = () => {
    setTimeout(() => {
      scrollRef?.current?.scrollToEnd({ animated: true });
    }, 200);
  };

  useEffect(() => {
    // Voice handlers events

    Voice.onSpeechStart = speechStartHandler;
    Voice.onSpeechEnd = speechEndHandler;
    Voice.onSpeechResults = speechResultsHandlers;
    Voice.onSpeechError = speechErrorHandlers;

    // Tts handlers

    Tts.addEventListener('tts-start', event => console.log('start', event));
    Tts.addEventListener('tts-progress', event =>
      console.log('progress', event),
    );
    Tts.addEventListener('tts-finish', event => console.log('finish', event));
    Tts.addEventListener('tts-cancel', event => console.log('cancel', event));

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  return (
    <View className="flex-1 flex bg-white px-5">
      <View className="flex-row justify-center mt-6">
        <Image
          source={require('../../assets/images/bot.png')}
          style={{
            width: horizontalScale(120),
            height: horizontalScale(120),
          }}
        />
      </View>

      {/* features || messages */}

      {messages.length > 0 ? (
        <View
          style={{
            height: verticalScale(540),
          }}
          className="space-y-2"
        >
          <Text
            className="text-gray-700 font-semibold"
            style={{
              fontSize: moderateScale(22),
            }}
          >
            Assistant
          </Text>

          <View
            style={{
              height: verticalScale(465),
            }}
            className="bg-neutral-200 rounded-3xl p-4 mt-4"
          >
            <ScrollView
              bounces={false}
              ref={scrollRef}
              className="sace-y-4"
              showsVerticalScrollIndicator={false}
            >
              {messages.map((message, index) => {
                if (message.role === 'assistant') {
                  if (message?.content?.includes('https')) {
                    //it's an ai image

                    return (
                      <View
                        key={index.toString()}
                        className="flex-row justify-start mt-4"
                      >
                        <View className="p-2 flex rounded-2xl bg-emerald-100 rounded-tl-none">
                          <Image
                            source={{ uri: message.contnet }}
                            className="rounded-2xl"
                            //resizeMode="contain"
                            style={{
                              width: horizontalScale(200),
                              height: horizontalScale(200),
                            }}
                          />
                        </View>
                      </View>
                    );
                  } else {
                    //text response

                    return (
                      <View
                        key={index.toString()}
                        className="flex-row justify-start mt-4"
                      >
                        <View
                          style={{
                            width: horizontalScale(300),
                          }}
                          className="bg-emerald-100 rounded-xl p-3 rounded-tl-none"
                        >
                          <Text className="text-gray-600 font-semibold">
                            {message.content}
                          </Text>
                        </View>
                      </View>
                    );
                  }
                } else {
                  //user input

                  return (
                    <View
                      key={index.toString()}
                      className="flex-row justify-end mt-4"
                    >
                      <View
                        style={{
                          width: horizontalScale(300),
                        }}
                        className="bg-white rounded-xl p-3 rounded-tr-none"
                      >
                        <Text className="text-gray-600 font-semibold">
                          {message.content}
                        </Text>
                      </View>
                    </View>
                  );
                }
              })}
            </ScrollView>
          </View>
        </View>
      ) : (
        <Features />
      )}

      {/* recording, clear and stop buttons */}

      <View className="flex justify-center items-center">
        {loading ? (
          <View className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 mt-12">
            <ActivityIndicator size={moderateScale(50)} color="#34D399" />
          </View>
        ) : recording ? (
          <TouchableOpacity activeOpacity={0.8} onPress={stopRecording}>
            {/* recording stop button */}
            <Image
              style={{
                width: horizontalScale(75),
                height: horizontalScale(75),
              }}
              source={require('../../assets/images/redMicroPhone.png')}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity activeOpacity={0.8} onPress={startRecording}>
            {/* Recording start button */}
            <Image
              style={{
                width: horizontalScale(75),
                height: horizontalScale(75),
              }}
              source={require('../../assets/images/greenMicroPhone.png')}
            />
          </TouchableOpacity>
        )}

        {speaking && !loading && (
          <TouchableOpacity
            onPress={stopSpeaking}
            activeOpacity={0.8}
            className="bg-red-400 rounded-full p-2.5 absolute left-10"
          >
            <Text
              style={{
                fontSize: moderateScale(14),
              }}
              className="text-white font-manrope font-semibold"
            >
              Stop
            </Text>
          </TouchableOpacity>
        )}

        {messages.length > 0 && !loading && (
          <TouchableOpacity
            onPress={clearMessages}
            activeOpacity={0.8}
            className="bg-neutral-400 rounded-full p-2.5 absolute right-10"
          >
            <Text
              style={{
                fontSize: moderateScale(14),
              }}
              className="text-white font-manrope font-semibold"
            >
              Clear
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default HomeScreen;
