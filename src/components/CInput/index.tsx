import React from "react";
import { StyleSheet, View, Text, TextInput } from "react-native";

const CInput = ({ title, customStyle, placeholder, value, onChangeText }: { title: string, customStyle?: {}, placeholder?: string, value: string, onChangeText?: (text: string) => void }) => {
    return (
        <View style={[styles.mainContainer, customStyle]}>
            <Text style={styles.title}>{title}</Text>
            <TextInput value={value} onChangeText={onChangeText} style={styles.textInputStyle} placeholder={placeholder} />
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {},
    title: {},
    textInputStyle: {
        marginTop: 5,
        paddingHorizontal: 10,
        elevation: 3,
        backgroundColor: 'white',
        borderRadius: 5,
        height: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.5,
    }
});

export default React.memo(CInput);
