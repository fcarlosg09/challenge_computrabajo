//#region Dependencies
import {
    StyleSheet,
    TextInput,
    View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
//#endregion

//#region Interface
interface SearchBarProps {
    value: string;
    onChangeText: (
        value: string
    ) => void;
    placeholder?: string;
}
//#endregion

export default function SearchBar({
    value,
    onChangeText,
    placeholder = "Search jobs...",
}: Readonly<SearchBarProps>) {
    //#region Render
    return (
        <View style={styles.container}>
            <Ionicons
                name="search"
                size={20}
                color="#888"
            />

            <TextInput
                style={styles.input}
                value={value}
                placeholder={placeholder}
                placeholderTextColor="#999"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                onChangeText={onChangeText}
            />
        </View>
    );
    //#endregion
}

//#region Styles
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        paddingHorizontal: 14,
        height: 50,
        borderWidth: 1,
        borderColor: "#E5E5E5",
        marginVertical: 10,
    },
    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: "#222",
    },
});
//#endregion