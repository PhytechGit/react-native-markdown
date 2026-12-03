import { Image, Pressable, Text, View } from 'react-native';

import type { ImageNode } from '@/core';
import { useImageSize } from '@/renderer/hooks/useImageSize';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { isImageAllowed } from '@/renderer/utils/image.utils';

interface MarkdownImageProps {
  node: ImageNode;
}

interface ImageFallbackProps {
  label: string;
}

const ImageFallback = ({ label }: ImageFallbackProps) => {
  const { styles } = useMarkdownContext();
  return (
    <View style={styles.imageFallback}>
      <Text style={styles.imageFallbackText}>{label}</Text>
    </View>
  );
};

const LoadedImage = ({ node }: MarkdownImageProps) => {
  const { styles, imageHeaders, callbacks } = useMarkdownContext();
  const { onImagePress } = callbacks;
  const size = useImageSize(node.url, imageHeaders);

  if (size.status === 'loading') {
    return <View accessibilityLabel={node.alt} style={styles.imagePlaceholder} />;
  }
  if (size.status === 'error') {
    return <ImageFallback label={node.alt || node.url} />;
  }

  const image = (
    <Image
      accessibilityLabel={node.alt}
      source={{ uri: node.url, headers: imageHeaders ? { ...imageHeaders } : undefined }}
      style={[styles.image, { width: size.width, aspectRatio: size.width / size.height }]}
    />
  );
  if (!onImagePress) {
    return image;
  }
  return (
    <Pressable accessibilityRole="imagebutton" onPress={() => onImagePress(node.url, node.alt)}>
      {image}
    </Pressable>
  );
};

export const MarkdownImage = ({ node }: MarkdownImageProps) => {
  const { allowedImagePrefixes } = useMarkdownContext();
  if (isImageAllowed(node.url, allowedImagePrefixes)) {
    return <LoadedImage node={node} />;
  }
  return node.alt ? <ImageFallback label={node.alt} /> : null;
};
