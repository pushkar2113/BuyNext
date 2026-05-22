import React from 'react';
import { View } from 'react-native';

type Props = {
  hSpace?: number;
  vSpace?: number;
};

const Spacing = ({ hSpace = 0, vSpace = 0 }: Props) => {
  return (
    <View
      style={{
        width: hSpace,
        height: vSpace,
      }}
    />
  );
};

export default Spacing;
