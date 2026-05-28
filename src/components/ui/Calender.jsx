import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";
import InputComponent from "./InputComponent";

const Calender = ({
  visitors = [],
  activeDate,
  onSelectDate,
  setSearch,
  search,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const today = new Date();
  const [displayMonth, setDisplayMonth] = useState(today.getMonth());
  const [displayYear, setDisplayYear] = useState(today.getFullYear());
  const [monthMatrix, setMonthMatrix] = useState([]);
  const [visitorMap, setVisitorMap] = useState({});
  const [filteredVisitors, setFilteredVisitors] = useState([]);

  // ------------ Build month grid ------------
  useEffect(() => {
    const daysInMonth = new Date(displayYear, displayMonth + 1, 0).getDate();
    const firstDay = new Date(displayYear, displayMonth, 1).getDay();

    const matrix = [];
    let row = [];

    let blankDays = firstDay === 0 ? 6 : firstDay - 1;
    for (let i = 0; i < blankDays; i++) row.push(null);

    for (let d = 1; d <= daysInMonth; d++) {
      row.push(d);
      if (row.length === 7) {
        matrix.push(row);
        row = [];
      }
    }
    if (row.length > 0) matrix.push(row);

    setMonthMatrix(matrix);
  }, [displayMonth, displayYear]);

  // ------------ Build visitor map (day → count) ------------
  useEffect(() => {
    const map = {};
    visitors.forEach((v) => {
      const dateObj = new Date(v.clock_in);

      if (
        dateObj.getMonth() === displayMonth &&
        dateObj.getFullYear() === displayYear
      ) {
        const d = dateObj.getDate();
        map[d] = map[d] ? map[d] + 1 : 1;
      }
    });

    setVisitorMap(map);
  }, [visitors, displayMonth, displayYear]);

  // ------------ Filter visitors by activeDate + search ------------
  useEffect(() => {
    if (!activeDate) {
      setFilteredVisitors([]);
      return;
    }

    const d = new Date(activeDate);

    // First filter by the selected date
    let list = visitors.filter((v) => {
      const vDate = new Date(v.clock_in);
      return (
        vDate.getDate() === d.getDate() &&
        vDate.getMonth() === d.getMonth() &&
        vDate.getFullYear() === d.getFullYear()
      );
    });

    // Apply search after date filtering
    if (search && search.trim() !== "") {
      const s = search.toLowerCase();
      list = list.filter(
        (v) =>
          (v.name || "").toLowerCase().includes(s) ||
          (v.visitor || "").toLowerCase().includes(s) ||
          (v.purpose || "").toLowerCase().includes(s),
      );
    }

    setFilteredVisitors(list);
  }, [activeDate, visitors, search]);

  const isActive = (day) => {
    if (!activeDate) return false;
    const d = new Date(activeDate);
    return (
      d.getDate() === day &&
      d.getMonth() === displayMonth &&
      d.getFullYear() === displayYear
    );
  };

  const getDots = (count) => {
    if (!count) return null;

    return (
      <View style={styles.dotRow}>
        {[...Array(Math.min(count, 3))].map((_, i) => (
          <View
            key={`dot-${i}`}
            style={[styles.dot, { backgroundColor: isDark ? "#ccc" : "#333" }]}
          />
        ))}
      </View>
    );
  };

  // ------------ Month navigation ------------
  const prevMonth = () => {
    if (displayMonth === 0) {
      setDisplayMonth(11);
      setDisplayYear((y) => y - 1);
    } else {
      setDisplayMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (displayMonth === 11) {
      setDisplayMonth(0);
      setDisplayYear((y) => y + 1);
    } else {
      setDisplayMonth((m) => m + 1);
    }
  };

  return (
    <ThemedView style={{ backgroundColor: "transparent", flex: 1 }}>
      {/* Month selector */}
      <View style={styles.monthSelector}>
        <TouchableOpacity onPress={prevMonth}>
          <ThemedText style={styles.navArrow}>{"‹"}</ThemedText>
        </TouchableOpacity>

        <ThemedText style={styles.monthTitle} fontFamily="Instrument_500Medium">
          {new Date(displayYear, displayMonth).toLocaleString("default", {
            month: "long",
          })}{" "}
          {displayYear}
        </ThemedText>

        <TouchableOpacity onPress={nextMonth}>
          <ThemedText style={styles.navArrow}>{"›"}</ThemedText>
        </TouchableOpacity>
      </View>

      {/* Week headers */}
      <View style={styles.weekHeaderRow}>
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <ThemedText
            fontFamily="Outfit_500Medium"
            key={`weekday-${i}`}
            style={styles.weekHeader}
          >
            {d}
          </ThemedText>
        ))}
      </View>

      {/* Calendar Grid */}
      <ThemedView style={styles.container} darkColor="#151718">
        {monthMatrix.map((row, rowIndex) => (
          <View key={`row-${rowIndex}`} style={styles.row}>
            {[...Array(7)].map((_, columnIndex) => {
              const day = row[columnIndex] ?? null; // fill missing with null

              if (!day)
                return (
                  <View
                    key={`empty-${rowIndex}-${columnIndex}`}
                    style={styles.dayCell}
                  />
                );

              const active = isActive(day);
              const isToday =
                day === today.getDate() &&
                displayMonth === today.getMonth() &&
                displayYear === today.getFullYear();

              return (
                <TouchableOpacity
                  key={`day-${day}`}
                  style={[
                    styles.dayCell,
                    active && { backgroundColor: "#F1852B", borderRadius: 6 },
                    !active &&
                      isToday && {
                        borderColor: "#F1852B",
                        borderWidth: 1,
                        borderRadius: 6,
                      },
                  ]}
                  onPress={() =>
                    onSelectDate &&
                    onSelectDate(new Date(displayYear, displayMonth, day))
                  }
                >
                  <ThemedText
                    fontFamily="Outfit_400Regular"
                    style={[styles.dayText]}
                    lightColor={active ? "#fff" : "#000"}
                    darkColor={active ? "#fff" : "#fff"}
                  >
                    {day}
                  </ThemedText>

                  {getDots(visitorMap[day])}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </ThemedView>

      {/* Visitors list */}
      <View style={{ marginTop: 20 }}>
        <ThemedText
          style={{ marginBottom: 10, fontSize: 16, fontWeight: "600" }}
        >
          Visitors for {activeDate ? new Date(activeDate).toDateString() : "—"}
        </ThemedText>

        <InputComponent
          setInputState={setSearch}
          inputState={search}
          placeholder="Search visitor"
          icontype="magnifier"
          isfilter
        />

        <View style={{ height: 150, backgroundColor: "transparent" }} />
      </View>
    </ThemedView>
  );
};

export default Calender;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  monthSelector: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  navArrow: {
    fontSize: 18,
    fontWeight: "600",
  },
  monthTitle: {
    fontSize: 17,
    textAlign: "center",
    fontWeight: "600",
  },
  weekHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingHorizontal: 6,
  },
  weekHeader: {
    width: 30,
    textAlign: "center",
    fontSize: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  dayCell: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  dayText: {
    fontSize: 14,
    opacity: 0.7,
  },
  dotRow: {
    flexDirection: "row",
    gap: 2,
    position: "absolute",
    bottom: 4,
    paddingBottom: 4,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 6,
  },
});
