<script setup>
import { artGetChannelListService } from '@/api/article';
import { ref, defineModel } from 'vue'
const channelList = ref([])
const modelValue = defineModel()

const getChannelList = async () => {
    const res = await artGetChannelListService()
    channelList.value = res.data.data
}
getChannelList()

</script>

<template>
    <el-select v-model="modelValue" style="width: 200px">
        <el-option v-for="(item) in channelList" :key="item.id" :label="item.cate_name" :value="item.id"></el-option>
    </el-select>
</template>