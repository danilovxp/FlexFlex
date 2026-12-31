import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('places navigation on both sides of the content', () => {
  const { container } = render(<App />);
  const columns = container.querySelector('.flex-content').children;
  expect(Array.from(columns, node => node.textContent.trim()))
    .toEqual(['LeftNav', 'ContentItems', 'RightNav']);
});

test('renders branding and menu above the content and the footer below', () => {
  const { container, getByText } = render(<App />);
  const sections = container.querySelectorAll('.flex-header, .flex-content, .flex-footer');
  expect(Array.from(sections, node => node.className))
    .toEqual(['flex-header', 'flex-content', 'flex-footer']);
  expect(sections[0]).toContainElement(getByText('Logo'));
  expect(sections[0]).toContainElement(getByText('Menu'));
  expect(sections[2]).toContainElement(getByText('FooterItem'));
});
