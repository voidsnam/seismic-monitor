import { View, StyleSheet } from 'react-native';
import React, { ReactNode } from 'react';

interface SeismicLayoutProps {
    children: ReactNode;
  }
  
const SeismicLayout: React.FC<SeismicLayoutProps> = ({ children }) => {
    return (
        <View style={styles.wrapper}>
            <View style={styles.content}>
                {children}
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        alignItems: 'center', // center horizontally
        backgroundColor: '#f1efee', // optional
    },
    content: {
        width: '100%',
        maxWidth: 480,
        flex: 1,
    },
});
export default SeismicLayout