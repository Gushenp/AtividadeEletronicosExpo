import { FlatList, StyleSheet, Text } from "react-native";


const produtos = [
    { id: 1, nome: 'Notebook' },
    { id: 2, nome: 'Celular' },
    { id: 3, nome: 'Mouse' },
]

export default function HomeScreen() {
    return (
        <FlatList
            style={styles.lista}
            data={produtos}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) =>
                <Text style={styles.item}>
                    {item.nome}
                </Text>
            }
        />
    );
}

const styles = StyleSheet.create({
    lista: {
        flex: 1,
        backgroundColor: "#F1F5F9",
        padding: 20,
    },
    item: {
        backgroundColor: "#FFFFFF",
        padding: 20,
        marginBottom: 12,
        borderRadius: 10,
        fontSize: 18,
    },
});
