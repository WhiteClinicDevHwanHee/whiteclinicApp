// import { StatusBar } from "expo-status-bar";
// import { useEffect, useState } from "react";
// import { StyleSheet, Dimensions, ScrollView, Text, View } from "react-native";
// import * as Location from "expo-location";

// const SCREEN_WIDTH = Dimensions.get("window").width;
// console.log(SCREEN_WIDTH);

// export default function App() {
//   const [location, setLocation] = useState();
//   const [ok, setOk] = useState(true);
//   const ask = async () => {
//     const { granted } = await Location.requestForegroundPermissionsAsync();
//     granted ? setOk(true) : setOk(false);
//     const {
//       coords: { latitude, longitude },
//     } = await Location.getCurrentPositionAsync();
//     const location = await Location.reverseGeocodeAsync({
//       latitude,
//       longitude,
//     });
//     console.log(location);
//   };
//   useEffect(() => {
//     ask();
//   }, []);
//   return (
//     <View style={styles.container}>
//       <StatusBar style="light" />
//       <View style={styles.city}>
//         <Text style={styles.cityName}>Seoul</Text>
//       </View>
//       <ScrollView
//         pagingEnabled
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.weather}
//       >
//         <View style={styles.day}>
//           <Text style={styles.temp}>27</Text>
//           <Text style={styles.description}>sunny</Text>
//         </View>
//         <View style={styles.day}>
//           <Text style={styles.temp}>27</Text>
//           <Text style={styles.description}>sunny</Text>
//         </View>
//         <View style={styles.day}>
//           <Text style={styles.temp}>27</Text>
//           <Text style={styles.description}>sunny</Text>
//         </View>
//         <View style={styles.day}>
//           <Text style={styles.temp}>27</Text>
//           <Text style={styles.description}>sunny</Text>
//         </View>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "tomato",
//   },
//   city: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   cityName: {
//     fontSize: 68,
//     color: "black",
//     fontWeight: 500,
//   },
//   weather: {},
//   day: {
//     width: SCREEN_WIDTH,
//     alignItems: "center",
//   },
//   temp: {
//     marginTop: 50,
//     fontSize: 178,
//   },
//   description: {
//     marginTop: -30,
//     fontSize: 60,
//   },
// });
