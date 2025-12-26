import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

const SocialButton = ({ children, customStyle, onPress }: { onPress?: () => void, customStyle?: {} }) => {
    return (
        <TouchableOpacity activeOpacity={0.7} onPress={onPress} style={[styles.mainContainer, customStyle]}>
            {children}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        padding: 10,
        elevation: 4,
        borderRadius: 5,
        backgroundColor: 'white',
    },
    label: {
        fontSize: 16,
        fontWeight: '400',
        color: 'white',
    },
});

export default React.memo(SocialButton);
