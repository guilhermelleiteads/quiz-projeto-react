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
            <h2>⚙️ Introdução - Universo da Mecânica</h2>
            <img
              src={`${process.env.PUBLIC_URL}/images/courses/universo-mecanica.jpg`}
              alt="Evolução da mecânica, das ferramentas primitivas à indústria CNC"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "16 / 9",
                objectFit: "cover",
                marginBottom: 16,
              }}
            />
            <p>Exercícios interativos sobre cinco módulos de mecânica.</p>
            <button
              style={styles.primaryButton}
              onClick={onOpenQuestionnaires}
            >
              Acessar introdução
            </button>
          </section>

          <section style={styles.quizCard}>
            <h2>⚙️ Curso Centro de Torneamento ROMI GL250</h2>
            <img
              src={`${process.env.PUBLIC_URL}/images/courses/romi-gl250-turning-center.png`}
              alt="Centro de torneamento ROMI GL250"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "16 / 9",
                objectFit: "contain",
                background: "#18242b",
                marginBottom: 16,
              }}
            />
            <p>Quizzes sobre programação e operação de torno CNC da linha GL.</p>
            <button style={styles.primaryButton} onClick={onOpenGl250Course}>
              Acessar curso
            </button>
          </section>

          <section style={styles.quizCard}>
            <h2>🎓 Curso Centro de Usinagem ROMI D800</h2>
            <img
              src={`${process.env.PUBLIC_URL}/images/courses/romi-d-1250.png`}
              alt="Centro de usinagem ROMI D1250"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "16 / 9",
                objectFit: "contain",
                background: "#18242b",
                marginBottom: 16,
              }}
            />
            <p>Aulas em vídeo e quizzes sobre programação e operação CNC.</p>
            <button style={styles.primaryButton} onClick={onOpenCourse}>
              Acessar curso
            </button>
          </section>

        </div>
      </main>
    </div>
  );
}