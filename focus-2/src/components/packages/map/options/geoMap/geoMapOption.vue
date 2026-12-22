<!-- GEO地图配置 -->
<template>
  <el-scrollbar>
    <div style="margin: 10px;">
      <template v-if="activeTab==0">
        <el-form label-width="65px"
                 label-position="left"
                 size="small">
          <el-form-item label="名称">
            <el-input @click="handleCopyName"
                      v-model="activeObj.name"
                      readonly>
            </el-input>
          </el-form-item>
          <el-form-item label="配置">
            <monaco-editor v-model="configure"
                           :options="monacoOption"
                           :height="180"></monaco-editor>
          </el-form-item>
          <el-form-item label="位置">
            <div class="flex">
              <el-input-number controls-position="right" style="width:calc(50% - 15px);"
                               v-model="activeComponent.left"></el-input-number>
              &nbsp;&nbsp;&nbsp;X&nbsp;&nbsp;&nbsp;
              <el-input-number controls-position="right" style="width:calc(50% - 15px);"
                               v-model="activeComponent.top"></el-input-number>
            </div>
          </el-form-item>
          <el-form-item label="尺寸">
            <div class="flex">
              <el-input-number controls-position="right" style="width:calc(50% - 15px);"
                               v-model="activeComponent.width"></el-input-number>
              &nbsp;&nbsp;&nbsp;X&nbsp;&nbsp;&nbsp;
              <el-input-number controls-position="right" style="width:calc(50% - 15px);"
                               v-model="activeComponent.height"></el-input-number>
            </div>
          </el-form-item>
          <el-form-item label="进入动画">
            <div class="flex">
              <el-select   filterable
                           allow-create
                           :teleported="false"
                           v-model="activeComponent.animated"
                           style="width:calc(50% - 20px);">
                <el-option
                    v-for="item in animatedOption"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                    :disabled="item.disabled"
                />
              </el-select>
              <div style="width:calc(50% - 20px);">
                <a href="https://www.dowebok.com/demo/2014/98/"
                   target="_blank">查看动画类型</a>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="字体">
            <el-input v-model="activeComponent.fontFamily"
                      placeholder="输入字体库的url">
            </el-input>
          </el-form-item>
          <el-form-item label="透视">
            <el-slider v-model="activeComponent.perspective"
                       :max="1000"
                       :min="0"
                       size="small"></el-slider>
          </el-form-item>
          <el-form-item label="透明度">
            <el-slider :step="0.1"
                       v-model="activeComponent.opacity"
                       :max="1"
                       size="small"></el-slider>
          </el-form-item>
          <el-form-item label="缩放">
            <el-slider v-model="activeComponent.scale"
                       :min="0.1"
                       :max="10"
                       size="small"></el-slider>
          </el-form-item>
          <el-form-item label="X旋转度">
            <el-slider v-model="activeComponent.rotateX"
                       :min="-360"
                       :max="360"
                       size="small"></el-slider>
          </el-form-item>
          <el-form-item label="Y旋转度">
            <el-slider v-model="activeComponent.rotateY"
                       :min="-360"
                       :max="360"
                       size="small"></el-slider>
          </el-form-item>
          <el-form-item label="Z旋转度">
            <el-slider v-model="activeComponent.rotateZ"
                       :min="-360"
                       :max="360"
                       size="small"></el-slider>
          </el-form-item>
        </el-form>
      </template>
      <template v-else-if="activeTab==1">
        <el-collapse>
          <el-collapse-item title="标题">
            <el-form label-width="65px"
                     label-position="left"
                     class="item-flex"
                     size="small">
              <el-form-item label="标题显示">
                <el-switch v-model="activeOption.title.show"></el-switch>
              </el-form-item>
              <el-form-item label="标题" label-width="65px" label-position="left">
                <el-input v-model="activeOption.title.text"></el-input>
              </el-form-item>
              <el-form-item label="字体大小">
                <el-input-number controls-position="right"
                                 v-model="activeOption.title.textStyle.fontSize">
                </el-input-number>
              </el-form-item>
              <el-form-item label="字体位置">
                <el-select   filterable
                             allow-create
                             :teleported="false"
                             v-model="activeOption.title.textAlign">
                  <el-option
                      v-for="item in textAlignOption"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                      :disabled="item.disabled"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="字体颜色">
                <el-input clearable placeholder="请选择字体颜色"
                          v-model="activeOption.title.textStyle.color">
                  <template #append>
                    <el-color-picker show-alpha color-format="rgb" v-model="activeOption.title.textStyle.color" />
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="副标题">
                <el-input v-model="activeOption.title.subtext"></el-input>
              </el-form-item>
              <el-form-item label="字体大小">
                <el-input-number controls-position="right"
                                 v-model="activeOption.title.subtextStyle.fontSize">
                </el-input-number>
              </el-form-item>
              <el-form-item label="字体位置">
                <el-select   filterable
                             allow-create
                             :teleported="false"
                             v-model="activeOption.title.subtextStyle.align">
                  <el-option
                      v-for="item in textAlignOption"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                      :disabled="item.disabled"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="字体颜色">
                <el-input clearable placeholder="请选择字体颜色"
                          v-model="activeOption.title.subtextStyle.color">
                  <template #append>
                    <el-color-picker show-alpha color-format="rgb" v-model="activeOption.title.subtextStyle.color" />
                  </template>
                </el-input>
              </el-form-item>
            </el-form>
          </el-collapse-item>
          <el-collapse-item title="X轴">
            <el-form label-width="90px"
                     label-position="left"
                     class="item-flex"
                     size="small">
              <el-form-item label="显示">
                <el-switch v-model="activeOption.xAxis.show"></el-switch>
              </el-form-item>
              <el-form-item label="显示网格线">
                <el-switch v-model="activeOption.xAxis.splitLine.show"></el-switch>
              </el-form-item>
              <el-form-item label="轴反转">
                <el-switch v-model="activeOption.xAxis.inverse"></el-switch>
              </el-form-item>
              <el-form-item label="轴类型">
                <el-select   filterable
                             allow-create
                             :teleported="false"
                             style="min-width: 120px"
                             v-model="activeOption.xAxis.type">
                  <el-option
                      v-for="item in axisTypeOption"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                      :disabled="item.disabled"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="轴名称">
                <el-input v-model="activeOption.xAxis.name"></el-input>
              </el-form-item>
              <el-form-item label="字体大小">
                <el-input-number controls-position="right"
                                 v-model="activeOption.xAxis.nameTextStyle.fontSize">
                </el-input-number>
              </el-form-item>
              <el-form-item label="文字颜色">
                <el-input clearable placeholder="请选择文字颜色"
                          v-model="activeOption.xAxis.nameTextStyle.color">
                  <template #append>
                    <el-color-picker show-alpha color-format="rgb" v-model="activeOption.xAxis.nameTextStyle.color" />
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="分割段数">
                <el-input-number controls-position="right"
                                 v-model="activeOption.xAxis.splitNumber">
                </el-input-number>
              </el-form-item>
              <el-form-item label="名称旋转角度">
                <el-input-number controls-position="right"
                                 v-model="activeOption.xAxis.nameRotate">
                </el-input-number>
              </el-form-item>
              <el-form-item label="轴线颜色">
                <el-input clearable placeholder="请选择轴线颜色"
                          v-model="activeOption.xAxis.axisLine.lineStyle.color">
                  <template #append>
                    <el-color-picker show-alpha color-format="rgb" v-model="activeOption.xAxis.axisLine.lineStyle.color" />
                  </template>
                </el-input>
              </el-form-item>
            </el-form>
          </el-collapse-item>
          <el-collapse-item title="Y轴">
            <el-form label-width="90px"
                     label-position="left"
                     class="item-flex"
                     size="small">
              <el-form-item label="显示">
                <el-switch v-model="activeOption.yAxis.show"></el-switch>
              </el-form-item>
              <el-form-item label="显示网格线">
                <el-switch v-model="activeOption.yAxis.splitLine.show"></el-switch>
              </el-form-item>
              <el-form-item label="轴反转">
                <el-switch v-model="activeOption.yAxis.inverse"></el-switch>
              </el-form-item>
              <el-form-item label="轴类型">
                <el-select   filterable
                             allow-create
                             :teleported="false"
                             style="min-width: 120px"
                             v-model="activeOption.yAxis.type">
                  <el-option
                      v-for="item in axisTypeOption"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                      :disabled="item.disabled"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="轴名称">
                <el-input v-model="activeOption.yAxis.name"></el-input>
              </el-form-item>
              <el-form-item label="字体大小">
                <el-input-number controls-position="right"
                                 v-model="activeOption.yAxis.nameTextStyle.fontSize">
                </el-input-number>
              </el-form-item>
              <el-form-item label="文字颜色">
                <el-input clearable placeholder="请选择文字颜色"
                          v-model="activeOption.yAxis.nameTextStyle.color">
                  <template #append>
                    <el-color-picker show-alpha color-format="rgb" v-model="activeOption.yAxis.nameTextStyle.color" />
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="分割段数">
                <el-input-number controls-position="right"
                                 v-model="activeOption.yAxis.splitNumber">
                </el-input-number>
              </el-form-item>
              <el-form-item label="名称旋转角度">
                <el-input-number controls-position="right"
                                 v-model="activeOption.yAxis.nameRotate">
                </el-input-number>
              </el-form-item>
              <el-form-item label="轴线颜色">
                <el-input clearable placeholder="请选择轴线颜色"
                          v-model="activeOption.xAxis.axisLine.lineStyle.color">
                  <template #append>
                    <el-color-picker show-alpha color-format="rgb" v-model="activeOption.xAxis.axisLine.lineStyle.color" />
                  </template>
                </el-input>
              </el-form-item>
            </el-form>
          </el-collapse-item>
          <el-collapse-item title="直角坐标系内绘图网格">
            <el-form label-width="65px"
                     label-position="left"
                     size="small"
                     class="item-flex">
              <el-form-item label="左边距">
                <el-slider v-model="activeOption.grid.left"
                           :max="360"
                           size="small"
                           style="min-width: 100px"></el-slider>
              </el-form-item>
              <el-form-item label="右边距">
                <el-slider v-model="activeOption.grid.right"
                           :max="360"
                           size="small"
                           style="min-width: 100px"></el-slider>
              </el-form-item>
              <el-form-item label="顶边距">
                <el-slider v-model="activeOption.grid.top"
                           :max="360"
                           size="small"
                           style="min-width: 100px"></el-slider>
              </el-form-item>
              <el-form-item label="底边距">
                <el-slider v-model="activeOption.grid.bottom"
                           :max="360"
                           size="small"
                           style="min-width: 100px"></el-slider>
              </el-form-item>
              <el-form-item label="宽度">
                <el-slider v-model="activeOption.grid.width"
                           :max="600"
                           size="small"
                           style="min-width: 100px"></el-slider>
              </el-form-item>
              <el-form-item label="高度">
                <el-slider v-model="activeOption.grid.height"
                           :max="300"
                           size="small"
                           style="min-width: 100px"></el-slider>
              </el-form-item>
            </el-form>
          </el-collapse-item>
          <el-collapse-item title="系列类型">
            <el-form label-width="65px"
                     label-position="left"
                     class="item-flex"
                     size="small">
              <el-form-item label="系列类型">
                <el-input v-model="seriesType"  placeholder="请输入系列类型">
                  <template #append>
                    <el-button type="primary" plain style="background-color: #3365b9;color: #ffffff" @click="handleSeriesType">确定</el-button>
                  </template>
                </el-input>
              </el-form-item>
            </el-form>
          </el-collapse-item>
          <el-collapse-item title="提示语">
            <el-form label-width="60px"
                     label-position="left"
                     class="item-flex"
                     size="small">
              <el-form-item label="显示">
                <el-switch v-model="activeOption.tooltip.show"></el-switch>
              </el-form-item>
              <el-form-item label="浮层显示">
                <el-switch v-model="activeOption.tooltip.showContent"></el-switch>
              </el-form-item>
              <el-form-item label="永远显示">
                <el-switch v-model="activeOption.tooltip.alwaysShowContent"></el-switch>
              </el-form-item>
              <el-form-item label="字体大小">
                <el-input-number controls-position="right"
                                 v-model="activeOption.tooltip.textStyle.fontSize">
                </el-input-number>
              </el-form-item>
              <el-form-item label="字体风格">
                <el-select   filterable
                             allow-create
                             :teleported="false"
                             v-model="activeOption.tooltip.textStyle.fontStyle">
                  <el-option
                      v-for="item in textFontStyleOption"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                      :disabled="item.disabled"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="字体颜色">
                <el-input clearable placeholder="请选择字体颜色"
                          v-model="activeOption.tooltip.textStyle.color">
                  <template #append>
                    <el-color-picker show-alpha color-format="rgb" v-model="activeOption.tooltip.textStyle.color" />
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="触发条件">
                <el-select   filterable
                             allow-create
                             :teleported="false"
                             v-model="activeOption.tooltip.triggerOn">
                  <el-option
                      v-for="item in triggerOnOption"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                      :disabled="item.disabled"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="渲染模式">
                <el-select   filterable
                             allow-create
                             :teleported="false"
                             v-model="activeOption.tooltip.renderMode">
                  <el-option
                      v-for="item in renderModeOption"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                      :disabled="item.disabled"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="背景颜色">
                <el-input clearable placeholder="请选择背景颜色"
                          v-model="activeOption.tooltip.backgroundColor">
                  <template #append>
                    <el-color-picker show-alpha color-format="rgb" v-model="activeOption.tooltip.backgroundColor" />
                  </template>
                </el-input>
              </el-form-item>
            </el-form>
          </el-collapse-item>
          <el-collapse-item title="地图">
            <el-form label-width="65px"
                     label-position="left"
                     class="item-flex"
                     size="small">
              <el-form-item label="地图列表">
                <el-select   filterable
                             allow-create
                             placeholder="请选择地图"
                             :teleported="false"
                             v-model="activeObj.pathMap"
                             style="width: 100%">
                  <el-option
                      v-for="(item,index) in map_select"
                      :key="index"
                      :label="item.label"
                      :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="选中模式">
                <el-select   filterable
                             allow-create
                             placeholder="请确定选中模式"
                             :teleported="false"
                             v-model="activeOption.geo.selectedMode"
                             style="width: 100%">
                  <el-option
                      v-for="(item,index) in selectedMode"
                      :key="index"
                      :label="item.label"
                      :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="初始中心">
                <el-input-number controls-position="right" style="width:46%"
                                 v-model="activeOption.geo.center[0]"></el-input-number>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <el-input-number controls-position="right" style="width:46%"
                                 v-model="activeOption.geo.center[1]"></el-input-number>
              </el-form-item>
              <el-form-item label="缩放级别">
                <el-input-number controls-position="right" style="width:45%"
                                 v-model="activeOption.geo.zoom"></el-input-number>
              </el-form-item>
            </el-form>
            <el-form label-width="100px"
                     label-position="left"
                     class="item-flex"
                     size="small">
              <el-form-item label="显示地理坐标系">
                <el-switch v-model="activeOption.geo.show"></el-switch>
              </el-form-item>
              <el-form-item label="拖拽缩放">
                <el-switch v-model="activeOption.geo.roam"></el-switch>
              </el-form-item>
            </el-form>
          </el-collapse-item>
        </el-collapse>
      </template>
      <template v-else-if="activeTab==2">
        <el-form label-width="65px"
                 label-position="left"
                 size="small"
                 class="flex">
          <el-form-item label="数据类型">
            <el-select   filterable
                         allow-create
                         placeholder="请选择数据类型"
                         :teleported="false"
                         v-model="activeObj.dataType"
                         style="width: 130px">
              <el-option
                  v-for="item in dataTypeOption"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="刷新周期" v-if="isApiSqlWs">
            <el-input  v-model="activeObj.updateTime"
                       style="width: 130px">
            </el-input>
          </el-form-item>
        </el-form>
        <el-form label-width="65px"
                 label-position="left"
                 size="small">
          <template v-if="isStatic">
            <el-form-item label="数据值">
              <div class="monaco-input-wrapper">
                <el-input   v-model="configureData"
                            type="textarea"
                            :rows="10"></el-input>
                <el-tooltip class="monaco-tooltip" placement="bottom-start">
                  <template #content> 编辑 </template>
                  <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('数据值', 'data')"></i>
                </el-tooltip>
              </div>
            </el-form-item>
          </template>
          <template v-else-if="isApi">
            <el-form-item label="请求方式">
              <el-select   filterable
                           allow-create
                           placeholder="请选择请求方式"
                           :teleported="false"
                           v-model="activeObj.requestMethod"
                           style="width: 130px">
                <el-option
                    v-for="item in requestMethodOption"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                    :disabled="item.disabled"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="请求地址">
              <el-input   v-model="activeObj.httpUrl">
              </el-input>
            </el-form-item>
            <el-form-item label="请求头">
              <div class="monaco-input-wrapper">
                <el-input   v-model="requestHeader"
                            type="textarea"
                            :rows="5"></el-input>
                <el-tooltip class="monaco-tooltip" placement="bottom-start">
                  <template #content> 编辑 </template>
                  <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('请求头', 'requestHeader')"></i>
                </el-tooltip>
              </div>
            </el-form-item>
            <el-form-item label="请求参数" v-if="isGetDelete">
              <div class="monaco-input-wrapper">
                <el-input   v-model="requestParams"
                            type="textarea"
                            :rows="5"></el-input>
                <el-tooltip class="monaco-tooltip" placement="bottom-start">
                  <template #content> 编辑 </template>
                  <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('请求参数', 'requestParams')"></i>
                </el-tooltip>
              </div>
            </el-form-item>
            <el-form-item label="请求数据" v-else-if="isPostPut">
              <div class="monaco-input-wrapper">
                <el-input   v-model="requestData"
                            type="textarea"
                            :rows="5"></el-input>
                <el-tooltip class="monaco-tooltip" placement="bottom-start">
                  <template #content> 编辑 </template>
                  <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('请求数据', 'requestData')"></i>
                </el-tooltip>
              </div>
            </el-form-item>
          </template>
          <template v-else-if="isSql">
            <el-form-item label="数据源">
              <el-select   filterable
                           allow-create
                           placeholder="请选择数据源"
                           :teleported="false"
                           v-model="activeObj.dbName"
                           style="width: 130px"
                           @change="handleSelectChange">
                <el-option
                    v-for="item in dataSourceOption"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                    :disabled="item.disabled"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="请求地址">
              <el-input   v-model="activeObj.sqlUrl">
              </el-input>
            </el-form-item>
            <el-form-item label="SQL语句">
              <div class="monaco-input-wrapper">
                <el-input   v-model="sqlQuery"
                            type="textarea"
                            :rows="5"></el-input>
                <el-tooltip class="monaco-tooltip" placement="bottom-start">
                  <template #content> 编辑 </template>
                  <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('SQL语句', 'sqlQuery')"></i>
                </el-tooltip>
              </div>
            </el-form-item>
          </template>
          <template v-else-if="isWs">
            <el-form-item label="请求地址">
              <el-input   v-model="activeObj.wsUrl">
              </el-input>
            </el-form-item>
            <el-form-item label="请求参数">
              <div class="monaco-input-wrapper">
                <el-input   v-model="requestParams"
                            type="textarea"
                            :rows="5"></el-input>
                <el-tooltip class="monaco-tooltip" placement="bottom-start">
                  <template #content> 编辑 </template>
                  <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('请求参数', 'requestParams')"></i>
                </el-tooltip>
              </div>
            </el-form-item>
          </template>
          <template v-else-if="isMqtt">
            <el-form-item label="请求地址">
              <el-input   v-model="activeObj.mqttUrl">
              </el-input>
            </el-form-item>
            <el-form-item label="请求配置">
              <div class="monaco-input-wrapper">
                <el-input   v-model="mqttConfig"
                            type="textarea"
                            :rows="10"></el-input>
                <el-tooltip class="monaco-tooltip" placement="bottom-start">
                  <template #content> 编辑 </template>
                  <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('请求配置', 'mqttConfig')"></i>
                </el-tooltip>
              </div>
            </el-form-item>
          </template>
          <el-form-item label="过滤器">
            <div class="monaco-input-wrapper">
              <el-input   v-model="dataFilter"
                          type="textarea"
                          :rows="10"></el-input>
              <el-tooltip class="monaco-tooltip" placement="bottom-start">
                <template #content> 编辑 </template>
                <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('过滤器', 'dataFilter')"></i>
              </el-tooltip>
            </div>
          </el-form-item>
        </el-form>
      </template>
      <template v-else-if="activeTab==3">
        <el-form label-width="65px"
                 label-position="left"
                 size="small">
          <el-form-item label="鼠标单击">
            <div class="monaco-input-wrapper">
              <el-input   v-model="activeComponent.Click"
                          type="textarea"
                          :rows="5"></el-input>
              <el-tooltip class="monaco-tooltip" placement="bottom-start">
                <template #content> 编辑 </template>
                <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('鼠标单击', 'Click')"></i>
              </el-tooltip>
            </div>
          </el-form-item>
          <el-form-item label="鼠标双击">
            <div class="monaco-input-wrapper">
              <el-input   v-model="activeComponent.DblClick"
                          type="textarea"
                          :rows="5"></el-input>
              <el-tooltip class="monaco-tooltip" placement="bottom-start">
                <template #content> 编辑 </template>
                <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('鼠标双击', 'DblClick')"></i>
              </el-tooltip>
            </div>
          </el-form-item>
          <el-form-item label="鼠标移入">
            <div class="monaco-input-wrapper">
              <el-input   v-model="activeComponent.MouseEnter"
                          type="textarea"
                          :rows="5"></el-input>
              <el-tooltip class="monaco-tooltip" placement="bottom-start">
                <template #content> 编辑 </template>
                <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('鼠标移入', 'MouseEnter')"></i>
              </el-tooltip>
            </div>
          </el-form-item>
          <el-form-item label="鼠标移出">
            <div class="monaco-input-wrapper">
              <el-input   v-model="activeComponent.MouseLeave"
                          type="textarea"
                          :rows="5"></el-input>
              <el-tooltip class="monaco-tooltip" placement="bottom-start">
                <template #content> 编辑 </template>
                <i class="monaco-input-icon iconFamily icon-edit" @click.stop="handleEditClick('鼠标移出', 'MouseLeave')"></i>
              </el-tooltip>
            </div>
          </el-form-item>
        </el-form>
      </template>
    </div>
  </el-scrollbar>
