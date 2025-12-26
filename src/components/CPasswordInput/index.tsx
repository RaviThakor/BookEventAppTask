import React, {useState} from "react";
import { StyleSheet, View, Text, TextInput, TouchableOpacity } from "react-native";
import Feather from 'react-native-vector-icons/Feather';

const CPasswordInput = ({ title, customStyle, placeholder, value, onChangeText }: { title: string, customStyle?: {}, placeholder?: string, value: string, onChangeText?: (text: string) => void }) => {

    const [toggleSecure, setToggleSecure] = useState(false);

    return (
        <View style={[styles.mainContainer, customStyle]}>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.textInputWithIcon}>
                <TextInput secureTextEntry={toggleSecure} value={value} onChangeText={onChangeText} style={styles.textInputStyle} placeholder={placeholder} />
                <TouchableOpacity activeOpacity={0.7} onPress={() => setToggleSecure(prevState => !prevState)}>
                {toggleSecure ? <Feather name="eye-off" size={20} /> : <Feather name="eye" size={20} />}
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
    },
    title: {},
    textInputStyle: {
        flex: 1,
    },
    textInputWithIcon: {
        marginTop: 5,
        alignItems: 'center',
        flexDirection: 'row',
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

export default React.memo(CPasswordInput);
