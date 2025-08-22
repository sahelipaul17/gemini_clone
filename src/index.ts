import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import promptSync from 'prompt-sync';

dotenv.config();

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error('ERROR: No API key found. Please set API_KEY in your .env file');
  process.exit(1);
}

const input = promptSync({ sigint: true });

async function main() {
  try {
    console.log('🧠 Initializing Gemini Chat...');

    const genAI = new GoogleGenerativeAI(apiKey as string);

    const model = genAI.getGenerativeModel({ 
      model: 'models/gemini-1.5-flash', 
      generationConfig: {}, 
      safetySettings: []    
    });

    const chat = model.startChat({
      systemInstruction: {
        role: 'user', 
        parts: [{ text: 'You are a helpful assistant.' }],
      }
    });

    while (true) {
      const prompt = input('You: ');

      if (prompt.trim().toLowerCase() === 'exit') {
        console.log('👋 Exiting chat. Goodbye!');
        break;
      }

      const result = await chat.sendMessage(prompt);
      const response = await result.response;
      const text = response.text();

      console.log(`Assistant: ${text}\n`);
    }

  } catch (error: any) {
    console.error('\n!!! ERROR OCCURRED !!!');
    if (error instanceof Error) {
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      if (error.stack) {
        console.error('\nStack trace:');
        console.error(error.stack);
      }
    } else {
      console.error('Unknown error occurred:', error);
    }
  }
}

main();
