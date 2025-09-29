import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import DateTimePickerComponent from "../components/Calendar/DateTimePicker";
import { useState, useEffect } from "react";
import OrderDateTime from "../utils/OrderDateTime";
import { Engineer } from "../type/Engineer";
import { Schedule } from "../type/Schedule";
import { fetchEngineer } from "../api/EngineerListApi";
import { fetchSchedules } from "../api/ScheduleApi";

const Test = () => {
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split("T")[0] // YYYY-MM-DD 형식으로 초기화
  );
  const [engineers, setEngineers] = useState<Engineer[]>([]);
  const [allSchedules, setAllSchedules] = useState<Schedule[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
        // 기사 목록과 모든 스케줄을 동시에 가져옴
        const engineersData = await fetchEngineer();
        const schedulesData = await fetchSchedules();

        setEngineers(engineersData);
        setAllSchedules(schedulesData);
        setError(null);
      } catch (err) {
        setError("데이터를 불러오는데 실패했습니다.");
        Alert.alert("오류", "데이터를 불러오는데 실패했습니다.");
      } finally {
        setIsLoading(false);
      }
    };

    getData();
  }, []); // 컴포넌트 마운트 시 한 번만 호출

  const handleDateChange = (newDate: string) => {
    setSelectedDate(newDate);
  };

  const renderScheduleItem = (schedule: Schedule) => {
    const { timeRange } = OrderDateTime({ orderDate: schedule.orderDate });

    return (
      <View key={schedule.orderId} style={styles.scheduleItem}>
        <Text style={styles.scheduleText}>시간: {timeRange}</Text>
        <Text style={styles.scheduleText}>고객: {schedule.customerName}</Text>
        <Text style={styles.scheduleText}>주소: {schedule.customerAddr}</Text>
        <View style={styles.itemContainer}>
          {schedule.orderItems.map((item, index) => (
            <Text key={index} style={styles.itemText}>
              - {item.product} ({item.count}개)
            </Text>
          ))}
        </View>
      </View>
    );
  };

  const renderEngineerCard = (engineer: Engineer) => {
    // 해당 기사의 오늘 스케줄 필터링
    const engineerSchedules = allSchedules.filter(
      (schedule) =>
        schedule.orderDate.startsWith(selectedDate) &&
        schedule.engineerId === engineer.engineerId
    );
    // 시간순으로 스케줄 정렬
    const sortedSchedules = engineerSchedules.sort((a, b) => {
      const timeA = a.orderDate.split(" ")[1];
      const timeB = b.orderDate.split(" ")[1];
      return timeA.localeCompare(timeB);
    });

    return (
      <View key={engineer.engineerId} style={styles.engineerCard}>
        <Text style={styles.engineerName}>{engineer.engineerName}</Text>
        <Text style={styles.engineerDetail}>
          {engineer.engineerPhone} | {engineer.engineerAddr}
        </Text>
        <View style={styles.scheduleList}>
          {sortedSchedules.length > 0 ? (
            sortedSchedules.map(renderScheduleItem)
          ) : (
            <Text style={styles.noScheduleText}>
              해당 날짜에 스케줄이 없습니다.
            </Text>
          )}
        </View>
      </View>
    );
  };

  // 조건에 맞는 기사들만 필터링 후 스케줄 수에 따라 정렬
  const filteredAndSortedEngineers = engineers
    .filter(
      (eng) =>
        !eng.isSeasonOff &&
        !eng.engineerHoliday.includes(selectedDate) &&
        !eng.engineerDayoff.includes(selectedDate)
    )
    .sort((a, b) => {
      const schedulesA = allSchedules.filter(
        (s) =>
          s.engineerId === a.engineerId && s.orderDate.startsWith(selectedDate)
      ).length;
      const schedulesB = allSchedules.filter(
        (s) =>
          s.engineerId === b.engineerId && s.orderDate.startsWith(selectedDate)
      ).length;
      return schedulesB - schedulesA; // 스케줄 많은 순으로 내림차순 정렬
    });

  return (
    <View style={styles.container}>
      <DateTimePickerComponent onDateChange={handleDateChange} />
      {isLoading ? (
        <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : (
        <ScrollView style={styles.mainContent}>
          {filteredAndSortedEngineers.length > 0 ? (
            filteredAndSortedEngineers.map(renderEngineerCard)
          ) : (
            <Text style={styles.noEngineerText}>
              해당 날짜에 일정이 가능한 기사가 없습니다.
            </Text>
          )}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#f0f2f5",
  },
  mainContent: {
    flex: 1,
    marginTop: 20,
  },
  engineerCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  engineerName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  engineerDetail: {
    fontSize: 14,
    color: "#777",
    marginBottom: 15,
  },
  scheduleList: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 10,
  },
  scheduleItem: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 6,
    marginBottom: 10,
  },
  scheduleText: {
    fontSize: 14,
    color: "#333",
  },
  itemContainer: {
    marginTop: 8,
    paddingTop: 8,
  },
  itemText: {
    fontSize: 12,
    color: "#555",
  },
  noScheduleText: {
    textAlign: "center",
    fontSize: 14,
    color: "#888",
    paddingVertical: 15,
  },
  noEngineerText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#888",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    textAlign: "center",
    fontSize: 16,
    color: "red",
    marginTop: 20,
  },
});

export default Test;
