import { TextInput, TextInputProps } from 'react-native';
import { styles } from './styles';

export function Input({ ...props }: TextInputProps) {
    return (
        <TextInput
            style={styles.container}
            placeholderTextColor="#B0B0B0"
            {...props}
        />
    );
}