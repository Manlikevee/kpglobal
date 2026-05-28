// components/HeaderLeft.jsx
import myimage from "@/assets/kp.png";
import { Colors } from "@/constants/theme";

import React from "react";
import { Image, StyleSheet, useColorScheme, View } from "react-native";
export default function HeaderLeft({ username = "Victor" }) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const textColor = colorScheme === "dark" ? "#fff" : theme.text;

  return (
    <View style={styles.container}>
      <Image source={myimage} style={styles.profilePhoto} />
      <View>
        {/* <ThemedText fontSize={12} style={styles.welcomeText} fontFamily="DMSans_500Medium" lightColor='black' darkColor='#ddd' >
          Welcome back,
        </ThemedText> */}
        {/* <ThemedText
          style={styles.username}
          fontFamily="DMSans_300Light"
          lightColor="#222222ff"
          darkColor="#f6f8f7"
        >
          {username}
        </ThemedText> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",

  },
  profilePhoto: {
    width: 34,
    height: 34,
    padding:3,
    borderRadius: 50,
  },
  welcomeText: {
    fontSize: 12,
  },
  username: {
    fontSize: 13,
    lineHeight: 17,
  },
});
