import React from "react";

import MainNavigator from './src/navigation/MainNavigator';
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "./src/reduxstore/store";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <PersistGate loading={null} persistor={persistor}>
          <MainNavigator />
        </PersistGate>
      </SafeAreaProvider>
    </Provider>
  );
}
