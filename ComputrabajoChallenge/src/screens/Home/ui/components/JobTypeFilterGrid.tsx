//#region Dependencies
import {
  View,
  Text,
  StyleSheet,
  ScrollView
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { categoryColors, categoryIcons, jobTypeColors } from "../../../../constants/constants";
import ButtonInteractive from "../../../../components/common/ButtonInteractive";
import { ComponentProps } from 'react';
//#endregion

//#region Types
type IoniconsName = ComponentProps<typeof Ionicons>['name'];

interface Props {
  jobTypes: string[];
  selectedType: string;
  onSelect: (type: string) => void;
}
//#endregion

export default function JobTypeFilterGrid({
    jobTypes,
    selectedType,
    onSelect,
}: Props) {
    //#region Helper to Format Text
    const formatLabel = (text: string) => {
        return text
            .replace(/_/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());
    };
    //#endregion

    //#region Render
    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.grid}>
                {jobTypes.map((item) => {
                    const active =
                        selectedType
                            ? selectedType === item
                            : item === "all";

                    const key = String(item)
                        .toLowerCase()
                        .trim()
                        .replace(/\s+/g, "_")
                        .replace(/-/g, "_");

                    const color =
                        jobTypeColors[key] ||
                        {
                            primary: "#64748B",
                            bg: "#F8FAFC",
                            text: "#475569",
                        };

                    const getIconName = (jobKey: string): IoniconsName => {
                        if (jobKey.includes("full")) return "briefcase";
                        if (jobKey.includes("contract") || jobKey.includes("free")) return "document-text";
                        if (jobKey.includes("part")) return "time";
                        if (jobKey.includes("intern")) return "school";
                        return (categoryIcons[jobKey] as IoniconsName) || "ribbon";
                    };

                    const icon = getIconName(key);

                    return (
                        <ButtonInteractive
                            key={item}
                            onPress={() => onSelect(item)}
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
                                {formatLabel(item)}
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