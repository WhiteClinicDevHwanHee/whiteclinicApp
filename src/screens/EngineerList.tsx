import { useEffect, useState } from "react";
import {
  Alert,
  TouchableOpacity,
  FlatList,
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { fetchEngineer } from "../api/EngineerListApi";
import { Engineer } from "../type/Engineer";

const EngineerList = () => {
  const [engineers, setEngineers] = useState<Engineer[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchEngineers = async () => {
      try {
        const data = await fetchEngineer();
        setEngineers(data);
      } catch (err) {
        console.error("Failed to fetch engineers:", err);
        setError("기사 목록을 불러오는데 실패했습니다.");
        Alert.alert("Error", "기사 목록을 불러오는데 실패했습니다.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchEngineers();
  }, []);
  const handleEngineerPress = (engineer: Engineer) => {
    // 기사 항목을 탭했을 때 상세 정보를 보여주는 기능
    Alert.alert(
      "기사 정보",
      `이름: ${engineer.engineerName}\n전화번호: ${engineer.engineerPhone}\n주소: ${engineer.engineerAddr}`
    );
  };

  const renderItem = ({ item }: { item: Engineer }) => (
    <TouchableOpacity onPress={() => handleEngineerPress(item)}>
      <View style={styles.itemContainer}>
        <Text style={styles.name}>{item.engineerName}</Text>
        <Text style={styles.phone}>{item.engineerPhone}</Text>
        <Text style={styles.address}>{item.engineerAddr}</Text>
        <Text style={styles.address}>{item.engineerId}</Text>
      </View>
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>기사 목록을 불러오는 중...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>기사 리스트</Text>
      <FlatList
        data={engineers}
        renderItem={renderItem}
        keyExtractor={(item) => item.engineerPhone} // 전화번호를 고유 키로 사용
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  listContainer: {
    paddingBottom: 20,
  },
  itemContainer: {
    backgroundColor: "#ffffff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  phone: {
    fontSize: 14,
    color: "#555",
  },
  address: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "red",
    fontSize: 16,
  },
});

export default EngineerList;
