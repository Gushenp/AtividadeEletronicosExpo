import CardProduto from "@/components/empresa/CardProduto";
import Footer from "@/components/empresa/Footer";
import Header from "@/components/empresa/Header";

import { produtos } from "@/data/produtos";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const produtosFiltrados = produtos
    .filter((produto) => produto.estoque > 0)
    .sort((a, b) => a.preco - b.preco);

  return (
    <ScrollView>
      <FlatList
        style={styles.container}
        data={produtosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CardProduto produto={item} />}
        ListHeaderComponent={
          <View>
            <Header
              nome="ConectaTech"
              slogan="Técnologia que aproxima soluções"
            />
            <Text style={styles.titulo}>Catálogo de Produtos</Text>
            <Text>Produtos disponíveis: {produtosFiltrados.length}</Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum produto cadastrado.</Text>
        }
        ListFooterComponent={<Footer />}
      />
    </ScrollView>
  );
}

// Index.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  conteudo: {
    padding: 20,
    flexGrow: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0F172A",
    marginTop: 28,
    marginBottom: 8,
  },

  subtitulo: {
    fontSize: 15,
    color: "#64748B",
    marginBottom: 20,
  },
  vazio: {
    textAlign: "center",
    fontSize: 16,
    color: "#64748B",
    marginTop: 40,
  },
});
