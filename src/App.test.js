import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import App from './App';

test('places navigation on both sides of the content', () => {
  const { container } = render(<App />);
  const content = container.querySelector('.flex-content');
  expect(content).not.toBeNull();
  const columns = content.children;
  expect(Array.from(columns, node => node.textContent.trim()))
    .toEqual(['LeftNav', 'ContentItems', 'RightNav']);
});

test('renders branding and menu above the content and the footer below', () => {
  const { container, getByText } = render(<App />);
  const sections = container.querySelectorAll('.flex-header, .flex-content, .flex-footer');
  expect(sections).toHaveLength(3);
  expect(sections[0]).toHaveClass('flex-header');
  expect(sections[1]).toHaveClass('flex-content');
  expect(sections[2]).toHaveClass('flex-footer');
  expect(sections[0]).toContainElement(getByText('Logo'));
  expect(sections[0]).toContainElement(getByText('Menu'));
  expect(sections[2]).toContainElement(getByText('FooterItem'));
});
