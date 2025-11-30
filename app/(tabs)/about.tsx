import B from "@/components/b";
import { View, Text } from "react-native";

export default function About() {
  const sym = "</D>"
  return (
    <View style={{ flex: 1, }}>
      <View style={{padding:10, backgroundColor: "forestgreen"}}>
          <Text style={{fontSize: 32, color: "azure"}}>
            Ilova haqida
        </Text>
      </View>
        <View style={{padding: 10, backgroundColor: "azure"}}>
          <Text style={{fontSize: 18}}>
            <B>Qit`a App</B> - ilovasida siz dunyodagi barcha qit`alar haqida ma`lumotlar, faktlar, rekordlar haqidagi ma`lumotlarga ega bo`lasiz.
          </Text>
          
        </View>
        <View style={{padding: 10, backgroundColor: "azure"}}>
          <Text style={{fontSize: 18}}>
            Muallif: <B>{sym}</B>
          </Text>

        </View>
    </View>
  );
}
