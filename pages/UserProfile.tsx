import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";

export default function ProfileScreen() {
  return (
    // เปลี่ยน bg-gray-100 เป็น bg-blue-50 เพื่อความสว่างแบบมีโทน
    <View className="flex-1 bg-blue-50"> 
      
      {/* 🌌 ส่วน Header Background - ใช้สี Dark Navy และขอบมนล่าง */}
      <View className="h-60 bg-gray-900 rounded-b-3xl p-5 pt-12">
        <Text className="text-4xl font-extrabold text-white">Profile</Text>
        <Text className="text-blue-300 mt-2 text-base">
          View and manage your personal details.
        </Text>
      </View>

      {/* Profile Card */}
      {/* เพิ่ม paddingBottom เพื่อให้มีพื้นที่เลื่อนด้านล่างเพียงพอ */}
      <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
        {/* ขยับ Card ขึ้นไปทับ Header มากขึ้น */}
        <View className="px-5 -mt-32">
          {/* ปรับปรุงเงาเป็น shadow-2xl และขอบมนเป็น rounded-3xl ให้โดดเด่น */}
          {/* ใช้เงาที่ดูนุ่มนวลและลึกขึ้น */}
          <View className="bg-white rounded-3xl p-6 shadow-2xl shadow-gray-500/30 border border-gray-200">
            
            {/* Profile Image */}
            <View className="items-center">
              <Image
                source={{ uri: "https://plus.unsplash.com/premium_photo-1688645554172-d3aef5f837ce?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmVwYWwlMjBtb3VudGFpbnxlbnwwfHwwfHx8MA%3D%3D" }}
                // เพิ่มขนาดภาพและใช้ border-4 border-white shadow-xl
                // เพิ่ม border-5 border-white และใช้เงาที่เข้มขึ้น
                className="w-36 h-36 rounded-full border-4 border-white shadow-2xl"
              />

              <Text className="mt-5 text-3xl font-bold text-gray-900">
                Sanhanat Charoenphol
              </Text>
              {/* ใช้สี Gold/Amber เพื่อความ Premium */}
              <Text className="text-amber-500 mt-1 font-semibold text-base">Premium Member since 2026</Text>

              {/* Edit Button (ใช้สี Navy Blue และเพิ่มเงา/ขนาดเล็กน้อย) */}
              <TouchableOpacity className="mt-6 bg-gray-800 py-3 px-10 rounded-full flex-row items-center shadow-lg shadow-gray-600/50 transform active:scale-95 transition duration-150 ease-in-out">
                <Text className="text-white font-semibold text-lg">Edit Profile</Text>
              </TouchableOpacity>
            </View>

            {/* Divider */}
            {/* ใช้สี Navy Blue จางๆ */}
            <View className="my-6 border-b border-gray-200" />

            {/* User Info (ปรับ space-y-5 เป็น space-y-0 และเพิ่ม padding แนวตั้งในแต่ละ View) */}
            <View className="space-y-0">

              {/* Email */}
              {/* เพิ่ม py-4 และ border-b */}
              <View className="py-4 border-b border-gray-100">
                <Text className="text-gray-500 mb-1 font-medium text-sm">Email Address</Text>
                <View className="flex-row items-center">
                  <Text className="ml-0 text-gray-800 font-bold text-base">charoenkiw@gmail.com</Text>
                </View>
              </View>

              {/* Phone */}
              <View className="py-4 border-b border-gray-100">
                <Text className="text-gray-500 mb-1 font-medium text-sm">Phone Number</Text>
                <View className="flex-row items-center">
                  <Text className="ml-0 text-gray-800 font-bold text-base">06X-XXX-XXXX</Text>
                </View>
              </View>

              {/* Address */}
              <View className="py-4 border-b border-gray-100">
                <Text className="text-gray-500 mb-1 font-medium text-sm">Residential Address</Text>
                <View className="flex-row items-start">
                  <Text className="ml-0 text-gray-800 leading-6 flex-1 font-bold text-base">
                    142 หมู่ 7 ต.สามควายเผือก อ.เมือง จ.นครปฐม 73000
                  </Text>
                </View>
              </View>

              {/* Gender */}
              <View className="py-4 border-b border-gray-100">
                <Text className="text-gray-500 mb-1 font-medium text-sm">Gender</Text>
                <View className="flex-row items-center">
                  <Text className="ml-0 text-gray-800 font-bold text-base">Male</Text>
                </View>
              </View>

              {/* Birthday (รายการสุดท้าย ไม่ต้องมี border-b) */}
              <View className="pt-4">
                <Text className="text-gray-500 mb-1 font-medium text-sm">Date of Birth</Text>
                <View className="flex-row items-center">
                  <Text className="ml-0 text-gray-800 font-bold text-base">23 September 2005</Text>
                </View>
              </View>

            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}