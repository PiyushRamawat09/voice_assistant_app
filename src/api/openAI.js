import axios from 'axios';
import { apiKey, apiKeyDalee } from '../constants';

//const chatGptEndPoint = 'https://api.openai.com/v1/chat/completions';

const dalleEndpoint = 'https://api.openai.com/v1/images/generations';

const geminiEndPoint =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
});

const apiClientDalle = axios.create({
  headers: {
    "Authorization": `Bearer ${apiKeyDalee}`,
    'Content-Type': 'application/json'
  },
});

export const apiCall = async (prompt, messages) => {
  try {
    const response = await apiClient.post(`${geminiEndPoint}?key=${apiKey}`, {
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `Does this message wants to generate an AI picture, image, art or anything ? ${prompt}. Simply answer with yes or no`,
            },
          ],
        },
      ],
    });

    console.log(
      'data ',
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text,
    );

    let isArt = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (isArt?.toLowerCase() === 'yes') {
      console.log('Dalle API CAlled');
      //return dalleAPI(prompt, messages || []);
    } else {
      console.log('Gemini API Called ');
      return geminiAPiCall(prompt, messages || []);
    }
  } catch (err) {
    console.log('error : ', err);
    return Promise.resolve({ success: false, msg: err.message });
  }
};

const geminiAPiCall = async (prompt, messages) => {
  try {
    const response = await apiClient.post(`${geminiEndPoint}?key=${apiKey}`, {
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    });

    let answer = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    console.log("gemini api mes arr ", messages);

     const updatedMessages = [
      ...messages,
      {
        role: 'assistant',
        content: answer.trim(),
      },
    ];

    return Promise.resolve({ success: true, data: updatedMessages });
  } catch (err) {
    console.log('error : ', err);
    return Promise.resolve({ success: false, msg: err.message });
  }
};

const dalleAPI = async (prompt, messages) => {
  try {
    const response = await apiClientDalle.post(`${dalleEndpoint}`, {
      prompt,
      n : 1,
      size : '512x512'
    });

    let url = response?.data?.data[0]?.url;

    console.log('got url of the image ', url);

    messages.push({
      role: 'assistant',
      content: url,
    });

    return Promise.resolve({ success: true, data: messages });

  } catch (err) {
    console.log('error : ', err);
    return Promise.resolve({ success: false, msg: err.message });
  }
};
