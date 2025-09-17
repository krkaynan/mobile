import React from "react";
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import PrimeVideoLogo from "../../assets/prime_video.png";
import AmazonLogo from "../../assets/amazon_logo.png";
import MovieTheWheel from "../../assets/movies/velozesefuriosos9.png";
import { styles } from "./style.js";
import { MoviesCard } from "../../components/MoviesCard/index.js";
import { MOVIESWATCHING } from "../../utils/moviesWatching.js";
import { MOVIESWATCH } from "../../utils/moviesWatch.js";
import { MOVIESCRIME } from "../../utils/moviesCrimes.js";

export const Home = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={PrimeVideoLogo} style={styles.primeLogoImg} />
        <Image source={AmazonLogo} style={styles.amazonLogoImg} />
      </View>

      <View style={styles.category}>
        <TouchableOpacity>
          <Text style={styles.categoryText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.categoryText}>TV Shows</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.categoryText}>Movies</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.categoryText}>Kids</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.movieText}>Acabaram de chegar</Text>

      <ScrollView>
        <TouchableOpacity style={styles.movieImageThumbnail}>
          <Image source={MovieTheWheel} />
        </TouchableOpacity>

        <Text style={styles.movieText}>Continue assistindo...</Text>

        <FlatList
          data={MOVIESWATCHING}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <MoviesCard movieURL={item.moviesURL} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.contentList}
        />

        <Text style={styles.movieText}>Filmes sobre crime</Text>

        <FlatList
          data={MOVIESCRIME}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <MoviesCard movieURL={item.moviesURL} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.contentList}
        />

        <Text style={styles.movieText}>Assista em outros idiomas</Text>

        <FlatList
          data={MOVIESWATCH}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <MoviesCard movieURL={item.moviesURL} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.contentList}
        />

      </ScrollView>

      {/* Rodapé com nome do usuário */}
      <View
        style={{
          alignItems: "center",
          paddingVertical: 12,
          borderTopWidth: 0.5,
          borderTopColor: "#e6e6e6",
          backgroundColor: "transparent",
        }}
      >
        <Text style={{ color: "#888", fontSize: 12 }}>Kaynan Raikkonen Martins Santos</Text>
      </View>
    </View>
  );
};
