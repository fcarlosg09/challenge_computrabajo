//#region Dependencies
import { ReactNode, useRef } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  Animated,
  GestureResponderEvent,
} from "react-native";
//#endregion

interface ButtonInteractiveProps {
    children: ReactNode;
    onPress: (event: GestureResponderEvent) => void;
    active: boolean;
    activeColor: string;
}

const ButtonInteractive = ({
    children,
    onPress,
    active,
    activeColor
}:ButtonInteractiveProps) => {
    const scale = useRef(new Animated.Value(1)).current;

    const pressIn = () => {
        Animated.spring(scale, {
        toValue: 0.96,
        useNativeDriver: true,
        friction: 6,
        }).start();
    };

    const pressOut = () => {
        Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        friction: 6,
        }).start();
    };

    //#region Render
    return (
        <Animated.View
            style={[
                {
                transform: [
                    { scale },
                    ...(active ? [{ translateY: -2 }] : []),
                ],
                },
                styles.tileWrap,
            ]}
        >
            <TouchableOpacity
                onPress={onPress}
                onPressIn={pressIn}
                onPressOut={pressOut}
                activeOpacity={1}
                style={[
                styles.tile,
                active && {
                    backgroundColor: activeColor,
                    borderColor: activeColor,
                    borderWidth: 2,

                    shadowColor: activeColor,
                    shadowOpacity: 0.35,
                    shadowRadius: 14,
                    shadowOffset: { width: 0, height: 8 },
                    elevation: 8,
                },
                ]}
            >
                {children}
            </TouchableOpacity>
        </Animated.View>
    );
    //#endregion
}

//#region Styles
const styles = StyleSheet.create({
    tileWrap: {
        width: "48%",
        marginBottom: 14,
    },
    tile: {
        width: "100%",
        height: 125,
        borderRadius: 24,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#F3F4F6",
        alignItems: "center",
        justifyContent: "center",

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
    },
    iconWrap: {
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },
    text: {
        fontSize: 12,
        fontWeight: "700",
        textAlign: "center",
        color: "#374151",
    }
});
//#endregion

export default ButtonInteractive