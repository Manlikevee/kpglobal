import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const KpHomelayout = () => {
  return (
    <Stack screenOptions={{
      headerShown: true,
      headerStyle:{
      elevation: 0, 
      shadowOpacity: 0, 
      borderBottomWidth: 0.5,
      borderBottomColor: 'rgba(0,0,0,0.1)',
      backgroundColor:'purple'
      }
    }}>
      {/* Step 1: Basic details */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      {/* Step 2: Phone / Email Verification */}
    </Stack>
  )
}

export default KpHomelayout

const styles = StyleSheet.create({})