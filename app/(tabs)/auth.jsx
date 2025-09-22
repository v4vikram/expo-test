// GymPassAuthScreen.js
import Login from "@/components/auth/Login";
import Register from "@/components/auth/Register";
import Success from "@/components/auth/Success";
import Welcome from "@/components/auth/Welcome";
import React, { useState } from "react";
import { ActivityIndicator, View } from "react-native";

const GymPassAuthScreen = () => {
  const [currentPage, setCurrentPage] = useState("welcome"); // welcome | login | register | success
  const [isLoading, setIsLoading] = useState(false);

  // -------- Main Render --------
  return (
    <View className="bg-white relative h-full">
      {currentPage === "welcome" && <Welcome setCurrentPage={setCurrentPage} />}
      {currentPage === "login" && <Login setCurrentPage={setCurrentPage} />}
      {currentPage === "register" && (
        <Register setCurrentPage={setCurrentPage} />
      )}
      {currentPage === "success" && <Success setCurrentPage={setCurrentPage} />}

      {isLoading && (
        <View className="absolute inset-0 bg-white/90 flex justify-center items-center">
          <ActivityIndicator size="large" color="#4F46E5" />
        </View>
      )}
    </View>
  );
};

export default GymPassAuthScreen;
