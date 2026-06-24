//#region Dependencies
import { View, Text, StyleSheet } from "react-native";
//#endregion

const EmptyState = () => {
    //#region Render
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>🔍</Text>

            <Text style={styles.title}>
                No jobs found
            </Text>

            <Text style={styles.description}>
                Try changing your search or filters.
            </Text>
        </View>
    );
    //#endregion
};

//#region Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
    },
    icon: {
        fontSize: 50,
    },
    title: {
        fontSize: 20,
        fontWeight: "700",
        marginTop: 12,
    },
    description: {
        marginTop: 8,
        color: "#6B7280",
        textAlign: "center",
    },
});
//#endregion

export default EmptyState;