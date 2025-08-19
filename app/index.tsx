import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { perguntas } from "../assets/mockups/perguntas";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    padding: 20,
  },
  pergunta: {
    fontWeight: "bold",
    fontSize: 22,
    marginBottom: 20,
    color: "#000000ff",
    textAlign: "center",
  },
  botao: {
    backgroundColor: "#7947a8ff",
    padding: 15,
    borderRadius: 20,
    marginVertical: 8,
    width: "60%",
  },
  textoBotao: {
    fontSize: 18,
    color: "white",
    textAlign: "center",
  },
  fim: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4409e691",
    textAlign: "center",
  },
  botaoFim: {
    backgroundColor: "purple",
  },
});

export default function Index() {
  const [indiceQuestao, setIndiceQuestao] = useState(0);
  const [finalizado, setFinalizado] = useState(false);
  const [acertos, setAcertos] = useState(0);

  const questaoAtual = perguntas[indiceQuestao];

  function verificarResposta(indiceSelecionado: number) {
    if (indiceSelecionado === questaoAtual.certa) {
      setAcertos(acertos + 1);
    }

    if (indiceQuestao + 1 < perguntas.length) {
      setIndiceQuestao(indiceQuestao + 1);
    } else {
      setFinalizado(true);
    }
  }

  function reiniciarQuiz() {
    setIndiceQuestao(0);
    setFinalizado(false);
    setAcertos(0);
  }

  if (finalizado) {
    return (
      <View style={styles.container}>
        <Text style={styles.fim}>Parabéns 🎉</Text>
        <Text style={{ fontSize: 18, marginVertical: 20 }}>
          Você acertou {acertos} de {perguntas.length} questões
        </Text>
        <TouchableOpacity
          style={[styles.botao, styles.botaoFim]}
          onPress={reiniciarQuiz}
        >
          <Text style={styles.textoBotao}>Reiniciar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pergunta}>{questaoAtual.pergunta}</Text>
      {questaoAtual.respostas.map((resposta, index) => (
        <TouchableOpacity
          key={index}
          style={styles.botao}
          onPress={() => verificarResposta(index)}
        >
          <Text style={styles.textoBotao}>{resposta}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
