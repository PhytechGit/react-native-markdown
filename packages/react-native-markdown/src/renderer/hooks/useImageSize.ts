import { useEffect, useState } from 'react';
import { Image } from 'react-native';

import { IMAGE_SIZE_CACHE_LIMIT } from '@/renderer/constants/renderer.constants';
import type { ImageSizeState } from '@/renderer/typescript/image.types';

const sizeCache = new Map<string, ImageSizeState>();

const cacheSize = (url: string, size: ImageSizeState) => {
  if (sizeCache.size >= IMAGE_SIZE_CACHE_LIMIT) {
    sizeCache.clear();
  }
  sizeCache.set(url, size);
};

const getInitialState = (url: string): ImageSizeState =>
  url ? (sizeCache.get(url) ?? { status: 'loading' }) : { status: 'error' };

const toSizeState = (width: number, height: number): ImageSizeState =>
  width > 0 && height > 0 ? { status: 'loaded', width, height } : { status: 'error' };

export const useImageSize = (
  url: string,
  headers: Readonly<Record<string, string>> | undefined,
): ImageSizeState => {
  const [state, setState] = useState<ImageSizeState>(() => getInitialState(url));

  useEffect(() => {
    const cached = getInitialState(url);
    setState(cached);
    if (cached.status !== 'loading') {
      return undefined;
    }
    let isActive = true;
    const settle = (next: ImageSizeState) => {
      if (next.status === 'loaded') {
        cacheSize(url, next);
      }
      if (isActive) {
        setState(next);
      }
    };
    const onSuccess = (width: number, height: number) => settle(toSizeState(width, height));
    const onError = () => settle({ status: 'error' });
    if (headers) {
      Image.getSizeWithHeaders(url, { ...headers }, onSuccess, onError);
    } else {
      Image.getSize(url, onSuccess, onError);
    }
    return () => {
      isActive = false;
    };
  }, [url, headers]);

  return state;
};
