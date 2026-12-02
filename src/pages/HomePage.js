import React from "react";
import styles from "../styles";

export default function HomePage({
  onOpenCourse,
  onOpenGl250Course,
  onOpenQuestionnaires,
}) {
  return (
    <div style={styles.container}>
      <main style={styles.menu}>
        <h1>Centro de Aprendizagem</h1>
        <p>Escolha o conteúdo que deseja acessar.</p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
            gap: 20,
          }}
        >
          <section style={styles.quizCard}>
            <h2>🎓 Curso Centro de Usinagem ROMI D800</h2>
            <p>Aulas em vídeo e quizzes sobre programação e operação CNC.</p>
            <button style={styles.primaryButton} onClick={onOpenCourse}>
              Acessar curso
            </button>
          </section>

          <section style={styles.quizCard}>
            <h2>⚙️ Curso Centro de Torneamento ROMI GL250</h2>
            <p>Quizzes sobre programação e operação de torno CNC da linha GL.</p>
            <button style={styles.primaryButton} onClick={onOpenGl250Course}>
              Acessar curso
            </button>
          </section>

          <section style={styles.quizCard}>
            <h2>⚙️ Questionários - Universo da Mecânica</h2>
            <p>Exercícios interativos sobre cinco módulos de mecânica.</p>
            <button
              style={styles.primaryButton}
              onClick={onOpenQuestionnaires}
            >
              Acessar questionários
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}