import { TouchableOpacity, TouchableOpacityProps, Text } from "react-native";
//import { AntDesign } from "@expo/vector-icons";


import { styles } from "./styles";
import { FilterStatus } from "@/types";
import { StatusIcon } from "../StatusIcon";

interface FilterProps extends TouchableOpacityProps {
    status: FilterStatus,
    isActive: boolean
}

export function Filter({ status, isActive, ...rest }: FilterProps) {
    return (
        <TouchableOpacity 
            style={[styles.container, {opacity: isActive ? 1 : 0.5}]} 
            activeOpacity={0.8}
            {...rest}
        >
            {/* <AntDesign name="home" size={18} /> */}
            <StatusIcon status={status} />
            <Text style={styles.title}>{status === FilterStatus.DONE ? "Comprados" : "Pendentes"}</Text>
        </TouchableOpacity>
    )
}