import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import universeQuizzes from './content/universo-mecanica';

test('renders the initial menu with course and questionnaires cards', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /centro de aprendizagem/i })).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /acessar curso/i })).toHaveLength(2);
  expect(screen.getByRole('button', { name: /acessar introdução/i })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /evolução da mecânica/i })).toHaveAttribute(
    'src',
    '/images/courses/universo-mecanica.jpg'
  );
});

test('opens the ROMI course menu from its card', () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole('button', { name: /acessar curso/i })[0]);

  expect(screen.getByRole('heading', { name: /curso centro de usinagem romi d800/i })).toBeInTheDocument();
});

test('opens the GL250 course and lists quizzes 1 to 9', () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole('button', { name: /acessar curso/i })[1]);

  expect(screen.getByRole('heading', { name: /curso centro de torneamento romi gl250/i })).toBeInTheDocument();
  for (let quizNumber = 1; quizNumber <= 9; quizNumber += 1) {
    const formattedNumber = String(quizNumber).padStart(2, '0');
    expect(screen.getByRole('heading', { name: new RegExp(`${formattedNumber} -`, 'i') })).toBeInTheDocument();
  }

  fireEvent.click(screen.getAllByRole('button', { name: /iniciar aula/i })[0]);
  expect(screen.queryByTitle(/01 - coordenadas no torno cnc/i)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /iniciar quiz/i }));
  expect(screen.getByText(/no sistema de coordenadas da linha gl/i)).toBeInTheDocument();
});

test('lists and opens D800 quizzes 4 to 7 and parameters', () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole('button', { name: /acessar curso/i })[0]);

  expect(screen.getByRole('heading', { name: /04 - compensação de raio/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /05 - interpolação circular/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /06 - ciclos de furação/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /07 - subprogramas/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /08 - parâmetros e macros b/i })).toBeInTheDocument();
  fireEvent.click(screen.getAllByRole('button', { name: /iniciar aula/i })[3]);

  expect(screen.getByRole('heading', { name: /04 - compensação de raio/i })).toBeInTheDocument();
  expect(screen.queryByTitle(/04 - compensação de raio/i)).not.toBeInTheDocument();
});

test('opens the mechanics introduction as a five-module course', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /acessar introdução/i }));

  expect(screen.getByRole('heading', { name: /introdução - universo da mecânica/i })).toBeInTheDocument();
  for (let moduleNumber = 1; moduleNumber <= 5; moduleNumber += 1) {
    const formattedNumber = String(moduleNumber).padStart(2, '0');
    expect(screen.getByRole('heading', { name: new RegExp(`${formattedNumber} -`, 'i') })).toBeInTheDocument();
  }

  fireEvent.click(screen.getAllByRole('button', { name: /iniciar aula/i })[0]);
  fireEvent.click(screen.getByRole('button', { name: /iniciar quiz/i }));
  expect(screen.getByText(/na idade da pedra, como o homem primitivo fazia/i)).toBeInTheDocument();
});

test('shows the matching video in every mechanics lesson', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /acessar introdução/i }));

  universeQuizzes.forEach((quiz, index) => {
    fireEvent.click(screen.getAllByRole('button', { name: /iniciar aula/i })[index]);
    expect(screen.getByTitle(quiz.title)).toHaveAttribute('src', quiz.src);
    fireEvent.click(screen.getByRole('button', { name: /voltar/i }));
  });
});
