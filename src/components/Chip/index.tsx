import React from "react";
import { StyleSheet, View, Text } from "react-native";

const Chip = ({ label, customStyle }: { label: string,customStyle?: {} }) => {
    return (
        <View style={[styles.mainContainer, customStyle]}>
            <Text style={styles.label}>{label}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: 'white',
        paddingHorizontal: 20,
        paddingVertical: 20,
    },
    label: {
        fontSize: 25,
        fontWeight: '400',
    },
});

export default React.memo(Chip);
