// @vitest-environment happy-dom
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import AppLogo from './AppLogo.vue';

describe('AppLogo', () => {
  it('renders an accessible Nuxt logo', () => {
    const wrapper = mount(AppLogo);
    expect(wrapper.get('svg').attributes('aria-label')).toBe('Nuxt logo');
  });
});
