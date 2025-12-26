import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';

type Props = {
  label: string;
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
  customStyle?: ViewStyle;
};

const CButton = ({
  label,
  disabled = false,
  loading = false,
  onPress,
  customStyle,
}: Props) => {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={isDisabled}
      onPress={onPress}
      style={[
        styles.mainContainer,
        { backgroundColor: isDisabled ? '#03C04A88' : '#03C04A' },
        customStyle,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#fff" />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 25,
    paddingVertical: 8,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: 120
  },
  label: {
    fontSize: 16,
    fontWeight: '400',
    color: 'white',
  },
});

export default React.memo(CButton);