</template>

<script>
import { funEval } from '@/assets/js/utils/utils';
import MonacoEditor from '@dangojs/vue3-monaco';
import beautifier from '@/assets/js/utils/json-beautifier';
import httpRequest from "@/assets/js/axios/axios";
export default {
  name: "geoMapOption",
  inject: ["contain"],
  data () {
    return {
      activeOpt: 0,
      seriesType:'',
      //编辑器配置
      monacoOption: {
        theme: 'vs-dark',
        readOnly: false,
        minimap: {
          enabled: false,
        },
        fontSize: 13,
        fullScreen: true,
        automaticLayout: true, // 自动布局
        foldingStrategy: 'indentation', // 代码可分小段折叠
        autoClosingBrackets: 'always',
        folding: true,
      },
      dbList: [],//数据库列表
      animatedOption: ['flash', 'pulse', 'rubberBand', 'shake', 'swing', 'tada', 'wobble',
                       'bounce', 'bounceIn', 'bounceInDown', 'bounceInLeft', 'bounceInRight', 'bounceInUp',
                       'fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInDownBig', 'fadeInLeft', 'fadeInLeftBig', 'fadeInRight', 'fadeInRightBig', 'fadeInUpBig',
                       'flip', 'flipInX', 'flipInY', 'lightSpeedIn',
                       'rotateIn', 'rotateInDownLeft', 'rotateInDownRight', 'rotateInUpLeft', 'rotateInUpRight',
                       'slideInDown', 'slideInLeft', 'slideInRight', 'hinge', 'rollIn'].map(ele => { return { label: ele, value: ele } }),
      dataTypeOption: [{ label: '静态数据', value: 0 }, { label: 'API接口数据', value: 1 }, { label: 'SQL数据库数据', value: 2 }, { label: 'WebScoket数据', value: 3 }, { label: 'MQTT数据', value: 4 }],
      requestMethodOption: [{ label: 'GET', value: 'get' }, { label: 'DELETE', value: 'delete' }, { label: 'POST', value: 'post' }, { label: 'PUT', value: 'put' }],
      categoryAxis:'',
      textAlign: ['auto', 'center', 'left', 'right'],
      textFontStyle: ['normal', 'italic', 'oblique'],
      triggerOn: ['mousemove', 'click', 'mousemove|click', 'none'],
      renderMode: ['html', 'richText'],
      axisType:['value','category','time','log'],
      //地图列表
      mapList: [],
      selectedMode: [{ label: '单选', value: 'single' }, { label: '多选', value: 'multiple' }]
    }
  },
  components: { MonacoEditor },
  created () {
    this.initDbList();
    this.initMapList();
  },
  computed: {
    activeTab() {
      return this.contain.activeTab;
    },
    configure() {
      return beautifier(this.contain.activeObj);
    },
    dataFilter() {
      return this.contain.activeObj.dataFilter;
    },
    configureData() {
      return beautifier(this.contain.activeObj.data);
    },
    requestHeader() {
      return beautifier(this.contain.activeObj.requestHeader);
    },
    requestParams() {
      return beautifier(this.contain.activeObj.requestParams);
    },
    requestData() {
      return beautifier(this.contain.activeObj.requestData);
    },
    mqttConfig() {
      return beautifier(this.contain.activeObj.mqttConfig);
    },
    sqlQuery() {
      return this.contain.activeObj.sqlQuery;
    },
    activeObj () {
      return this.contain.activeObj || {}
    },
    activeComponent () {
      return this.contain.activeObj.component || {}
    },
    activeOption () {
      return this.contain.activeObj.option || {}
    },
    dataSourceOption () {
      return this.dbList.map(ele => { return { label: ele, value: ele } });
    },
    isStatic () {
      return this.contain.activeObj.dataType == 0;
    },
    isApi () {
      return this.contain.activeObj.dataType == 1;
    },
    isSql () {
      return this.contain.activeObj.dataType == 2;
    },
    isWs () {
      return this.contain.activeObj.dataType === 3;
    },
    isMqtt () {
      return this.contain.activeObj.dataType == 4;
    },
    isApiSqlWs () {
      return this.contain.activeObj.dataType == 1 || this.contain.activeObj.dataType == 2 || this.contain.activeObj.dataType === 3;
    },
    isGetDelete () {
      return  ['get', 'delete'].includes(this.contain.activeObj.requestMethod);
    },
    isPostPut () {
      return  ['post', 'put'].includes(this.contain.activeObj.requestMethod);
    },
    textAlignOption() {
      return this.textAlign.map(ele => { return { label: ele, value: ele } });
    },
    textFontStyleOption() {
      return this.textFontStyle.map(ele => { return { label: ele, value: ele } });
    },
    triggerOnOption() {
      return this.triggerOn.map(ele => { return { label: ele, value: ele } });
    },
    renderModeOption() {
      return this.renderMode.map(ele => { return { label: ele, value: ele } });
    },
    axisTypeOption() {
      return this.axisType.map(ele => { return { label: ele, value: ele } });
    },
    map_select () {
      return this.mapList.map(ele => { return { label: ele.name, value: ele.path } });
    },
  },
  methods: {
    initDbList() {
      httpRequest({
        url: '/getDbName',
        method: 'get'
      }).then(res => {
        const data = res.data;
        this.dbList = data;
      }).catch(err => {
        console.log(err);
      });
    },
    initMapList() {
      const params = {
        search: "",
        current: 1,
        size: 10000
      }
      httpRequest({
        url: '/map/list',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        if (data.total == 0) {
          this.mapList = [];
        } else {
          this.mapList = data.records;
        }
      }).catch(err => {
        console.log(err);
      });
    },
    handleSelectChange() {
      const params = {
        dbName: this.contain.activeObj.dbName
      }
      httpRequest({
        url: '/getDbInfoByName',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        this.contain.activeObj.dbInfo = data;
      }).catch(err => {
        console.log(err);
      });
    },
    handleCopyIndex () {
      if('clipboard' in navigator) {
        navigator.clipboard
            .writeText(this.activeObj.index)
            .then(() => {
              this.$message.success('复制成功!')
            }).catch(() => {
          this.$message.error('复制失败!')
        });
      } else {
        new Promise((res,rej) => {
          let textArea = document.createElement('textarea');
          document.body.appendChild(textArea);
          textArea.value = this.activeObj.index;
          textArea.focus();
          textArea.select();
          document.execCommand('copy') ? res({}) : rej();
          textArea.remove();
        }).then(() => {
          this.$message.success('复制成功!')
        }).catch(() => {
          this.$message.error('复制失败!')
        });
      }
    },
    handleCopyName () {
      if('clipboard' in navigator) {
        navigator.clipboard
            .writeText(this.activeObj.name)
            .then(() => {
              this.$message.success('复制成功!')
            }).catch(() => {
          this.$message.error('复制失败!')
        });
      } else {
        new Promise((res,rej) => {
          let textArea = document.createElement('textarea');
          document.body.appendChild(textArea);
          textArea.value = this.activeObj.name;
          textArea.focus();
          textArea.select();
          document.execCommand('copy') ? res({}) : rej();
          textArea.remove();
        }).then(() => {
          this.$message.success('复制成功!')
        }).catch(() => {
          this.$message.error('复制失败!')
        });
      }
    },
    handleEditClick(title, variable) {
      this.contain.$refs.editor.handleShow(title, variable);
    },
    handleSeriesType() {
      let seriesType = funEval('[' + this.seriesType + ']');
      this.activeOption.series = seriesType.map(ele => { return { type: ele } });
    }
  }

}
</script>

