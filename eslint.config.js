import { tanstackConfig } from '@tanstack/eslint-config'
import { defineConfig } from '@debbl/eslint-config'

export default defineConfig(
  {
    typescript: true,
    react: {
      compiler: true,
    },
  },
  ...tanstackConfig,
)
