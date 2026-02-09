import { useState, useMemo } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Switch,
    StyleSheet,
} from 'react-native';
import TodoList from './TodoList';
import { createTodos } from './utils';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
    const [tab, setTab] = useState('all');
    const [isDark, setIsDark] = useState(false);

    const todos = useMemo(() => createTodos(), []);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.row}>
                <TouchableOpacity onPress={() => setTab('all')} style={styles.button}>
                    <Text>All</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setTab('active')} style={styles.button}>
                    <Text>Active</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setTab('completed')}
                    style={styles.button}
                >
                    <Text>Completed</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.row}>
                <Text>Dark mode</Text>
                <Switch value={isDark} onValueChange={setIsDark} />
            </View>

            <TodoList
                todos={todos}
                tab={tab}
                theme={isDark ? 'dark' : 'light'}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    button: {
        backgroundColor: '#ddd',
        padding: 10,
        marginRight: 8,
        borderRadius: 6,
    },
});
