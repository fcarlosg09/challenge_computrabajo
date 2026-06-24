//#region Dependencies
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "./components/SearchBar";
import useHome from "../hooks/useHome.hook";
import AppModal from "../../../components/common/AppModal";
import CategoryFilterGrid from "./components/CategoryFilterGrid";
import JobTypeFilterGrid from "./components/JobTypeFilterGrid";
import JobCard from "./components/JobCard";
import LoadingState from "../../../components/common/LoadingState";
import ErrorState from "../../../components/common/ErrorState";
import EmptyState from "../../../components/common/EmptyState";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/AppNavigator";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
//#endregion

type NavigationProps =
  NativeStackNavigationProp<
    RootStackParamList,
    "Home"
  >;

const HomeScreen = () => {
    //#region Hooks
    const home = useHome();
    const navigation = useNavigation<NavigationProps>();
    //#endregion

    if (home.loading) {
        return <LoadingState />;
    }

    if (home.error) {
        return (
            <ErrorState
                message={home.error}
                onRetry={home.handleRefresh}
            />
        );
    }

    //#region Render
    return (
        <SafeAreaView style={{ paddingHorizontal: 20, flex: 1, paddingTop: 30 }}>
            <View style={styles.headerContainer}>
                <View>
                    <Text style={styles.title}>
                        Find your <Text style={styles.titleHighlight}>ideal</Text> job
                    </Text>

                    <Text style={styles.subtitle}>
                        Discover remote opportunities
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={() => navigation.navigate("Favorites")}
                >
                    <Ionicons
                        name="heart"
                        size={20}
                        color="#EF4444"
                    />

                    {
                        home.favorites.length > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>
                                    {home.favorites.length}
                                </Text>
                            </View>
                        )
                    }
                </TouchableOpacity>
            </View>
            <SearchBar
                value={home.search}
                onChangeText={home.handleSearch}
            />
            <View style={styles.buttonRow}>
                <TouchableOpacity
                    onPress={() => home.setModalVisibleCategories(true)}
                    style={styles.categoryButton}
                >
                    <Text style={styles.categoryButtonText}>
                        Categories
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => home.setModalVisibleJobTypes(true)}
                    style={styles.categoryButton}
                >
                    <Text style={styles.categoryButtonText}>
                        Job Types
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.activeFilters}>
                {home.selectedCategory &&
                    <View style={styles.categoryChip}>
                        <Text style={styles.chipIcon}>📂</Text>
                        <Text style={styles.chipText}>
                            Category: {home.selectedCategoryName}
                        </Text>
                    </View>
                }

                {home.selectedJobType &&
                    <View style={styles.jobTypeChip}>
                        <Text style={styles.chipIcon}>💼</Text>
                        <Text style={styles.chipText}>
                            Job type: {home.selectedJobTypeName}
                        </Text>
                    </View>
                }
            </View>

            {
                !home.loading && home.jobs.length === 0
                ?
                <EmptyState />
                :
                <FlatList
                    data={home.jobs}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <JobCard
                            job={item}
                            isFavorite={home.favorites.some(
                                f => f.id === item.id
                            )}
                            onFavorite={home.handleFavorite}
                        />
                    )}
                    contentContainerStyle={{
                        paddingVertical: 16,
                        flexGrow: home.jobs.length === 0 ? 1 : undefined,
                    }}
                    showsVerticalScrollIndicator={false}
                    refreshing={home.refreshing}
                    onRefresh={home.handleRefresh}
                />
            }

            <AppModal
                visible={home.modalVisibleCategories}
                title="Categories"
                onClose={() => home.setModalVisibleCategories(false)}
            >
                <CategoryFilterGrid
                    categories={home.categories}
                    selectedId={home.selectedCategory}
                    onSelect={(slug) => {
                        home.handleCategory(slug);
                        home.setModalVisibleCategories(false);
                    }}
                />
            </AppModal>

            <AppModal
                visible={home.modalVisibleJobTypes}
                title="Job Types"
                onClose={() => home.setModalVisibleJobTypes(false)}
            >
                <JobTypeFilterGrid
                    jobTypes={home.jobTypes}
                    selectedType={home.selectedJobType}
                    onSelect={(id) => {
                        home.handleJobType(id);
                        home.setModalVisibleJobTypes(false);
                    }}
                />
            </AppModal>
        </SafeAreaView>
    );
    //#endregion
};

//#region Styles
const styles = {
    buttonRow: {
        flexDirection: "row" as const,
        gap: 10,
        marginTop: 12,
        marginBottom: 10,
    },
    categoryButton: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: "#111827",
        borderRadius: 12,
        alignItems: "center" as const
    },
    categoryButtonText: {
        color: "#fff",
        fontWeight: "700" as const,
    },
    headerContainer: {
        flexDirection: "row" as const,
        justifyContent: "space-between" as const,
        alignItems: "center" as const,
        marginTop: 24,
        marginBottom: 20,
    },
    subtitle: {
        marginTop: 4,
        color: "#6B7280",
        fontSize: 14,
    },
    favoriteButton: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: "#FFFFFF",
        justifyContent: "center" as const,
        alignItems: "center" as const,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: 3,
        },
        elevation: 4,
    },
    badge: {
        position: "absolute" as const,
        top: 4,
        right: 4,
        minWidth: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: "#EF4444",
        justifyContent: "center" as const,
        alignItems: "center" as const,
        paddingHorizontal: 4,
    },
    badgeText: {
        color: "#FFFFFF",
        fontSize: 10,
        fontWeight: "700" as const,
    },
    title: {
        fontSize: 28,
        fontWeight: "800" as const,
        color: "#4B5563",
        textAlign: "center" as const,
        letterSpacing: -0.5,
    },
    titleHighlight: {
        color: "#111827",
    },
    activeFilters: {
        flexDirection: "row" as const,
        flexWrap: "wrap" as const,
        gap: 8,
        marginBottom: 12,
    },
    categoryChip: {
        flexDirection: "row" as const,
        alignItems: "center" as const,
        backgroundColor: "#EEF2FF",
        borderWidth: 1,
        borderColor: "#C7D2FE",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
    },
    jobTypeChip: {
        flexDirection: "row" as const,
        alignItems: "center" as const,
        backgroundColor: "#ECFDF5",
        borderWidth: 1,
        borderColor: "#A7F3D0",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
    },
    chipIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    chipText: {
        fontSize: 13,
        fontWeight: "700" as const,
        color: "#111827",
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 20,
        marginBottom: 20,
    }
};
//#endregion

export default HomeScreen;