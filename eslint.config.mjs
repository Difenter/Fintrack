import base from '@fintrack/eslint-config/base'
import nest from '@fintrack/eslint-config/nest'

function scopeConfigs(configs, files) {
  return configs.map((config) => ({ ...config, files }))
}

export default [
  {
    ignores: ['**/dist/**', '**/node_modules/**', '**/.turbo/**'],
  },
  ...scopeConfigs(base, ['packages/*/src/**/*.ts']),
  ...scopeConfigs(nest, [
    'apps/api/src/**/*.ts',
  ]),
]
