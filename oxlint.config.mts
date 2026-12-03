import { defineConfig } from '@1stg/oxlint-config'

export default defineConfig({
  rules: {
    'import/no-unassigned-import': ['warn', { allow: ['**/*.css'] }],
    'vitest/warn-todo': 'off',
  },
  typeAware: true,
})