<style lang="scss" scoped>
:deep(.el-form-item__label) {
  color: #bcc8d5;
}
:deep(.el-textarea) {
  &:hover {
    box-shadow: 0 0 0 0px var(--el-input-border-color, var(--el-border-color)) inset !important;
    border-radius: 5px !important;
  }
  &__inner {
    background-color: #1d1e1f !important;
    color: hsla(0, 0%, 100%, .82) !important;
    box-shadow: 0 0 0 0px var(--el-input-border-color, var(--el-border-color)) inset !important;
    border: none !important;
    resize: none !important;
    font-family: "Courier New";
    font-weight: bold;
    font-size: 14px;
  }
}
.monaco-input-wrapper {
  position: relative;
  display: inline-block;
  width: 100%;
  .monaco-input-icon {
    position: absolute;
    top: 10px;
    right: 10px; /* 根据图标大小和位置调整 */
    transform: translateY(-50%);
    cursor: pointer;
    color: #c0c4cc; /* 图标颜色，可以根据需要调整 */
    font-size: 16px; /* 图标大小，可以根据需要调整 */
    &:hover {
      color: #909399; /* 图标悬停时的颜色，可以根据需要调整 */
    }
  }
}
.flex {
  text-align: center;
  width: 100%;
  display: -webkit-flex;
  display: -ms-flexbox;
  display:flex;
  gap: 5px;
}
.list-tabs {
  height: 85vh;
  margin-left: -15px;
  :deep(.el-tabs__header) {
    .el-tabs__item {
      padding: 10px;
      color:hsla(0, 0%, 100%, .82) !important;
      background: transparent !important;
      text-align: center;
      font-size: 13px !important;
      &:hover {
        color: #ffffff !important;
        background: transparent !important;
      }
      &.is-active {
        color:rgba(64,158,255, .82) !important;
        font-weight: 700 !important;
        background: transparent !important;
        &:hover {
          color: #2681ff !important;
          font-weight: 900 !important;
          background: transparent !important;
        }
      }
    }
  }
}
</style>