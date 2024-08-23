import { isPlainObject } from 'lodash-es'
import type { App } from 'vue-demi'
import defaultOptions from './defOptions'
import { type Options, uniFormOptionsKey } from './defOptions'
import UniForm from '~/components/UniForm.vue'

type PluginInstall = (app: App, options?: Partial<Options>) => App

const install: PluginInstall = (app, options = {}) => {
  if (isPlainObject(options)) {
    const mergedOptions: Options = { ...defaultOptions, ...options }
    app.provide(uniFormOptionsKey, mergedOptions)
  }

  return app
}

const componentWithInstall = UniForm as typeof UniForm & { install: PluginInstall }
componentWithInstall.install = install

export type { Options }
export { uniFormOptionsKey }
export default componentWithInstall
