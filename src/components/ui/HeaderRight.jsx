// components/HeaderRight.jsx
import { Colors } from '@/constants/theme'

import { Bell } from 'lucide-react-native'
import React from 'react'
import { StyleSheet, TouchableOpacity, useColorScheme, View } from 'react-native'

export default function HeaderRight() {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme ?? 'light']
  const iconColor = colorScheme === 'dark' ? '#fff' : theme.text

  return (
    <TouchableOpacity style={styles.container}>
      <Bell size={20} color={iconColor} strokeWidth={1.6} />
      <View style={styles.badge} />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
justifyself: 'center',
alignSelf: 'center',
 padding: 6,
  

       alignContent: 'center',
       justifyContent: 'center',
  
  },

})
