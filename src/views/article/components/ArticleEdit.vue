<script setup>
import { ref, defineExpose, defineEmits } from 'vue'
import ChannelSelect from './ChannelSelect.vue'
import { Plus } from '@element-plus/icons-vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { artPublishService } from '@/api/article'
import { ElMessage } from 'element-plus'
const visibleDrawer = ref(false)

const defaultForm = {
    title: '',
    cate_id: '',
    content: '',
    cover_img: '',
    state: ''
}

const formModel = ref({ ...defaultForm })

const imgUrl = ref('')

const emit = defineEmits(['success'])

const formRef = ref()

const editorRef = ref()

const open = async (row) => {
    visibleDrawer.value = true
    if (row.id) {
        console.log('编辑回显')
        const res = await artGetDetailService(row.id)
        formModel.value = res.data.data
        imgUrl.value = baseURL + formModel.value.cover_img
        // 提交给后台，需要的是 file 格式的，将网络图片，转成 file 格式
        // 网络图片转成 file 对象, 需要转换一下
        formModel.value.cover_img = await imageUrlToFile(imgUrl.value, formModel.value.cover_img)
    } else {
        formModel.value = { ...defaultForm }
        imgUrl.value = ''
        editorRef.value.setHTML('')
    }

}

const rules = {
    title: [
        { required: true, message: '请输入文章标题', trigger: 'change' },
        {
            pattern: /^[\s\S]{5,30}$/,
            message: '标题需5-30个字符',
            trigger: 'change'
        }
    ],
    cate_id: [
        { required: true, message: '请选择文章分类', trigger: 'change' }
    ],
    cover_img: [
        { required: true, message: '请上传文章封面', trigger: 'change' }
    ],
    content: [
        { required: true, message: '请输入文章内容', trigger: 'blur' },
        { min: 20, message: '内容至少20个字符', trigger: 'blur' }
    ]
}


const onUploadFile = (uploadFile) => {
    imgUrl.value = URL.createObjectURL(uploadFile.raw)
    formModel.value.cover_img = uploadFile.raw
}

const onPublish = async (state) => {
    // 将已发布还是草稿状态，存入 state
    formModel.value.state = state
    const data = new FormData()
    for (let key in formModel.value) {
        data.append(key, formModel.value[key])
    }
    if (formModel.value.id) {
        console.log('编辑操作')
    } else {
        await artPublishService(data)
        ElMessage.success('添加成功')
        visibleDrawer.value = false
        emit('success', 'add')
    }
}

defineExpose({
    open
})
</script>

<template>
    <el-drawer :ref="formRef" v-model="visibleDrawer" :title="formModel.id ? '编辑文章' : '添加文章'" direction="rtl"
        size="30%">
        <el-form :model="formModel" :rules="rules" label-width="100px">
            <el-form-item label="文章标题" prop="title">
                <el-input v-model="formModel.title" placeholder="请输入标题"></el-input>
            </el-form-item>
            <el-form-item label="文章分类" prop="cate_id">
                <ChannelSelect v-model="formModel.cate_id" style="width: 100%"></ChannelSelect>
            </el-form-item>
            <el-form-item label="文章封面" prop="cover_img">
                <el-upload class="avatar-uploader" :auto-upload="false" :show-file-list="false"
                    :on-change="onUploadFile">
                    <img v-if="imgUrl" :src="imgUrl" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon">
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item label="文章内容" prop="content">
                <div class="editor">
                    <div class="editor">
                        <quill-editor ref="editorRef" theme="snow" v-model:content="formModel.content"
                            contentType="html">
                        </quill-editor>
                    </div>
                </div>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="onPublish('已发布')">发布</el-button>
                <el-button type="info" @click="onPublish('草稿')">草稿</el-button>
            </el-form-item>
        </el-form>
    </el-drawer>
</template>

<style lang="scss" scoped>
.avatar-uploader {
    :deep() {
        .avatar {
            width: 178px;
            height: 178px;
            display: block;
        }

        .el-upload {
            border: 1px dashed var(--el-border-color);
            border-radius: 6px;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            transition: var(--el-transition-duration-fast);
        }

        .el-upload:hover {
            border-color: var(--el-color-primary);
        }

        .el-icon.avatar-uploader-icon {
            font-size: 28px;
            color: #8c939d;
            width: 178px;
            height: 178px;
            text-align: center;
        }
    }
}

.editor {
    width: 100%;

    :deep(.ql-editor) {
        min-height: 200px;
    }
}
</style>