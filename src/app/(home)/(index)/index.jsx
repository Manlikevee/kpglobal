import { ThemedView } from "@/components/themed-view";
import HeaderLeft from "@/components/ui/HeaderLeft";
import HeaderRight from "@/components/ui/HeaderRight";
import HeaderTitle from "@/components/ui/HeaderTitle";
import InputComponent from "@/components/ui/InputComponent";
import ServiceCard from "@/components/ui/ServiceCard";
import { WebBadge } from "@/components/web-badge";
import { MaxContentWidth } from "@/constants/theme";
import { Image } from "expo-image";
import { Stack } from "expo-router";
import { Scroll } from "lucide-react-native";
import { useState } from "react";
import { FlatList, Platform, ScrollView, StyleSheet, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


function LogoTitle() {
  return (
    <Image style={styles.image} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} />
  );
}

const services = [
  {
    id: "1",
    title: "Banditrys / attack",
    subtitle: "Armed attackers or bandits",
    icon: require("@/assets/services/ico1.png"),
    bg: "#FAC70E14",
  },
  {
    id: "2",
    title: "Fire emergency",
    subtitle: "Fire outbreaks or smoke alerts",
    icon: require("@/assets/services/ico2.png"),
    bg: "#FF6C6C14",
  },
  {
    id: "3",
    title: "Medical emergency",
    subtitle: "Health or injury situations",
    icon: require("@/assets/services/ico3.png"),
    bg: "#D06E0C14",
  },
  {
    id: "4",
    title: "Accident",
    subtitle: "Road or workplace accidents",
    icon: require("@/assets/services/ico2.png"),
    bg: "#FFF4E5",
  },
];

export default function HomeScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);
  return (
    <ThemedView style={styles.container}>
          <Stack.Screen
        options={{
          title:  '',
          headerShown: true,
          headerTitle: () => <HeaderTitle />,
          headerLeft: () => <HeaderLeft />,
          headerRight: () => <HeaderRight />,
          headerShadowVisible: false,
          headerStyle: {
          backgroundColor: !isDark ? '#f9f9f9' : 'black',
      borderBottomWidth: 0.5,
      borderBottomColor: 'rgba(216, 21, 21, 0.1)',
      // backgroundColor:'purple'
       
        },
      }}
    />

    <SafeAreaView style={styles.safeArea} edges={[ "left", "right"]}>
    <ScrollView style={{ flex: 1, paddingTop: 22 }} contentContainerStyle={{ flexGrow: 1 }} nestedScrollEnabled>

        <FlatList
          data={services}
          keyExtractor={(item) => item.id}
          numColumns={2}
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <InputComponent
              setInputState={setSearch}
              inputState={search}
              placeholder="Search...e.g robbery, fire, bandi..."
              icontype="magnifier"
              borderRadius={10}
              borderWidth={0.8}
              bgLightColor="#7676801F"
              bgDarkColor="#7676802E"
              lightBorderColor="#7676801F"
              darkBorderColor="#7676802E"
            />
          }
          renderItem={({ item }) => (
            <ServiceCard
              title={item.title}
              subtitle={item.subtitle}
              icon={item.icon}
              bg={item.bg}
            />
          )}
        />

        {Platform.OS === "web" && <WebBadge />}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // flexDirection: "row",
    // justifyContent: "center",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 10,
    maxWidth: MaxContentWidth,
  },
  list: {
    paddingBottom: 24,
    gap: 12,
  },
  row: {
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 1,
  },
  container: {
    flex: 1,
    // height: 300,
  },
  map: {
    width: "100%",
    height: 180,
  },
});
