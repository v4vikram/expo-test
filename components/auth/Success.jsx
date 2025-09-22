import { Check, Dumbbell } from 'lucide-react-native'
import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

const Success = ({setCurrentPage}) => {
  return (
  <View className="flex-1 justify-center items-center px-6">
      <View className="w-20 h-20 bg-green-400 rounded-full flex items-center justify-center mb-4 relative">
        <Check size={64} color="white" />
      </View>
      <Text className="text-3xl font-bold text-gray-800 mb-4 text-center">
        Welcome to GymPass!
      </Text>
      <Text className="text-gray-600 mb-8 text-center">
        Your account has been created successfully. Start exploring gyms near
        you!
      </Text>

      <TouchableOpacity
        onPress={() => setCurrentPage("welcome")}
        className="bg-primary py-4 px-6 rounded-2xl flex-row items-center"
      >
        <Text className="text-white font-bold mr-2">Start Exploring</Text>
        <Dumbbell size={20} color="white" />
      </TouchableOpacity>
    </View>
  )
}

export default Success