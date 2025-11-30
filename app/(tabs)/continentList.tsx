import { View, Text, FlatList,  TouchableOpacity, StyleSheet, Image } from "react-native";
import { router } from "expo-router";
import { continents } from "../data/continents";
import { Ionicons } from "@expo/vector-icons";


export default function Home() {

  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
              <View style={styles.headerTop}>
                <Text style={styles.titleH}>🌍 Qit`alar Dunyosi</Text>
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
        <FlatList
                data={continents}
                style={styles.cardWrap}
                keyExtractor={(item) => item.name}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <TouchableOpacity
                  // style={styles.card}
                  style={[styles.card, {borderColor: item.contiClr}]}
                  onPress={() => 
                    router.push({
                      pathname: "/continent/[name]",
                      params: { name: item.name }
                    })
                  }
                >
                    <View style={styles.div}>
                      <Image 
                        source={item.image}
                        style={styles.img}
                      />
                      <Text style={[styles.name, {color: item.contiClr}]}>{item.name}</Text>
                    </View>
                    <Ionicons name="log-in-outline" size={32} style={{color: item.contiClr}} />
                </TouchableOpacity>
                )}
      />
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1,},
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
  titleH: {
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
  headerIcons: {
    color: "azure",
    fontSize: 32,
    
  },
  iconButton: {
    padding: 4,
  },
  title: { fontSize: 26, flexDirection: "row", backgroundColor: "green", alignItems: "center", justifyContent: "space-between", fontWeight: "bold", borderBottomWidth: 2, paddingVertical: 12, paddingHorizontal: 10 },
  card: { width: "100%", borderWidth: 2, flexDirection: "row", gap: 10, justifyContent: "space-between", alignItems: "center", marginBottom: 20, padding: 12, borderRadius: 7},
  img: { width: 60, height: 60, borderRadius: 10, backgroundColor: "teal" },
  name: { fontSize: 22, fontWeight: "bold", fontFamily: "Roboto Medium" },
  cardWrap: {padding: 10},
  div: { flexDirection: "row", gap: 10, alignItems: "center"}
  
});
