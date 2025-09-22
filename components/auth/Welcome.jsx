// GymPassAuthScreen.js
import { LinearGradient } from "expo-linear-gradient";
import { ArrowRight, DumbbellIcon, Heart, Shield } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

const Welcome = ({ setCurrentPage }) => {
  return (
    <View className="flex-1 bg-white">
      {/* Top background */}
      <View className="mt-10 px-6">
        <LinearGradient
          colors={["#191a33", "#9115ef", "#e937a8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="w-full rounded-b-3xl overflow-hidden p-6"
        >
          <View className="relative">
            {/* Main content */}
            <View className="relative z-10  text-white pb-14 pt-10">
              <View className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <DumbbellIcon size={40} color="white" />
              </View>

              <Text className="text-3xl font-bold mb-2 text-white text-center">
                Welcome to GymPass
              </Text>
              <Text className="text-xl opacity-90 mb-6 px-10 text-white text-center">
                Your fitness journey starts here
              </Text>

              {/* Animated Features */}
              <View className="flex flex-row items-center justify-center mb-6 relative z-20">
                {["🏋️‍♂️", "🧘‍♀️", "🏊‍♂️"].map((emoji, index) => (
                  <View
                    key={index}
                    className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
                    style={{
                      marginInline: 4,
                      animationDelay: `${index * 0.2}s`,
                    }}
                  >
                    <Text className="text-xl">{emoji}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Background Pattern */}
            <View className="absolute inset-0 opacity-10">
              <View className="absolute top-20 left-10 w-20 h-20 border-2 border-white rounded-full" />
              <View
                className="absolute top-32 right-16 w-16 h-16 border-2 border-white rounded-full"
                style={{ animationDelay: "1s" }}
              />
              <View
                className="absolute bottom-6 left-16 w-12 h-12 border-2 border-white rounded-full"
                style={{ animationDelay: "2s" }}
              />
            </View>
          </View>
        </LinearGradient>

        {/* Buttons */}
        <View className="w-full px-6 flex gap-6">
          <TouchableOpacity
            onPress={() => setCurrentPage("register")}
            className="bg-purple-700 py-6 px-6 rounded-xl flex-row justify-center items-center mt-6"
          >
            <Text className="text-white text-xl font-semibold mr-2">
              Get Started
            </Text>
            <ArrowRight size={20} color="white" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setCurrentPage("login")}
            className="py-5 px-6 rounded-2xl flex-row justify-center items-center mb-4 border-2 border-[#101828]"
          >
            <Text className="text-[#101828] text-xl font-semibold">
              Sign In
            </Text>
          </TouchableOpacity>
        </View>

        {/* Trust Indicators */}
        <View className="px-6 mt-6">
          <View className="flex-row  gap-4 justify-center items-center space-x-6 text-gray-400">
            <View className="flex-row items-center space-x-2">
              <Shield size={16} color="gray" />
              <Text className="text-lg text-gray-400">Secure</Text>
            </View>

            <View className="flex-row items-center space-x-2">
              <Heart size={16} color="gray" />
              <Text className="text-lg text-gray-400">Trusted</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Welcome;
