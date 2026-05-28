import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const Calenderlayout = () => {
  return (
    <Stack screenOptions={{
      headerShown: true,
      headerStyle:{
      elevation: 0, 
      shadowOpacity: 0, 
      borderBottomWidth: 0.5,
      borderBottomColor: 'rgba(0,0,0,0.1)',

      }
    }}>
      {/* Step 1: Basic details */}
      <Stack.Screen name="calender" options={{ headerShown: true,
        headerTitle: 'Events Calendar',
        headerTitleStyle: {
          fontFamily: "Geist_600SemiBold",
          fontSize: 16,
        },
       }}
      
      />
      {/* Step 2: Phone / Email Verification */}
    </Stack>
  )
}

export default Calenderlayout

const styles = StyleSheet.create({})