// components/HeaderTitle.jsx
import React from "react";
import { Pressable, View } from "react-native";
import { ThemedText } from "../themed-text";


export default function HeaderTitle({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        // flex: 1,
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        justifySelf: "center",
        // backgroundColor:'red'
      }}
    >
      {() => (
        <View>
          <ThemedText
            fontFamily="Pacifico_400Regular"
            style={{ fontSize: 17, paddingTop: 15 }}
          >
            Kp-Global
          </ThemedText>
        </View>
      )}
    </Pressable>
  );
}