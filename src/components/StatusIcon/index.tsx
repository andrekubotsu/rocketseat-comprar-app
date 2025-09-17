import { CircleCheck, CircleDashed } from "lucide-react-native"

import { FilterStatus } from "@/types"

interface StatusIconProps {
    status: FilterStatus
}

export function StatusIcon({ status }: StatusIconProps) {
    if (status === FilterStatus.DONE) {
        return <CircleCheck size={18} color="#2c46b1" />
    }

    return <CircleDashed size={18} color="#000" />
}