import { ElInput, ElSwitch } from 'element-plus'
import { markRaw, reactive, ref } from 'vue'

const formOptions = ref([
  {
    formItem: {
      prop: 'input',
      label: '输入框',
    },
    input: {

    },
    is: markRaw(ElInput),
  },
  {
    formItem: {
      prop: 'switch',
      label: '开关',
    },
    input: {

    },
    is: markRaw(ElSwitch),
  },
])

const model = reactive({
  input: '',
  switch: false,
})

export { formOptions, model }
