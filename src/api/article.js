import request from '@/utils/request'
// 获取分类列表
export const artGetChannelListService = ()=> 
    request.get('/my/cate/list')
// 增加文章分类
export const artAddChannelService = (data)=> request.post('/my/cate/add',data)

// 编辑文章分类
export const artEditChannelService = (data)=> request.put('/my/cate/info', data)

// 删除文章分类,传id
export const artDelChannelService = (id)=> request.delete('/my/cate/del',{params:{id}})

// 以上为分类
// 以下为文章管理

// 获取文章列表
export const artGetListService = (params) => request.get('/my/article/list',{params})

// 添加或更新
export const artPublishService = (data) =>
  request.post('/my/article/add', data)

export const artGetDetailService = (id) =>
  request.get('my/article/info', { params: { id } })