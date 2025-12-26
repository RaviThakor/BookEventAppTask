import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

import GreetingHeader from "../../components/GreetingHeader";
import { useDispatch, useSelector } from "react-redux";
import EventCard from "../../components/EventCard";
import { setEvents } from "../../reduxstore/slices/eventsSlice";
import { SafeAreaView } from "react-native-safe-area-context";

const FavouritesScreen = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const { events } = useSelector((state) => state.events);
  const { usr_username } = user;
  const onFavouriteAction = (eventId: number) => {
    const favouritedEvents = events.map(item => {
      if (item.event_id === eventId) {
        return {
          ...item, isFavorite: item.isFavorite === 0 ? 1 : 0,
        }
      } else {
        return item;
      }
    });

    dispatch(setEvents([...favouritedEvents]))
  }

  const renderItem = ({ item }) => item.isFavorite === 1 && <EventCard item={item} onPress={() => onFavouriteAction(item.event_id)} />;


  return (
    <SafeAreaView style={styles.container}>
      <GreetingHeader name={usr_username} />
      <View style={{ padding: 10 }}>
        <FlatList
          data={events}
          renderItem={renderItem}
          keyExtractor={(item) => item.event_id.toString()}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default FavouritesScreen;