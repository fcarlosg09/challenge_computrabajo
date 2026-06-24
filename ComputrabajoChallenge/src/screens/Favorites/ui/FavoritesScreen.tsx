//#region Dependencies
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import useJobsStore from "../../../store/jobs.store";
import JobCard from "../../Home/ui/components/JobCard";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/AppNavigator";
import { useNavigation } from "@react-navigation/native";
//#endregion

type NavigationProps =
  NativeStackNavigationProp<
    RootStackParamList,
    "Favorites"
  >;

const FavoritesScreen = () => {
    //#region Hooks
    const {
        favorites,
        toggleFavorite,
    } = useJobsStore();

    const navigation = useNavigation<NavigationProps>();
    //#endregion

    //#region Empty State
    if (favorites.length === 0) {
        return (
            <SafeAreaView style={styles.emptyContainer}>
                <Ionicons
                    name="heart-outline"
                    size={90}
                    color="#D1D5DB"
                />

                <Text style={styles.emptyTitle}>
                    No favorites yet
                </Text>

                <Text style={styles.emptyDescription}>
                    Save jobs you like and they will appear here.
                </Text>
            </SafeAreaView>
        );
    }
    //#endregion

    //#region Render
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons
                        name="arrow-back"
                        size={22}
                        color="#111827"
                    />
                </TouchableOpacity>

                <View style={styles.headerTextContainer}>
                    <Text style={styles.title}>
                        Favorite Jobs
                    </Text>

                    <Text style={styles.subtitle}>
                        {favorites.length} saved jobs
                    </Text>
                </View>
            </View>

            <FlatList
                data={favorites}
                keyExtractor={(item) =>
                    item.id.toString()
                }
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    padding: 16,
                }}
                renderItem={({ item }) => (
                    <JobCard
                        job={item}
                        isFavorite
                        onFavorite={toggleFavorite}
                    />
                )}
            />
        </SafeAreaView>
    );
    //#endregion
};

export default FavoritesScreen;

//#region Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F9FAFB",
    },
    backButton: {
        position: "absolute",
        top: 20,
        left: 10,
        zIndex: 10,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 8,
    },

    title: {
        fontSize: 28,
        fontWeight: "800",
        color: "#111827",
    },

    subtitle: {
        marginTop: 4,
        color: "#6B7280",
        fontSize: 14,
    },

    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 40,
    },

    emptyTitle: {
        marginTop: 20,
        fontSize: 24,
        fontWeight: "700",
        color: "#111827",
    },
    emptyDescription: {
        marginTop: 10,
        textAlign: "center",
        color: "#6B7280",
        fontSize: 15,
        lineHeight: 22,
    },
    headerTop: {
        flexDirection: "row" as const,
        alignItems: "center" as const,
    },
    headerTextContainer: {
        marginLeft: 50,
    },
});
//#endregion