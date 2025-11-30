import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, ScrollView } from "react-native";
import { router } from "expo-router";
import { continents } from "../data/continents";
import { Ionicons } from "@expo/vector-icons";

interface WF {
  id: string,
  icon: string,
  title: string,
  description: string;
  color: string
}
export default function Home() {
  // Yangi ma'lumotlar
  const worldFacts = [
    {
      id: '1',
      icon: '🌊',
      title: 'Eng uzun daryo',
      description: 'Nil daryosi - 6,650 km',
      color: '#4CAF50'
    },
    {
      id: '2',
      icon: '🏔️',
      title: 'Eng baland tog\'',
      description: 'Everest - 8,848 metr',
      color: '#FF9800'
    },
    {
      id: '3', 
      icon: '🏜️',
      title: 'Eng katta cho\'l',
      description: 'Sahro cho\'li - 9,200,000 km²',
      color: '#795548'
    },
    {
      id: '4',
      icon: '🌋',
      title: 'Eng kuchli vulqon',
      description: 'Mauna Loa, Gavayi',
      color: '#F44336'
    }
  ];

  const popularCountries = [
    {
      id: '1',
      name: 'Yaponiya',
      capital: 'Tokio',
      population: '125M',
      emoji: 'JP'
    },
    {
      id: '2', 
      name: 'Fransiya',
      capital: 'Parij',
      population: '68M',
      emoji: 'FR'
    },
    {
      id: '3',
      name: 'AQSh',
      capital: 'Vashington',
      population: '331M',
      emoji: 'US'
    },
    {
      id: '4',
      name: 'Rossiya',
      capital: 'Moskva',
      population: '146.03M',
      emoji: 'RU'
    },
    {
      id: '5',
      name: 'Braziliya',
      capital: 'Braziliya',
      population: '213M',
      emoji: 'BR'
    }
  ];

  const renderFactCard = ({ item}) => (
    <View style={[styles.factCard, { backgroundColor: item.color }]}>
      <Text style={styles.factIcon}>{item.icon}</Text>
      <Text style={styles.factTitle}>{item.title}</Text>
      <Text style={styles.factDescription}>{item.description}</Text>
    </View>
  );


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>🌍 Qit`alar Dunyosi</Text>
          <View style={styles.headerIconsContainer}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="share-social" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="heart" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="settings-outline" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.subtitle}>Dunyo qit`alarini kashf eting</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.statsContent}
        >
          <View style={[styles.statCard, { backgroundColor: "#4CAF50" }]}>
            <Ionicons name="globe" size={28} color="white" />
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>Qit`a</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: "#2196F3" }]}>
            <Ionicons name="flag" size={28} color="white" />
            <Text style={styles.statNumber}>195</Text>
            <Text style={styles.statLabel}>Mamlakat</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: "#FF9800" }]}>
            <Ionicons name="people" size={28} color="white" />
            <Text style={styles.statNumber}>8.1 mlrd</Text>
            <Text style={styles.statLabel}>Aholi</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: "#9C27B0" }]}>
            <Ionicons name="water" size={28} color="white" />
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Okean</Text>
          </View>
        </ScrollView>
      </View>

      {/* Asosiy kontent */}
      <ScrollView 
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Dunyo faktlari */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🌎 Dunyo Rekordlari</Text>
          <FlatList
            data={worldFacts}
            renderItem={renderFactCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.factsList}
          />
        </View>

        {/* Mashhur mamlakatlar */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⭐ Mashhur Mamlakatlar</Text>
          <View style={styles.countriesList}>
            {popularCountries.map((country) => (
              <TouchableOpacity key={country.id} style={styles.countryCard}>
                <View style={styles.countryLeft}>
                  <Text style={styles.countryEmoji}>{country.emoji}</Text>
                  <View>
                    <Text style={styles.countryName}>{country.name}</Text>
                    <Text style={styles.countryCapital}>{country.capital}</Text>
                  </View>
                </View>
                <Text style={styles.countryPopulation}>{country.population}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Qit'alarga o'tish tugmasi */}
        <TouchableOpacity 
          style={styles.continentsButton}
          onPress={() => router.push('/continentList')}
        >
          <Ionicons name="globe-outline" size={28} color="white" />
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Qit`alarni Ko`rish</Text>
            <Text style={styles.buttonSubtitle}>Barcha 6 Qit`alar haqida ma`lumot shu yerda</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="white" />
        </TouchableOpacity>

        {/* Fun Facts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💡 Qiziqarli Faktlar</Text>
          <View style={styles.funFactsContainer}>
            <View style={styles.funFactItem}>
              <Text style={styles.funFactIcon}>🌏</Text>
              <Text style={styles.funFactText}>Yer yuzining 71% suv bilan qoplangan</Text>
            </View>
            <View style={styles.funFactItem}>
              <Text style={styles.funFactIcon}>🗻</Text>
              <Text style={styles.funFactText}>Eng issiq joy: Death Valley, AQSh</Text>
            </View>
            <View style={styles.funFactItem}>
              <Text style={styles.funFactIcon}>❄️</Text>
              <Text style={styles.funFactText}>Eng sovuq joy: Antarktida (-89.2°C)</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f8f9fa" 
  },
  header: {
    backgroundColor: "green",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontFamily: "Roboto Medium",
    color: "white",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    fontFamily: "Roboto Regular",
  },
  headerIconsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  iconButton: {
    padding: 4,
  },
  statsWrapper: {
    marginTop: -20,
    marginHorizontal: 15,
    height: 100,
  },
  statsContent: {
    paddingVertical: 5,
    gap: 12,
    paddingHorizontal: 5,
  },
  statCard: {
    width: 110,
    height: 90,
    borderRadius: 16,
    padding: 15,
    justifyContent: "space-between",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  statNumber: {
    fontSize: 20,
    fontFamily: "Roboto Bold",
    color: "white",
  },
  statLabel: {
    fontSize: 12,
    color: "white",
    fontFamily: "Roboto Medium",
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 15,
  },
  section: {
    marginTop: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: "Roboto Bold",
    color: "#333",
    marginBottom: 15,
  },
  factsList: {
    gap: 12,
    paddingRight: 15,
  },
  factCard: {
    width: 160,
    height: 140,
    borderRadius: 16,
    padding: 15,
    justifyContent: "space-between",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  factIcon: {
    fontSize: 32,
  },
  factTitle: {
    fontSize: 16,
    fontFamily: "Roboto Bold",
    color: "white",
  },
  factDescription: {
    fontSize: 14,
    color: "white",
    fontFamily: "Roboto Regular",
    opacity: 0.9,
  },
  countriesList: {
    gap: 10,
  },
  countryCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  countryLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  countryEmoji: {
    fontSize: 28,
  },
  countryName: {
    fontSize: 16,
    fontFamily: "Roboto Medium",
    color: "#333",
  },
  countryCapital: {
    fontSize: 14,
    color: "#666",
    fontFamily: "Roboto Regular",
  },
  countryPopulation: {
    fontSize: 14,
    fontFamily: "Roboto Medium",
    color: "#2196F3",
  },
  continentsButton: {
    backgroundColor: "green",
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 25,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  buttonTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  buttonTitle: {
    fontSize: 18,
    fontFamily: "Roboto Bold",
    color: "white",
  },
  buttonSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    fontFamily: "Roboto Regular",
    marginTop: 2,
  },
  funFactsContainer: {
    gap: 12,
  },
  funFactItem: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  funFactIcon: {
    fontSize: 24,
  },
  funFactText: {
    fontSize: 14,
    fontFamily: "Roboto Regular",
    color: "#333",
    flex: 1,
  },
});