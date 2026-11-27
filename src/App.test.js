import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the initial menu with course and questionnaires cards', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /centro de aprendizagem/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /acessar curso/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /acessar questionários/i })).toBeInTheDocument();
});

test('opens the ROMI course menu from its card', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /acessar curso/i }));

  expect(screen.getByRole('heading', { name: /curso centro de usinagem romi d800/i })).toBeInTheDocument();
});

test('opens the mechanics questionnaires from its card', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /acessar questionários/i }));

  expect(screen.getByTitle(/questionários - universo da mecânica/i)).toHaveAttribute(
    'src',
    '/questionarios-universo-mecanica.html'
  );
});
