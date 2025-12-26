import React from "react";
import { StyleSheet, Text, View } from "react-native";
import CButton from "../../components/CButton";
import { useDispatch } from "react-redux";
import { logoutUser } from "../../reduxstore/slices/userSlice";

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const signOutAction = () => {
    dispatch(logoutUser());
  }

  return (
    <View style={styles.container}>
      <CButton onPress={signOutAction} label="Sign Out" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProfileScreen;