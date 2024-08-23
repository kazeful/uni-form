import { ElCol, ElForm, ElFormItem, ElRow } from 'element-plus'
import type { Component, InjectionKey } from 'vue-demi'
import { Vue2 } from 'vue-demi'

export interface Options {
  formComponent: string | Component
  formItemComponent: string | Component
  rowComponent: string | Component
  colComponent: string | Component
}

export const uniFormOptionsKey: InjectionKey<Options> = Symbol('uniFormOptions')

const defaultOptions: Options = {
  formComponent: Vue2 ? 'ElForm' : ElForm,
  formItemComponent: Vue2 ? 'ElFormItem' : ElFormItem,
  rowComponent: Vue2 ? 'ElRow' : ElRow,
  colComponent: Vue2 ? 'ElCol' : ElCol,
}

export default defaultOptions
