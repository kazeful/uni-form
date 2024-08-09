import { isPlainObject } from 'lodash-es'
import defOptions from './defOptions'
import type { Options } from './defOptions'
import UniForm from '~/components/UniForm.vue'

UniForm.install = (app, options: Partial<Options>) => {
  if (isPlainObject(options)) {
    Object.assign(defOptions, options)
  }

  return app
}

export default UniForm
