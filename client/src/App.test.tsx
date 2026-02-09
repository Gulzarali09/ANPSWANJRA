import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { ThemeProvider } from './contexts/ThemeContext';

describe('App', () => {
  it('renders homepage hero text', () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <App />
        </MemoryRouter>
      </ThemeProvider>
    );
    expect(screen.getByText(/Modern Education \+ Islamic Values/i)).toBeInTheDocument();
  });
});
