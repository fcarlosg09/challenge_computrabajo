//#region Dependencies
import { View, Text, useWindowDimensions, StyleSheet } from 'react-native'
import RenderHtml from "react-native-render-html";
import { Job } from '../../../../types/jobs.models';
//#endregion

interface JobDescriptionProps {
    job: Job
}

const JobDescription = ({
    job
}: JobDescriptionProps) => {
    const { width } =
        useWindowDimensions();

    //#region Render
    return (
        <>
            <Text style={styles.sectionTitle}>
                Job Description
            </Text>

            <View style={styles.descriptionContainer}>
                <RenderHtml
                    contentWidth={width}
                    source={{
                        html:
                            job.description ??
                            "",
                    }}
                    tagsStyles={{
                        body: {
                            color: "#374151",
                            fontSize: 15,
                            lineHeight: 24,
                        },
                        p: {
                            marginBottom: 12,
                        },
                        h1: {
                            fontSize: 28,
                            fontWeight: "700",
                            marginBottom: 16,
                            color: "#111827",
                        },
                        h2: {
                            fontSize: 24,
                            fontWeight: "700",
                            marginBottom: 14,
                            color: "#111827",
                        },
                        h3: {
                            fontSize: 20,
                            fontWeight: "700",
                            marginBottom: 12,
                            color: "#111827",
                        },
                        ul: {
                            marginBottom: 12,
                        },
                        li: {
                            marginBottom: 8,
                        },
                        strong: {
                            fontWeight: "700",
                            color: "#111827",
                        },
                        a: {
                            color: "#2563EB",
                            textDecorationLine: "underline",
                        }
                    }}
                />
            </View>
        </>
    )
    //#endregion
}

export default JobDescription

//#region Styles
const styles = StyleSheet.create({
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
    }
});
//#endregion