import React from 'react';
import { render } from '@testing-library/react';
import WelcomeContainer from './WelcomeContainer';

describe('LogoContainer', () => {
  it('should render LogoContainer component correctly', () => {
    // Render LogoContainer
    render(<WelcomeContainer  />);
  });
});
