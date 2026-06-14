import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');
  const range = request.headers.get('range');

  if (!url || !/^https?:\/\//i.test(url)) {
    return NextResponse.json({ error: 'Missing media URL.' }, { status: 400 });
  }

  const response = await fetch(url, {
    headers: {
      'Accept': '*/*',
      ...(range ? { Range: range } : {}),
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) TikSaver Media Proxy',
      Referer: 'https://www.tikwm.com/',
    },
    cache: 'no-store',
  });

  if (!response.ok || !response.body) {
    return NextResponse.json({ error: 'Unable to load media.' }, { status: 502 });
  }

  const headers = new Headers();
  const passthroughHeaders = [
    'content-type',
    'content-length',
    'content-range',
    'accept-ranges',
  ];

  passthroughHeaders.forEach((header) => {
    const value = response.headers.get(header);
    if (value) headers.set(header, value);
  });

  if (!headers.has('content-type')) {
    headers.set('Content-Type', 'application/octet-stream');
  }

  headers.set('Cache-Control', 'public, max-age=3600');

  return new NextResponse(response.body, {
    status: response.status,
    headers,
  });
}
