import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  View,
  ActivityIndicator,
} from "react-native";

import Header from "../../components/GreetingHeader";
import EventCard from "../../components/EventCard";
import { useDispatch, useSelector } from "react-redux";
import { setEvents } from "../../reduxstore/slices/eventsSlice";
import apiService from "../../services/apiHelper";
import { SafeAreaView } from "react-native-safe-area-context";

const EventsScreen = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: any) => state.user);
  const { events } = useSelector((state: any) => state.events);
  const { usr_username } = user;

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      apiService
        .post("events-listing", {})
        .then((res) => {
          if (res.success) {
            dispatch(setEvents(res.data.events));
          } else {
            Alert.alert(res.message);
          }
        })
        .catch((err) => {
          console.log("err : ", err);
          Alert.alert("Something went wrong");
        })
        .finally(() => setLoading(false));
    };

    fetchEvents();
  }, []);

  const onFavouriteAction = (eventId: number) => {
    const favouritedEvents = events.map((item: any) =>
      item.event_id === eventId
        ? { ...item, isFavorite: item.isFavorite === 0 ? 1 : 0 }
        : item
    );

    dispatch(setEvents(favouritedEvents));
  };

  const renderItem = ({ item }: any) => (
    <EventCard
      item={item}
      onPress={() => onFavouriteAction(item.event_id)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header name={usr_username} />

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#03C04A" />
        </View>
      ) : (
        <View style={{ padding: 10 }}>
          <FlatList
            data={events}
            renderItem={renderItem}
            keyExtractor={(item) => item.event_id.toString()}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default EventsScreen;
