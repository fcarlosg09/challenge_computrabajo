//#region Dependencies
import { View, Text, Image, StyleSheet } from 'react-native'
import { Job } from '../../../../types/jobs.models'
import { Ionicons } from "@expo/vector-icons";
//#endregion

interface CompanyInfoProps {
    job: Job
}

const CompanyInfo = ({
    job
}: CompanyInfoProps) => {
    //#region Render
    return (
        <>
            <View style={styles.header}>
                {
                    job.company_logo
                        ? (
                            <Image
                                source={{
                                    uri: job.company_logo,
                                }}
                                style={styles.logo}
                            />
                        )
                        : (
                            <View
                                style={
                                    styles.logoPlaceholder
                                }
                            >
                                <Ionicons
                                    name="business"
                                    size={36}
                                    color="#6B7280"
                                />
                            </View>
                        )
                }

                <Text style={styles.title}>
                    {job.title}
                </Text>

                <Text style={styles.company}>
                    {job.company_name}
                </Text>
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.infoItem}>
                    📍 {job.candidate_required_location}
                </Text>

                <Text style={styles.infoItem}>
                    🏷️ {job.category}
                </Text>

                <Text style={styles.infoItem}>
                    💼 {job.job_type}
                </Text>

                {
                    job.salary && (
                        <Text style={styles.infoItem}>
                            💰 {job.salary}
                        </Text>
                    )
                }

                <Text style={styles.infoItem}>
                    🕒 {new Date(
                        job.publication_date
                    ).toLocaleDateString()}
                </Text>
            </View>
        </>
    )
    //#endregion
}

export default CompanyInfo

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
});
//#endregion