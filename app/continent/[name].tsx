import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { continents } from "../data/continents";
import { Ionicons } from "@expo/vector-icons";
import B from "@/components/b";

export default function ContinentPage() {
  const { name } = useLocalSearchParams();
  const item = continents.find((c) => c.name === name);
  // const router = useRoute()
  if (!item) {
    return <Text>Topilmadi</Text>;
  }

  return (
    <ScrollView style={styles.container}
    showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerTitle}>
        <Ionicons style={styles.headerIcons}
        onPress={() => 
          router.push({
            pathname: "/continentList"
          })
        }        
        name="exit" size={32} />
        <Text style={{fontSize: 30, fontFamily: "Roboto Medium", color: "azure",}}>
          {name} qit`asi
        </Text>
      </View>
      <View style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <Image source={item.image} style={styles.img} />
        <View style={styles.infoContainer}>
          {/* <Text style={styles.name}>{item.name}</Text> */}
          <View style={styles.detailsContainer}>
            <Text style={styles.detail}>
              <Ionicons name="people" style={styles.symbol} />
              <B>Aholisi:</B> {item.population} kishi</Text>
            <Text style={styles.detail}><Ionicons name="map" style={styles.symbol} /><B>Maydoni:</B> {item.area}</Text>
          </View>
        </View>
      </View>
      <View>
        {item.countryCount ? (
          <Text style={[
          styles.text, styles.card
        ]}>
          <Ionicons name="flag" style={styles.symbol} /> Davlatlar soni: {item.countryCount} ta
        </Text>
        ) : null}
        <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="water" style={styles.symbol} />Dengizlar soni: {item.seaCount} ta
        </Text>
        {item.riverCount ? (
          <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="water-outline" style={styles.symbol} />Daryolar soni: {item.riverCount} ta
        </Text>
        ) : null}
        {item.maxRiver ? (
          <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="water-outline" style={styles.symbol} />Eng uzun daryosi: {item.maxRiver?.name} daryosi ({item.maxRiver?.country}, {item.maxRiver?.length})</Text>
        ) : null}
        {item.bigLake ? (
          <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="ellipse" style={styles.symbol} />Eng katta ko`l: {item.bigLake?.name} ko`li ({item.bigLake?.country}, {item.bigLake?.area})
        </Text>
        ) : null}
        <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="water" style={styles.symbol} />Eng katta dengiz: {item.bigSea?.name} dengiz (Chegaralar: {item.bigSea?.bordered}, maydoni: {item.bigSea?.area})
        </Text>
        {item.bigDesert ? (
          <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="sunny-outline" style={styles.symbol} />Eng katta cho`l: {item.bigDesert?.name} cho`li ({item.bigDesert?.country}, {item.bigDesert?.area})</Text>
        ) : null}
        {item.bigForest ? (
          <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="leaf" style={styles.symbol} />Eng katta o`rmon: {item.bigForest?.name} o`rmoni ({item.bigForest?.country}, {item.bigForest?.area})
        </Text>
        ) : null}
        <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="snow" style={styles.symbol} />Eng sovuq mintaqasi: {item.coldRegion?.city} ({item.coldRegion?.country}, {item.coldRegion?.temperatura}) 
        </Text>
        <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="flame" style={styles.symbol} />Eng issiq mintaqasi: {item.hotRegion?.city} ({item.hotRegion.country}) {item.hotRegion.temperatura}</Text>
        <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="arrow-up" style={styles.symbol} />Eng baland nuqtasi: {item.maxHeight.name} ({item.maxHeight.mountain}, {item.maxHeight.country}, {item.maxHeight.height})</Text>
        <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="arrow-down" style={styles.symbol} />Eng past nuqtasi:{item.minHeight.name} ({item.minHeight.country}, {item.minHeight.height})</Text>
        {item.bigCountry ? (
          <>
          <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="resize" style={styles.symbol} />Eng katta davlati: {item.bigCountry?.name} ({item.bigCountry?.area})</Text>
        <Text style={[
          styles.text, styles.card
        ]}><Ionicons name="remove-circle" style={styles.symbol} />Eng kichik davlati: {item.smallCountry?.name} ({item.smallCountry?.area})</Text>
        
        </>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, },
  img: { borderRadius: 10, height: 150, width: 150,  },
  title: { fontSize: 42, fontWeight: "bold", marginVertical: 15 },
  headerTitle: { fontSize: 26, flexDirection: "row", backgroundColor: "green", alignItems: "center", fontWeight: "bold", gap: 10, borderBottomWidth: 2, paddingVertical: 12, paddingHorizontal: 10 },
  text: { fontSize: 18, marginVertical: 2 },
  headerIcons: {
    color: "azure",
    fontSize: 32,
    transform: "rotate(-180deg)"
  },
  symbol: {
    fontSize: 24,
    color: "forestgreen"
  },
  desc: { fontSize: 16, marginTop: 15, lineHeight: 22 },
  infoContainer: {
    marginVertical: 20,
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#f0f4f8", 
    shadowColor: "#005b6bff",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3, 
  },
  card: {
    marginVertical: 6,
    padding: 8,
    borderRadius: 10,
    backgroundColor: "#f0f4f8", 
    shadowColor: "#005b6bff",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3, 
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1a1a1a",
  },
  detailsContainer: {
    flexDirection: "column",
  },
  detail: {
    fontSize: 18,
    marginVertical: 3,
    color: "#555",
  },
});
