<script setup>
import { ref } from 'vue'
import { ElInput } from 'element-plus'
import { formOptions, model } from './formOptions'

const text = ref('UniFormUniFormUniForm')
</script>

<template>
  <main font-sans p="x-4 y-10" text="center gray-700 dark:gray-200">
    <UniForm max-w-200 :model="model" :options="formOptions" label-width="auto">
      <template #switch_label>
        {{ text }}
      </template>
      {{ model }}
    </UniForm>
    <TheFooter />
    <el-row />
  </main>
</template>
