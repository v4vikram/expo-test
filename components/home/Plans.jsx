// app/PlansScreen.tsx
import { plans } from "@/data/gym";
import { LinearGradient } from "expo-linear-gradient";
import { FlatList, Text, TouchableOpacity, View } from "react-native";

export const Plans = () => {
  const handlePayment = (id) => {
    console.log("Buy plan:", id);
    // integrate Razorpay/Stripe here
  };

  const renderPlan = ({ item }) => (
    <View className="mb-4 rounded-2xl overflow-hidden shadow-lg">
      <LinearGradient
        colors={["#1a1b35", "#9f1ef2", "#e937a8"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="p-6"
      >
        <Text className="text-2xl font-bold text-white mb-2">{item.name}</Text>
        <Text className="text-lg text-white/90 mb-2">{item.description}</Text>
        <Text className="text-lg text-white/90 mb-4">
          Price: ₹{item.price} ({item.durationDays} days)
        </Text>

        {/* Features */}
        {item.features.map((feature, i) => (
          <Text key={i} className="text-lg text-white mb-1">
            ✔ {feature}
          </Text>
        ))}

        <TouchableOpacity
          onPress={() => handlePayment(item._id)}
          className="mt-4 bg-white rounded-full px-6 py-4"
        >
          <Text className="text-purple-600 font-extrabold text-xl text-center">
            Buy Now
          </Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );

  return (
    <View className="flex-1 bg-white px-4 py-6">
      <Text className="text-2xl font-bold text-gray-800 mb-6">
        Explore Plans
      </Text>
    
        <FlatList
          data={plans}
          keyExtractor={(item) => item._id}
          renderItem={renderPlan}
          numColumns={1} // change to 2 for grid
          showsVerticalScrollIndicator={true}
        />
    </View>
  );
};
