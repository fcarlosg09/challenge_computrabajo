//#region Dependencies
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
//#endregion

const LoadingState = () => {
    //#region Render
    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" />
            <Text style={styles.text}>
                Loading jobs...
            </Text>
        </View>
    );
    //#endregion
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        marginTop: 12,
        fontSize: 14,
        color: "#6B7280",
    },
});

export default LoadingState;