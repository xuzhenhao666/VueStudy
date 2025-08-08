<script setup>
import { artGetChannelListService, artDelChannelService } from '@/api/article'
import { ref, onMounted } from 'vue'
import { Edit, Delete } from '@element-plus/icons-vue'
import ChannelEdit from './components/ChannelEdit.vue'
const channelList = ref([])
const isLoading = ref(false)
const dialog = ref()

const getChannelList = async () => {
    isLoading.value = true
    const res = await artGetChannelListService()
    channelList.value = res.data.data
    isLoading.value = false
}

const onAddChannel = () => {
    dialog.value.open({})
}

const onEditChannel = (row) => {
    dialog.value.open(row)
}

const onDelChannel = async (row) => {
    await ElMessageBox.confirm('你确认删除该分类信息吗？', '温馨提示', {
        type: 'warning',
        confirmButtonText: '确认',
        cancelButtonText: '取消'
    }).then(async () => {
        await artDelChannelService(row.id)
        ElMessage({
            type: 'success',
            message: '删除成功',
        })
        getChannelList()
    }).catch(() => { })
}


const onSuccess = async () => {
    await getChannelList()
}


onMounted(async () => {
    await getChannelList()
})


</script>
<template>
    <page-container :title="'文章分类'">
        <template #extra>
            <el-button type="primary" @click="onAddChannel"> 添加分类 </el-button>
        </template>
        <el-table v-loading="isLoading" :data="channelList" stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="100">
            </el-table-column>
            <el-table-column prop="cate_name" label="分类名称">
            </el-table-column>
            <el-table-column prop="cate_alias" label="分类别名">
            </el-table-column>
            <el-table-column label="操作" width="100">
                <template #default="{ row }">
                    <el-button :icon="Edit" circle plain type="primary" @click="onEditChannel(row)"></el-button>
                    <el-button :icon="Delete" circle plain type="danger" @click="onDelChannel(row)"></el-button>
                </template>
            </el-table-column>
            <template #empty>
                <el-empty description="没有数据" />
            </template>
        </el-table>
        <ChannelEdit ref="dialog" @success="onSuccess"></ChannelEdit>
    </page-container>
</template>

<style></style>