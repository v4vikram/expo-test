// app/PlansScreen.tsx
import { FlatList, Text, TouchableOpacity, View } from "react-native";

const dummyPlans = [
  {
    _id: "68b038cc935b69a99adc2a73",
    name: "Monthly Plan",
    planCode: "MONTHLY_2500",
    price: 2500,
    currency: "INR",
    durationDays: 30,
    description: "Access to all gyms for 1 month",
    features: ["Unlimited gym access"],
    isActive: true,
  },
  {
    _id: "68b02386ff9e1b6617c77b8d",
    name: "Quarterly Plan",
    planCode: "QUARTERLY_5000",
    price: 5000,
    currency: "INR",
    durationDays: 90,
    description: "Access to all gyms for 3 months",
    features: ["Unlimited gym access", "Priority support"],
    isActive: true,
  },
  {
    _id: "68b69d11438a79306fd34779",
    name: "Premium Plan",
    planCode: "PREMIUM_8000",
    price: 8000,
    currency: "INR",
    durationDays: 180,
    description: "Access to all gyms for 6 months with extra perks",
    features: [
      "Unlimited gym access",
      "Free consultation",
      "Priority booking",
    ],
    isActive: true,
  },
];

const PlansScreen = () => {
  const handlePayment = (id) => {
    console.log("Buy plan:", id);
    // integrate Razorpay/Stripe here
  };

  const renderPlan = ({ item }) => (
    <View className="m-2 rounded-2xl overflow-hidden shadow-lg">
      <View className="p-6 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500">
        <Text className="text-xl font-bold text-white mb-2">{item.name}</Text>
        <Text className="text-sm text-white/90 mb-2">{item.description}</Text>
        <Text className="text-sm text-white/90 mb-4">
          Price: ₹{item.price} ({item.durationDays} days)
        </Text>

        {/* Features */}
        {item.features.map((feature, i) => (
          <Text key={i} className="text-sm text-white mb-1">
            ✔ {feature}
          </Text>
        ))}

        <TouchableOpacity
          onPress={() => handlePayment(item._id)}
          className="mt-4 bg-white rounded-full px-6 py-2"
        >
          <Text className="text-purple-600 font-medium text-sm text-center">
            Buy Now
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-white px-4 py-6">
      <Text className="text-2xl font-bold text-gray-800 mb-6">
        Explore Plans
      </Text>

      <FlatList
        data={dummyPlans}
        keyExtractor={(item) => item._id}
        renderItem={renderPlan}
        numColumns={1} // change to 2 for grid
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default PlansScreen;
