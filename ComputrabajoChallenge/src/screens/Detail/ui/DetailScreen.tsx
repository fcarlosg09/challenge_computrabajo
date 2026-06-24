//#region Dependencies
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    Share,
    Linking,
    useWindowDimensions,
} from "react-native";
import { RouteProp, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import useJobsStore from "../../../store/jobs.store";
import { RootStackParamList } from "../../../navigation/AppNavigator";
import CompanyInfo from "./components/CompanyInfo";
import JobDescription from "./components/JobDescription";
//#endregion

//#region Types
type DetailScreenRouteProp =
    RouteProp<
        RootStackParamList,
        "Detail"
    >;

interface Props {
    route: DetailScreenRouteProp;
}
//#endregion

const DetailScreen = ({
    route,
}: Props) => {
    const { job } = route.params;
    const navigation = useNavigation();

    const {
        favorites,
        toggleFavorite,
    } = useJobsStore();

    const isFavorite =
        favorites.some(
            item => item.id === job.id
        );

    //#region Apply
    const handleApply = async () => {
        await Linking.openURL(
            job.url
        );
    };
    //#endregion

    //#region Share
    const handleShare = async () => {
        await Share.share({
            title: job.title,
            message: `${job.title}\n${job.url}`,
        });
    };
    //#endregion

    //#region Render
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{
                paddingTop: 80,
                paddingBottom: 40,
            }}
            showsVerticalScrollIndicator={false}
        >
            <TouchableOpacity 
                style={styles.backButton} 
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back" size={24} color="#111827" />
            </TouchableOpacity>

            <CompanyInfo job={job} />

            <JobDescription job={job} />

            <View style={styles.actions}>
                <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={() =>
                        toggleFavorite(job)
                    }
                >
                    <Ionicons
                        name={
                            isFavorite
                                ? "heart"
                                : "heart-outline"
                        }
                        size={22}
                        color="#EF4444"
                    />

                    <Text
                        style={
                            styles.favoriteText
                        }
                    >
                        {
                            isFavorite
                                ? "Saved"
                                : "Save"
                        }
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.shareButton}
                    onPress={handleShare}
                >
                    <Ionicons
                        name="share-social-outline"
                        size={20}
                        color="#111827"
                    />

                    <Text style={{ fontWeight: "700" }}>
                        Share
                    </Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.applyButton}
                onPress={handleApply}
            >
                <Text
                    style={
                        styles.applyButtonText
                    }
                >
                    Apply Now
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
    //#endregion
};

export default DetailScreen;

//#region Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F9FAFB",
        padding: 20,
    },

    backButton: {
        position: "absolute",
        top: 20,
        left: 0,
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
        alignItems: "center",
        marginBottom: 24,
    },

    logo: {
        width: 90,
        height: 90,
        borderRadius: 20,
        marginBottom: 16,
    },

    logoPlaceholder: {
        width: 90,
        height: 90,
        borderRadius: 20,
        backgroundColor: "#F3F4F6",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
    },

    title: {
        fontSize: 24,
        fontWeight: "800",
        color: "#111827",
        textAlign: "center",
    },

    company: {
        marginTop: 8,
        color: "#6B7280",
        fontSize: 16,
    },

    infoCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 18,
        marginBottom: 24,
    },

    infoItem: {
        fontSize: 15,
        marginBottom: 10,
        color: "#374151",
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 12,
        color: "#111827",
    },
    descriptionContainer: {
        backgroundColor: "#FFFFFF",
        padding: 16,
        borderRadius: 16,
    },
    actions: {
        flexDirection: "row",
        gap: 12,
        marginTop: 24,
    },
    favoriteButton: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 14,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "center",
        gap: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.02,
        shadowRadius: 4,
        elevation: 1,
    },
    favoriteText: {
        fontWeight: "700",
    },
    shareButton: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 14,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "center",
        gap: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.02,
        shadowRadius: 4,
        elevation: 1,
    },
    applyButton: {
        backgroundColor: "#111827",
        padding: 18,
        borderRadius: 14,
        alignItems: "center",
        marginTop: 16,
    },
    applyButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
    },
});
//#endregion