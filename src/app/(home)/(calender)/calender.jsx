import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { ThemedView } from '@/components/themed-view';
import PageHeader from '@/components/ui/PageHeader';
import Calender from '@/components/ui/Calender';
import { ThemedText } from '@/components/themed-text';

const calender = () => {
      const [activeDate, setActiveDate] = useState(new Date());
  return (
    <ThemedView
      style={styles.container}
      lightColor="#f6f8f7d3"
      darkColor="#0f0f0f"
    >
      <ScrollView
        style={{ flex: 1, padding: 12, marginTop: 5 }}
        contentContainerStyle={{ paddingBottom: 90, gap: 10 }}
        showsVerticalScrollIndicator={false}
      >
        <PageHeader
          title="Visitors Calendar"
          subtitle="Track visitor activity by date — view arrivals, times, tags, and host details for each day"
          titleSize={14}
          subtitleSize={12.6}
        />
        <Calender
          visitors={[]}
          activeDate={activeDate}
          onSelectDate={setActiveDate}
          setSearch={""}
          search={""}
        />

        <ThemedText>
          This app includes example code to help you get started.
        </ThemedText>
      </ScrollView>
    </ThemedView>
  )
}

export default calender

const styles = StyleSheet.create({
      headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  container: { flex: 1 },
})