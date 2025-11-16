// src/ui/HomeScreen.js
import React, { useState } from "react";
import { View, Text, Button, Picker, FlatList } from "react-native";
import { getRecommendedMovies } from "../api/movieApi";

const HomeScreen = () => {
  const [genre, setGenre] = useState("Romantic");
  const [mood, setMood] = useState("Happy");
  const [movies, setMovies] = useState([]);

  const handleRecommend = async () => {
    const recommended = await getRecommendedMovies(genre, mood);
    setMovies(recommended);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Select Genre:</Text>
      <Picker selectedValue={genre} onValueChange={(itemValue) => setGenre(itemValue)}>
        <Picker.Item label="Romantic" value="Romantic" />
        <Picker.Item label="Thriller" value="Thriller" />
        <Picker.Item label="Comedy" value="Comedy" />
        <Picker.Item label="Rom-Com" value="Rom-Com" />
      </Picker>

      <Text>Select Mood:</Text>
      <Picker selectedValue={mood} onValueChange={(itemValue) => setMood(itemValue)}>
        <Picker.Item label="Happy" value="Happy" />
        <Picker.Item label="Tense" value="Tense" />
        <Picker.Item label="Cheerful" value="Cheerful" />
      </Picker>

      <Button title="Get Recommendations" onPress={handleRecommend} />

      <FlatList
        data={movies}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 10 }}>
            <Text style={{ fontSize: 18 }}>{item.title}</Text>
            <Text>{item.genre} - {item.mood}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default HomeScreen;
