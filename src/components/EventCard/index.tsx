import React from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

type EventItem = {
    event_profile_img: string;
    event_name: string;
    readable_from_date: string;
    readable_to_date: string;
    event_price_from: number;
    event_price_to: number;
    isFavorite: boolean;
    city: string;
    country: string;
    keywords: string[];
};

const EventCard = ({ item, customStyle, onPress }: { item: EventItem, customStyle?: {}, onPress?: () => void}) => {
    const {
        event_profile_img,
        event_name,
        readable_from_date,
        readable_to_date,
        event_price_from,
        event_price_to,
        isFavorite,
        city,
        country,
        keywords,
    } = item;

    return (
        <View style={[styles.mainContainer, customStyle]}>
            <Image source={{ uri: event_profile_img }} style={styles.eventImage} />
            <View style={styles.detailContainer}>
                <View style={styles.detailContainer1}>
                    <Text numberOfLines={1} style={styles.eventTitle}>{event_name}</Text>
                    <Feather name="arrow-right" size={20} />
                </View>
                <View style={styles.detailContainer2}>
                    <Text style={[styles.smallTextSize, styles.greenText]}>{readable_from_date} - {readable_to_date}</Text>
                    <Text style={styles.smallTextSize}>{city}, {country}</Text>
                </View>
                <View style={styles.detailContainer3}>
                    <Text style={styles.smallTextSize}>{event_price_from} - {event_price_to}</Text>
                </View>
                <View style={styles.detailContainer4}>
                    <Chips chips={keywords} />
                    <View style={styles.shareHeartContainer}>
                        <Feather name="share" size={20} />
                        <TouchableOpacity onPress={onPress} activeOpacity={0.5}>
                        {isFavorite ? <FontAwesome name="heart" size={20} color="#03C04A" style={styles.heartStyle} /> : <Feather name="heart" size={20} style={styles.heartStyle} />}
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

const Chips = ({chips}: {chips: string[]}) => {
    return (
        <View style={styles.chipsContainer}>
            {chips.map((item) => {
                return <View style={styles.chipStyle}>
                    <Text style={styles.chipLabel}>{item}</Text>
                </View>;
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: 'white',
        padding: 10,
        borderRadius: 10,
        flexDirection: 'row',
        marginTop: 10,
    },
    eventImage: {
        height: 80,
        width: 80,
        borderRadius: 5,
    },
    detailContainer: {
        paddingLeft: 5,
        flex: 1,
        justifyContent: 'space-between',
    },
    detailContainer1: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    detailContainer2: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    detailContainer3: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    detailContainer4: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    chipsContainer: {
        flexDirection: 'row',
    },
    chipStyle: {
        backgroundColor: '#EEEEEE',
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 20,
        marginRight: 5,
    },
    chipLabel: {
        fontSize: 11,
    },
    eventTitle: {
        fontSize: 15,
        width: '85%',
        fontWeight: '500',
    },
    smallTextSize: {
        fontSize: 11,
    },
    greenText: {
        color: '#03C04A',
    },
    shareHeartContainer: {
        flexDirection: 'row',
    },
    heartStyle: {
        marginLeft: 10,
    }
});

export default React.memo(EventCard);
