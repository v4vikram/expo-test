// GymPassAuthScreen.js
import Checkbox from "expo-checkbox";
import { Formik } from "formik";
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User } from "lucide-react-native";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const Register = ({ setCurrentPage }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        agreeTerms: false,
      }}
      // validationSchema={registerSchema}
      onSubmit={async (values, { setErrors }) => {
        // try {
        //   console.log(values);
        //   // setIsLoading(true);
        //   // const res = await register(values);
        //   // if (res.status === 201) {
        //   //   setCurrentPage("success");
        //   // }
        // } catch (e) {
        //   setErrors({ email: "Email already exists" });
        // } finally {
        //   setIsLoading(false);
        // }
      }}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
        setFieldValue,
      }) => (
        <View className="flex justify-center h-full">
          <ScrollView className="flex px-6">
            {/* Header */}
            <View className="flex-row items-center justify-between mb-6">
              <TouchableOpacity
                onPress={() => setCurrentPage("welcome")}
                className="p-2 bg-gray-200 rounded-full"
              >
                <ArrowLeft size={20} />
              </TouchableOpacity>
              <Text className="text-2xl font-bold text-gray-800">
                Create Account
              </Text>
              <View className="w-8" />
            </View>

            {/* Full Name */}
            <View className="mb-4">
              <Text className="text-gray-700 mb-1">Full Name</Text>
              <View className="flex-row items-center border-2 border-gray-300 rounded-2xl px-4">
                <User size={20} color="gray" />
                <TextInput
                  className="flex-1 px-2 py-3"
                  placeholder="Enter your name"
                  onChangeText={handleChange("name")}
                  onBlur={handleBlur("name")}
                  value={values.name}
                />
              </View>
              {touched.name && errors.name && (
                <Text className="text-red-500">{errors.name}</Text>
              )}
            </View>

            {/* Email */}
            <View className="mb-4">
              <Text className="text-gray-700 mb-1">Email</Text>
              <View className="flex-row items-center border-2 border-gray-300 rounded-2xl px-4">
                <Mail size={20} color="gray" />
                <TextInput
                  className="flex-1 px-2 py-3"
                  placeholder="Enter your email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onChangeText={handleChange("email")}
                  onBlur={handleBlur("email")}
                  value={values.email}
                />
              </View>
              {touched.email && errors.email && (
                <Text className="text-red-500">{errors.email}</Text>
              )}
            </View>

            {/* Password */}
            <View className="mb-4">
              <Text className="text-gray-700 mb-1">Password</Text>
              <View className="flex-row items-center border-2 border-gray-300 rounded-2xl px-4">
                <Lock size={20} color="gray" />
                <TextInput
                  className="flex-1 px-2 py-3"
                  placeholder="Enter password"
                  secureTextEntry={!showPassword}
                  onChangeText={handleChange("password")}
                  onBlur={handleBlur("password")}
                  value={values.password}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </TouchableOpacity>
              </View>
              {touched.password && errors.password && (
                <Text className="text-red-500">{errors.password}</Text>
              )}
            </View>

            {/* Confirm Password */}
            <View className="mb-4">
              <Text className="text-gray-700 mb-1">Confirm Password</Text>
              <View className="flex-row items-center border-2 border-gray-300 rounded-2xl px-4">
                <Lock size={20} color="gray" />
                <TextInput
                  className="flex-1 px-2 py-3"
                  placeholder="Confirm password"
                  secureTextEntry={!showConfirmPassword}
                  onChangeText={handleChange("confirmPassword")}
                  onBlur={handleBlur("confirmPassword")}
                  value={values.confirmPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </TouchableOpacity>
              </View>
              {touched.confirmPassword && errors.confirmPassword && (
                <Text className="text-red-500">{errors.confirmPassword}</Text>
              )}
            </View>

            {/* Terms */}
            <View className="flex-row items-center mb-4">
              <Checkbox
                value={values.agreeTerms}
                onValueChange={(newValue) =>
                  setFieldValue("agreeTerms", newValue)
                }
                color={values.agreeTerms ? "#4630EB" : undefined}
              />
              <Text>I agree to the Terms and Privacy Policy</Text>
            </View>
            {touched.agreeTerms && errors.agreeTerms && (
              <Text className="text-red-500">{errors.agreeTerms}</Text>
            )}

            {/* Submit */}
            <TouchableOpacity
              onPress={handleSubmit}
              // disabled={isLoading}
              className="btn-g py-4 rounded-2xl mb-4"
            >
              <Text className="text-white font-bold text-center">
                Create Account
              </Text>
            </TouchableOpacity>

            <Text className="text-center text-gray-600 mb-8">
              Already have an account?{" "}
              <Text
                onPress={() => setCurrentPage("login")}
                className="text-primary font-bold"
              >
                Sign In
              </Text>
            </Text>
          </ScrollView>
        </View>
      )}
    </Formik>
  );
};

export default Register;
