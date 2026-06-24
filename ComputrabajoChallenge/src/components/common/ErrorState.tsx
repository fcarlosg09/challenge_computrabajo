//#region Dependencies
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
//#endregion

interface Props {
    message: string;
    onRetry: () => void;
}

const ErrorState = ({
    message,
    onRetry,
}: Props) => {
    //#region Render
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>⚠️</Text>

            <Text style={styles.title}>
                Something went wrong
            </Text>

            <Text style={styles.message}>
                {message}
            </Text>

            <TouchableOpacity
                style={styles.button}
                onPress={onRetry}
            >
                <Text style={styles.buttonText}>
                    Try Again
                </Text>
            </TouchableOpacity>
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
        fontSize: 40,
    },
    title: {
        fontSize: 20,
        fontWeight: "700",
        marginTop: 12,
    },
    message: {
        textAlign: "center",
        color: "#6B7280",
        marginTop: 8,
    },
    button: {
        marginTop: 20,
        backgroundColor: "#111827",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 10,
    },
    buttonText: {
        color: "#FFF",
        fontWeight: "700",
    },
});
//#endregion

export default ErrorState;