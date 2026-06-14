import { NextResponse } from 'next/server';

const safeFilename = (value: string | null, fallback: string) =>
  (value || fallback).replace(/[^a-z0-9._-]/gi, '-').slice(0, 120);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');
  const filename = safeFilename(searchParams.get('filename'), 'tiksaver-download.mp4');

  if (!url || !/^https?:\/\//i.test(url)) {
    return NextResponse.json({ error: 'Missing download URL.' }, { status: 400 });
  }

  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 TikSaver Download Proxy',
      Referer: 'https://www.tikwm.com/',
    },
    cache: 'no-store',
  });

  if (!response.ok || !response.body) {
    return NextResponse.json({ error: 'Unable to start download.' }, { status: 502 });
  }

  return new NextResponse(response.body, {
    status: 200,
    headers: {
      'Content-Type': response.headers.get('content-type') || 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
    },
  });
}
