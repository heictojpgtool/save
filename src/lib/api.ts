export interface TikTokResponse {
  code: number;
  msg: string;
  processed_time: number;
  data: {
    id: string;
    title: string;
    cover: string;
    play: string;
    wmplay: string;
    hdplay: string;
    size: number;
    wm_size: number;
    hd_size: number;
    music: string;
    music_info: {
      title: string;
      author: string;
    };
    author: {
      unique_id: string;
      nickname: string;
      avatar: string;
    };
  };
};

export const fetchTikTokVideo = async (url: string): Promise<TikTokResponse['data']> => {
  try {
    const response = await fetch('/api/tiktok', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
    });

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || 'Failed to fetch video. Please check the URL.');
    }

    return payload;
  } catch (error: any) {
    throw new Error(error.message || 'An unexpected error occurred.');
  }
};
