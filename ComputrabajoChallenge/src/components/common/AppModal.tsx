import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ModalProps,
  ScrollView,
} from "react-native";

interface AppModalProps extends ModalProps {
  visible: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const AppModal = ({
  visible,
  title,
  onClose,
  children,
  ...rest
}: AppModalProps) => {
    //#region Render
    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
            {...rest}
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <View style={styles.header}>
                        <Text style={styles.title}>
                            {title ?? ""}
                        </Text>
                        <TouchableOpacity onPress={onClose}>
                            <Text style={styles.close}>✕</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.content}>
                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        >
                            {children}
                        </ScrollView>
                    </View>
                </View>
            </View>
        </Modal>
    );
    //#endregion
};

export default AppModal;

//#region Styles
const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.45)",
        justifyContent: "flex-end",
    },
    container: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: "85%",
        paddingBottom: 20,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
    },
    title: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
    },
    close: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
    },
    content: {
        padding: 16,
    }
});
//#endregion