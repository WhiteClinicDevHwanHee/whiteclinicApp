import React from "react";
import { View, Text, StyleSheet } from "react-native";

type OrderDateTimeProps = {
  orderDate: string;
};

const OrderDateTime = ({ orderDate }: OrderDateTimeProps) => {
  // 첫 번째 공백을 기준으로 날짜와 시간을 분리합니다.
  const firstSpaceIndex = orderDate.indexOf(" ");
  const date = orderDate.substring(0, firstSpaceIndex);
  const timeRange = orderDate.substring(firstSpaceIndex + 1);
  return { date, timeRange };
};

export default OrderDateTime;
