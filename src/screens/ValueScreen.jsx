import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Button,
  Image,
  Alert,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

const ValueScreen = () => {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [peoplelooking, setPeoplelooking] = useState("Prototype: no live demand data.");

  const generateText = () => {
    setOutputText(
      "Automated valuation is a planned feature. Compare current secondhand listings for a price estimate."
    );
  };

  return (
    <ImageBackground
      source={require("../../assets/background.jpg")}
      style={styles.container}
    >
      <Text style={{ color: "white", textAlign: "center", fontSize: 30 }}>
        {peoplelooking}
      </Text>

      <View
        style={{
          justifyContent: "center",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      >
        <TextInput
          style={{
            height: 60,
            borderColor: "white",
            borderWidth: 1,
            color: "white",
            borderRadius: 10,
            padding: 10,
          }}
          onChangeText={setInputText}
          value={inputText}
          placeholder="e.g. iphone 11"
          placeholderTextColor="grey"
        />
        <TouchableOpacity
          style={{
            marginTop: 50,
            backgroundColor: "#98ff98",
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 10,
            alignItems: "center",
            justifyContent: "center",
          }}
          onPress={generateText}
        >
          <Text style={{ color: "white", fontSize: 20 }}>
            Check valuation availability
          </Text>
        </TouchableOpacity>
        <Text style={{ color: "white", fontSize: 20 }}>{outputText}</Text>
      </View>
    </ImageBackground>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});
export default ValueScreen;
