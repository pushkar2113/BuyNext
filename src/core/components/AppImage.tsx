import React from 'react';
import {
  DimensionValue,
  Image,
  ImageProps,
  ImageResizeMode,
  ImageStyle,
  StyleProp,
} from 'react-native';

type AppImageProps = ImageProps & {
  width?: DimensionValue;
  height?: DimensionValue;
  borderRadius?: number;
  resizeMode?: ImageResizeMode;
  style?: StyleProp<ImageStyle>;
};

const AppImage = ({
  width,
  height,
  borderRadius = 0,
  resizeMode = 'contain',
  style,
  ...rest
}: AppImageProps) => {
  return (
    <Image
      resizeMode={resizeMode}
      style={[
        {
          width,
          height,
          borderRadius,
        },
        style,
      ]}
      {...rest}
    />
  );
};

export default AppImage;
