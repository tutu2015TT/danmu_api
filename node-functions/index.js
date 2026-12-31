import { handleRequestWithTrace } from '../danmu_api/worker.js';

export const onRequest = async (context) => {
  const { request, env } = context;
  const baseUrl = 'https://localhost';
  console.log('Request URL:', request.url);
  console.log('Request Headers:', request.headers);
  let fullUrl;
  try {
    const parsed = new URL(request.url, baseUrl);
    let pathname = parsed.pathname;
    if (pathname === '/node-functions' || pathname === '/node-functions/' || pathname === '/node-functions/index.js') {
      pathname = '/';
    } else if (pathname.startsWith('/node-functions/')) {
      pathname = pathname.slice('/node-functions'.length);
    }
    const targetUrl = pathname + parsed.search;
    fullUrl = new URL(targetUrl, baseUrl).toString();
    console.log('Request fullUrl:', fullUrl);
  } catch (error) {
    console.error('URL Construction Error:', error);
    return new Response('Invalid URL', { status: 400 });
  }
  const modifiedRequest = new Request(fullUrl, {
    method: request.method,
    headers: request.headers,
    body: JSON.stringify(request.body),
    redirect: request.redirect,
    credentials: request.credentials,
  });
  return handleRequestWithTrace(modifiedRequest, env);
};
