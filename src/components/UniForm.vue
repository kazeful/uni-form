<script lang="ts">
import { omitBy, pickBy } from 'lodash-es'
import type { ExtractPropTypes, PropType, VNode } from 'vue-demi'
import { Vue2, computed, defineComponent, getCurrentInstance, h, useSlots } from 'vue-demi'
import defOptions from '~/defOptions'

interface Option {
  col: Record<string, any>
  formItem: Record<string, any>
  input: Record<string, any>
  is: string
  // next: () => Option
}

const UniFormProps = {
  model: {
    type: Object as PropType<Record<string, any>>,
    required: true,
  },
  options: {
    type: Array as PropType<Option[]>,
    required: true,
  },
  rowProps: {
    type: Object as PropType<Record<string, any>>,
  },
} as const

// eslint-disable-next-line ts/no-redeclare
export type UniFormProps = ExtractPropTypes<typeof UniFormProps>

const onRE = /^on[^a-z]/
export const isOn = (key: string): boolean => onRE.test(key)

export function omitOn(attrs: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {}
  for (const key in attrs) {
    if (!isOn(key)) {
      result[key] = attrs[key]
    }
  }

  return result
}

export default defineComponent({
  name: 'UniForm',
  inheritAttrs: false,
  props: UniFormProps,
  setup(props, { attrs }) {
    const nonEventAttrs = computed(() => omitOn(attrs))
    const nativeListeners: Record<string, unknown> = {}

    // @ts-expect-error listeners for Vue 2 compatibility
    const listeners = getCurrentInstance().proxy.$listeners

    if (!listeners) {
      // This is for Vue 3.
      Object.keys(attrs)
        .filter(key => isOn(key))
        .forEach((key) => {
          nativeListeners[key] = attrs[key]
        })
    }
    else {
      // This is for Vue 2.
      Object.keys(listeners).forEach((key) => {
        nativeListeners[key] = listeners[key]
      })
    }

    const { class: classattr, style, ...realNonEventAttrs } = nonEventAttrs.value

    const { formComponent, formItemComponent, rowComponent, colComponent } = defOptions

    // Vue 3 and Vue 2 have different vnode props format:
    // See https://v3-migration.vuejs.org/breaking-changes/render-function-api.html#vnode-props-format
    const formAttrs = (
      Vue2
        ? { props: { model: props.model, ...realNonEventAttrs }, on: nativeListeners }
        : { model: props.model, ...realNonEventAttrs, class: classattr, style, ...nativeListeners }
    ) as any

    const rowAttrs = (
      Vue2
        ? { props: { ...props.rowProps } }
        : { ...props.rowProps }
    ) as any

    const slots = useSlots()

    formAttrs.ref = 'uniForm'

    // vue3 recommend using function slots to optimize performance
    function factory(vnode: VNode | VNode[]) {
      return Vue2 ? vnode : () => vnode
    }

    // https://v3-migration.vuejs.org/zh/breaking-changes/render-function-api.html
    return () => h(formComponent, formAttrs, factory([
      h(rowComponent, rowAttrs, factory(props.options.map((option) => {
        const { formItem } = option

        const colAttrs = (
          Vue2
            ? { props: { ...option.col } }
            : { ...option.col }
        ) as any

        const attrs = omitBy(option.input, (_, key) => key.startsWith('on'))
        const listeners = pickBy(option.input, (_, key) => key.startsWith('on'))
        const realListeners = Object.create(null)
        Object.keys(listeners).forEach((key) => {
          realListeners[key.slice(2).toLocaleLowerCase()] = listeners[key]
        })

        const data = (
          Vue2
            ? {
                props: {
                  ...attrs,
                  value: props.model[formItem.prop],
                },
                on: {
                  ...realListeners,
                  input: (value: any) => {
                    props.model[formItem.prop] = value
                  },
                },
              }
            : {
                ...option.input,
                'modelValue': props.model[formItem.prop],
                'onUpdate:modelValue': (value: any) => {
                  props.model[formItem.prop] = value
                },
              }
        )

        const formItemAttrs = (
          Vue2
            ? {
                props: { ...option.formItem },
                scopedSlots: {
                  label: () => slots[`${formItem.prop}_label`] ? slots[`${formItem.prop}_label`](option) : undefined,
                  default: () => slots[`${formItem.prop}`] ? slots[`${formItem.prop}`](option) : h(option.is, data),
                },
              }
            : { ...option.formItem }
        )

        const formItemContent = (
          Vue2
            ? undefined
            : {
                label: () => slots[`${formItem.prop}_label`] ? slots[`${formItem.prop}_label`](option) : undefined,
                default: () => slots[`${formItem.prop}`] ? slots[`${formItem.prop}`](option) : h(option.is, data),
              }
        )
        // FIXME el-col must return an array node
        return h(colComponent, colAttrs, factory([h(formItemComponent, formItemAttrs, formItemContent)]))
      }))),
      slots.default && slots.default(),
    ]))
  },
})
</script>
