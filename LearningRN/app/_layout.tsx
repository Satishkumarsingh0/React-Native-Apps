import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const properties = [
  {
    id: 1,
    title: "Modern Villa",
    city: "Singaparna",
    price: 300009.99,
  },
  {
    id: 2,
    title: "Sea View lat",
    city: "Mayfa‘ah",
    price: 2234234.99,
  },
  {
    id: 3,
    title: "Studio Loft",
    city: "Sangongqiao",
    price: 601188.49,
  },
  {
    id: 4,
    title: "Ellis",
    city: "Açu",
    price: 29.99,
  },
  {
    id: 5,
    title: "Phyllis",
    city: "Campaka",
    price: 14.99,
  },
  {
    id: 6,
    title: "Roslyn",
    city: "São Tomé",
    price: 9.99,
  },
  {
    id: 7,
    title: "Kermy",
    city: "Beaufort",
    price: 4.99,
  },
  {
    id: 8,
    title: "Tobit",
    city: "Oguma",
    price: 14.99,
  },
  {
    id: 9,
    title: "Eugenie",
    city: "Tualeu",
    price: 4.49,
  },
  {
    id: 10,
    title: "Randy",
    city: "Qujiang",
    price: 99.99,
  },
];
export default function RootLayout() {
  return (
    <SafeAreaView style={{ backgroundColor: "#fff", flex: 1 }}>
      <View style={{ padding: 12 }}>
        <Text>Hii there</Text>
        <TextInput
          placeholder="name"
          placeholderTextColor="#912424"
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 8,
            padding: 10,
            marginTop: 12,
          }}
        />
        <TouchableOpacity
          style={{
            backgroundColor: "#2563eb",
            padding: 12,
            borderRadius: 8,
            marginTop: 10,
            alignItems: "center",
          }}
          onPress={() => alert("Searching")}
        >
          <Text
            style={{
              color: "aliceblue",
              fontWeight: "bold",
            }}
          >
            Search
          </Text>
        </TouchableOpacity>

        <FlatList
          data={properties}
          keyExtractor={(item) => item?.id}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <View
              style={{
                backgroundColor: "#f9f9f9",
                padding: 12,
                borderRadius: 10,
                marginBottom: 10,
              }}
            >
              <Text style={{ fontWeight: "bold" }}>{item?.title}</Text>
              <Text style={{ color: "#666" }}>{item?.city}</Text>
              <Text style={{ color: "#2563eb" }}>{item?.price}</Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}
