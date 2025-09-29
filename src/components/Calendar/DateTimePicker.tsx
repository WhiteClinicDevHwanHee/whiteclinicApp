import React, { useState } from "react";
import {
  Platform,
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Button,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

type DateTimePickerProps = {
  onDateChange: (date: string) => void;
};

const DateTimePickerComponent = ({ onDateChange }: DateTimePickerProps) => {
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);

  const onChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === "ios");
    setDate(currentDate);

    if (onDateChange) {
      onDateChange(formatDate(currentDate));
    }
    setShow(false); // 날짜 선택 후 피커 닫기
  };

  const showPicker = () => {
    setShow(true);
  };

  const addDay = (num: number) => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + num);
    setDate(newDate);
    onDateChange(formatDate(newDate));
  };

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.dateControlContainer}>
        <Button title="<<" onPress={() => addDay(-1)} />
        <TouchableOpacity onPress={showPicker} style={styles.button}>
          <Text style={styles.buttonText}>{formatDate(date)}</Text>
        </TouchableOpacity>
        <Button title=">>" onPress={() => addDay(1)} />
      </View>
      {show && (
        <DateTimePicker
          testID="datePicker"
          value={date}
          mode="date"
          is24Hour={true}
          display="default" // iOS와 Android 모두 모달로 표시
          onChange={onChange}
          locale="ko-KR"
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    flexDirection: "column", // 위아래로 정렬
    alignItems: "stretch",
  },
  dateControlContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    flex: 1,
    marginHorizontal: 5,
  },
  buttonText: {
    color: "#333",
    fontSize: 16,
    textAlign: "center",
  },
});

export default DateTimePickerComponent;
