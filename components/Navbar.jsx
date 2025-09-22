import {
  ArrowLeft,
  Bell,
  Dumbbell,
  LogIn,
  LogOut,
  Settings,
  User,
} from "lucide-react-native";
import { useState } from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";
// import { useAuthStore } from "@/store/useAuthStore"; // same Zustand store
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router"; // if you're using expo-router

const Navbar = () => {
  //   const { logout, getMe, user } = useAuthStore();
  const [settingsVisible, setSettingsVisible] = useState(false);
  const router = useRouter();
  const user = null;

  //   useEffect(() => {
  //     getMe();
  //   }, []);

  return (
    <LinearGradient
      colors={["#1a1b35", "#9f1ef2", "#e937a8"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className=""
    >
      <View className="px-4 pt-8 pb-3 flex-row items-center justify-between shadow-lg">
        {/* Left Logo / Title */}
        <View className="flex-row gap-2 items-center space-x-3">
          <View className="w-10 h-10 bg-white/20 rounded-full items-center justify-center">
            <Dumbbell size={24} color="white" />
          </View>
          <View>
            <Text className="text-xl font-bold text-white">GymPass</Text>
            <Text className="text-xs text-white/80">
              Don't skip today's workout
            </Text>
          </View>
        </View>

        {/* Right Side */}
        <View className="flex-row gap-2 space-x-2">
          {/* Notifications */}
          <TouchableOpacity className="w-10 h-10 bg-white/20 rounded-full items-center justify-center">
            <Bell size={20} color="white" />
          </TouchableOpacity>

          {/* Settings */}
          <TouchableOpacity
            onPress={() => setSettingsVisible(true)}
            className="w-10 h-10 bg-white/20 rounded-full items-center justify-center"
          >
            <Settings size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Settings Modal */}
        <Modal
          visible={settingsVisible}
          animationType="slide"
          transparent
          onRequestClose={() => setSettingsVisible(false)}
        >
          <View className="flex bg-white  z-50 w-full h-1/4 absolute bottom-0 shadow-xl">
            <TouchableOpacity
              onPress={() => setSettingsVisible(false)}
              className="bg-gray-500 rounded-full w-6 h-6 flex items-center justify-center"
              // style={{ width: 35, height: 35 }}
            >
              <ArrowLeft size={16} color="white" />
            </TouchableOpacity>

            <View className="bg-white rounded-t-2xl  relative z-50 w-full h-full">
              {user ? (
                <>
                  <Text className="text-gray-700 text-sm font-medium border-b pb-2 mb-2">
                    👋 Hello,{" "}
                    <Text className="font-semibold">{user?.name}</Text>
                  </Text>

                  {/* Profile */}
                  <TouchableOpacity
                    onPress={() => {
                      setSettingsVisible(false);
                      router.push("/auth");
                    }}
                    className="flex-row items-center gap-2 px-3 py-2 rounded-lg"
                  >
                    <User size={18} color="#333" />
                    <Text className="text-gray-800">Profile</Text>
                  </TouchableOpacity>

                  {/* Logout */}
                  <TouchableOpacity
                    onPress={() => {
                      setSettingsVisible(false);
                      logout();
                    }}
                    className="flex-row items-center gap-2 px-3 py-2 rounded-lg"
                  >
                    <LogOut size={18} color="red" />
                    <Text className="text-red-600">Logout</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  {/* Login */}
                  <TouchableOpacity
                    onPress={() => {
                      setSettingsVisible(false);
                      router.push("/auth");
                    }}
                    className="flex-row items-center gap-2 px-3 py-2 rounded-lg"
                  >
                    <LogIn size={18} color="green" />
                    <Text className="text-green-600">Login</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </LinearGradient>
  );
};

export default Navbar;
