import { NextResponse } from 'next/server';

const TIKWM_BASE_URL = 'https://www.tikwm.com';

const toAbsoluteUrl = (path?: string): string => {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith('//')) return `https:${path}`;
  return `${TIKWM_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};

const toMediaProxyUrl = (url?: string): string => {
  const absoluteUrl = toAbsoluteUrl(url);
  if (!absoluteUrl) return '';
  return `/api/media?url=${encodeURIComponent(absoluteUrl)}`;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const videoUrl = typeof body.url === 'string' ? body.url.trim() : '';

    if (!videoUrl || !videoUrl.includes('tiktok.com')) {
      return NextResponse.json({ error: 'Please enter a valid TikTok video URL.' }, { status: 400 });
    }

    const form = new URLSearchParams({
      url: videoUrl,
      count: '12',
      cursor: '0',
      web: '1',
      hd: '1',
    });

    const response = await fetch(`${TIKWM_BASE_URL}/api/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'User-Agent': 'Mozilla/5.0 TikSaver Downloader',
      },
      body: form,
      cache: 'no-store',
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'Server error occurred while fetching video.' }, { status: 502 });
    }

    const payload = await response.json();

    if (payload.code === -1 || !payload.data) {
      return NextResponse.json(
        { error: payload.msg || 'Failed to fetch video. Please check the URL.' },
        { status: 400 },
      );
    }

    const data = payload.data;

    return NextResponse.json({
      ...data,
      cover: toMediaProxyUrl(data.cover || data.origin_cover || data.dynamic_cover),
      origin_cover: toMediaProxyUrl(data.origin_cover),
      dynamic_cover: toMediaProxyUrl(data.dynamic_cover),
      play: toAbsoluteUrl(data.play),
      wmplay: toAbsoluteUrl(data.wmplay),
      hdplay: toAbsoluteUrl(data.hdplay),
      music: toAbsoluteUrl(data.music),
      author: {
        ...data.author,
        avatar: toMediaProxyUrl(data.author?.avatar),
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'An unexpected error occurred.' }, { status: 500 });
  }
}
