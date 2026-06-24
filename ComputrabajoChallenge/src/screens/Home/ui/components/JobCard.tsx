//#region Dependencies
import { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { Job } from "../../../../types/jobs.models";
import { RootStackParamList } from "../../../../navigation/AppNavigator";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
//#endregion

//#region Interfaces
interface Props {
  job: Job;
  isFavorite?: boolean;
  onFavorite?: (job: Job) => void;
}
//#endregion

type NavigationProps =
  NativeStackNavigationProp<
    RootStackParamList,
    "Home"
  >;

const JobCard = ({
  job,
  isFavorite = false,
  onFavorite,
}: Props) => {
  const [imageError, setImageError] = useState(false);
  const navigation = useNavigation<NavigationProps>();

  //#region Helpers
  const formatDate = (date: string) => {
    const publication = new Date(date);
    const now = new Date();

    const diff = Math.floor(
      (now.getTime() - publication.getTime()) /
      (1000 * 60 * 60 * 24)
    );

    if (diff <= 0) return "Today";
    if (diff === 1) return "Yesterday";

    return `${diff} days ago`;
  };

  const formatJobType = (value: string) =>
    value
      ?.replace(/_/g, " ")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());
  //#endregion

  //#region Render
  return (
    <TouchableOpacity
      style={[
        styles.card,
        isFavorite && styles.favoriteCard,
      ]}
      onPress={() => {
        navigation.navigate(
          'Detail',
          {job}
        )
      }}
    >
      <View style={styles.header}>
        {job.company_logo && !imageError ? (
          <Image
            source={{
              uri: job.company_logo,
            }}
            style={styles.logo}
            onError={() =>
              setImageError(true)
            }
          />
        ) : (
          <View style={styles.logoPlaceholder}>
            <Ionicons
              name="business"
              size={24}
              color="#6B7280"
            />
          </View>
        )}

        <View style={styles.info}>
          <Text
            numberOfLines={2}
            style={styles.title}
          >
            {job.title}
          </Text>

          <Text style={styles.company}>
            {job.company_name}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() =>
            onFavorite?.(job)
          }
        >
          <Ionicons
            name={
              isFavorite
                ? "heart"
                : "heart-outline"
            }
            size={26}
            color={
              isFavorite
                ? "#EF4444"
                : "#9CA3AF"
            }
          />
        </TouchableOpacity>
    </View>

    {isFavorite && (
      <View style={styles.favoriteBadge}>
        <Ionicons
          name="heart"
          size={12}
          color="#DC2626"
        />

        <Text
          style={
            styles.favoriteBadgeText
          }
        >
          Saved
        </Text>
      </View>
    )}

    <View style={styles.row}>
      <Ionicons
        name="location-outline"
        size={16}
        color="#6B7280"
      />

      <Text
        style={styles.secondaryText}
        numberOfLines={1}
      >
        {job.candidate_required_location}
      </Text>
    </View>

    <View style={styles.footer}>
      <View style={styles.typeChip}>
        <Text style={styles.typeText}>
          {formatJobType(
            job.job_type
          )}
        </Text>
      </View>

        <View
          style={styles.dateContainer}
        >
          <Ionicons
            name="time-outline"
            size={15}
            color="#9CA3AF"
          />

          <Text style={styles.date}>
            {formatDate(
              job.publication_date
            )}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
  //#endregion
};

export default JobCard;

//#region Styles
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 3,
  },
  favoriteCard: {
    borderWidth: 1.5,
    borderColor: "#FCA5A5",
    backgroundColor: "#FFFBFB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#F3F4F6",
  },
  logoPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
    marginHorizontal: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  company: {
    marginTop: 4,
    fontSize: 14,
    color: "#6B7280",
  },
  favoriteBadge: {
    marginTop: 12,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  favoriteBadgeText: {
    marginLeft: 5,
    color: "#DC2626",
    fontSize: 12,
    fontWeight: "700",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },
  secondaryText: {
    marginLeft: 6,
    color: "#6B7280",
    fontSize: 13,
    flex: 1,
  },
  footer: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  typeChip: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 50,
  },
  typeText: {
    color: "#4338CA",
    fontWeight: "600",
    fontSize: 12,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  date: {
    marginLeft: 5,
    color: "#9CA3AF",
    fontSize: 12,
  },
});
//#endregion