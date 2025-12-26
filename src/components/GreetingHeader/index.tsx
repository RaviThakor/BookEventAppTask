import React from "react";
import { StyleSheet, View, Text } from "react-native";

const GreetingHeader = ({ name, customStyle }: { name: string,customStyle?: {} }) => {
    return (
        <View style={[styles.mainContainer, customStyle]}>
            <Text style={styles.subText1}>Hello {name}!</Text>
            <Text style={styles.subText2}>Are you ready to dance?</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: 'white',
        paddingHorizontal: 20,
        paddingVertical: 20,
    },
    subText1: {
        fontSize: 25,
        fontWeight: '400',
    },
    subText2: {
        color: '#777777'
    }
});

export default React.memo(GreetingHeader);
