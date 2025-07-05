import { Handler } from '@netlify/functions';

// This is a placeholder build file for Netlify Functions
export const handler: Handler = async (event, context) => {
  return {
    statusCode: 200,
    body: JSON.stringify({ message: 'Build successful' }),
  };
};
