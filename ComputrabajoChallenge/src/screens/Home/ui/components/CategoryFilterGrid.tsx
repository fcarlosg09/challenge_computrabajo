//#region Dependencies
import {
  View,
  Text,
  StyleSheet,
  ScrollView
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { categoryColors, categoryIcons } from "../../../../constants/constants";
import { Category } from "../../../../types/categories.models";
import ButtonInteractive from "../../../../components/common/ButtonInteractive";
import { ComponentProps } from 'react';
//#endregion

//#region Types
type IoniconsName = ComponentProps<typeof Ionicons>['name'];

interface Props {
  categories: Category[];
  selectedId: string | number;
  onSelect: (id: string) => void;
}
//#endregion

export default function CategoryFilterGrid({
    categories,
    selectedId,
    onSelect,
}: Props) {
    //#region Render
    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.grid}>
                {categories.map((item) => {
                    const active = 
                        selectedId 
                            ? selectedId === item.slug 
                            : item.slug === 'all';

                    const key = String(
                        item.slug || item.id || item.name || ""
                    )
                        .toLowerCase()
                        .trim()
                        .replace(/\s+/g, "-");

                    const keyFromName = String(item.name || "")
                        .toLowerCase()
                        .trim()
                        .replace(/\s+/g, "-");

                    const color =
                        categoryColors[key] ||
                        categoryColors[keyFromName] ||
                        categoryColors["all-others"];

                    const iconNameString =
                        categoryIcons[key] ||
                        categoryIcons[keyFromName] ||
                        categoryIcons[String(item.id)] ||
                        "briefcase";

                    // Forzamos el tipado correcto de forma segura con un fallback válido
                    const icon: IoniconsName = iconNameString as IoniconsName;

                    return (
                        <ButtonInteractive
                            key={item.id}
                            onPress={() => onSelect(item.slug)}
                            active={active}
                            activeColor={color.primary}
                        >
                            <View
                                style={[
                                styles.iconWrap,
                                { backgroundColor: color.bg },
                                active && styles.iconWrapActive,
                                ]}
                            >
                                <Ionicons
                                    name={icon}
                                    size={22}
                                    color={active ? "#FFFFFF" : color.text}
                                />
                            </View>

                            <Text
                                numberOfLines={2}
                                style={[
                                    styles.text,
                                    active && styles.textActive,
                                ]}
                            >
                                {item.name}
                            </Text>

                            {active && <View style={styles.dot} />}
                        </ButtonInteractive>
                    );
                })}
            </View>
        </ScrollView>
    );
    //#endregion
}

//#region Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
        marginTop: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: "800",
        marginBottom: 16,
        color: "#111827",
    },
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        paddingBottom: 40,
    },
    iconWrap: {
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },
    iconWrapActive: {
        backgroundColor: "rgba(255,255,255,0.25)",
    },
    text: {
        fontSize: 12,
        fontWeight: "700",
        textAlign: "center",
        color: "#374151",
    },
    textActive: {
        color: "#fff",
        fontWeight: "900",
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginTop: 6,
        backgroundColor: "#fff",
        opacity: 0.9,
    }
});
//#endregion