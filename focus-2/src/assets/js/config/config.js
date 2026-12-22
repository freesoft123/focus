export  const screenInfo = {
    id: 0,
    title: "Untitled",
    info: "",
    backgroundUrl: "",
    status: 0,
    createAuthor: "",
    createTime: new Date().getTime(),
    updateAuthor: "",
    updateTime: new Date().getTime(),
    locked: 0,
    password: ""
};
//基本配置
export const config = {
    width: 1920,
    height: 1080,
    screen: 'x',
    scale: 1,
    backgroundColor: 'rgba(22, 26, 38, 0.73)',
    backgroundImage: '/background/bg/bg0.png',
    url: '',
    gradeShow: false
};

export const baseList = [{
    label: '图表组件',
    icon: 'iconFamily icon-charts',
    children: [{
        name: "柱状图",
        icon: 'iconFamily icon-bar',
        img: require('@/assets/img/build/menu/bar.png'),
        dataType: 0,
        httpUrl: "",
        sqlUrl:"/getsqldata",
        wsUrl: "",
        mqttUrl: "ws://broker.emqx.io:8083/mqtt",
        mqttConfig:{
            topic:'topic/mqttx',
            qos: 0,
            clean: true, // 保留会话
            connectTimeout: 4000, // 超时时间
            reconnectPeriod: 4000, // 重连时间间隔
            // 认证信息
            clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
            username:'',
            password:'',
        },
        dbName:"",
        dbInfo:{},
        sqlQuery: 'SELECT * from product LIMIT 3',
        requestMethod: 'get',
        requestHeader: {},
        requestParams: {},
        requestData: {},
        updateTime: 0,
        dataFilter: "(data)=>{\n  return data\n}",
        stylesFormatter: "",
        data: {
            data:[
                {product: 'Milk Tea', count: 235, score: 81.4},
                {product: 'Cheese Cocoa', count: 1042, score: 91.2},
                {product: 'Walnut Brownie', count: 988, score: 76.9}
            ]
        },
        component: {
            name: "bar",
            width: 600,
            height: 300,
            scale: 1,
            Click:'(params)=>{\n   console.log(params);\n}',
            DblClick:'(params)=>{\n   console.log(params);\n}',
            MouseEnter:'(params)=>{\n   console.log(params);\n}',
            MouseLeave:'(params)=>{\n   console.log(params);\n}',
        },
        option: {
            title:{
                show: true,
                text: '',
                textStyle: {
                    color: '#333',
                    fontSize: 18,
                    fontWeight: 'normal'
                },
                textAlign: 'center',
                subtext: '',
                subtextStyle: {
                    color: '#333',
                    fontSize: 12,
                    fontWeight: 'normal',
                    align: 'center'
                },
            },
            legned: {

            },
            grid: {
                left: '10%' ,
                top: 60 ,
                right: '10%' ,
                bottom: 60 ,
                width: 'auto' ,
                height: 'auto'
            },
            xAxis: {
                name: '',
                nameTextStyle: {
                    color: '#333',
                    fontSize: 12
                },
                show: true,
                type: 'category' ,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#333'
                    }
                },
                splitLine: {
                    show: false,
                },
                splitNumber: 5,
                nameRotate: 0,
                inverse: false
            },
            yAxis: {
                name: '',
                nameTextStyle: {
                    color: '#333',
                    fontSize: 12
                },
                show: true,
                type: 'value' ,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#333'
                    }
                },
                splitLine: {
                    show: false,
                },
                splitNumber: 5,
                nameRotate: 0,
                inverse: false,
            },
            tooltip: {
                show: true,
                showContent: true,
                alwaysShowContent: false,
                triggerOn: 'mousemove|click',
                renderMode: 'html',
                textStyle: {
                    color: '#fff',
                    fontSize: 13,
                    fontStyle: 'normal'
                },
                backgroundColor: 'rgba(50,50,50,0.7)'
            },
            dataset:{
                source: [
                ],
            },
            series: [
                {
                    type: 'bar'
                }
            ],
            category: true
        }
    }, {
        name: "折线图",
        icon: 'iconFamily icon-line',
        img: require('@/assets/img/build/menu/line.png'),
        dataType: 0,
        httpUrl: "",
        sqlUrl:"/getsqldata",
        wsUrl: "",
        mqttUrl: "ws://broker.emqx.io:8083/mqtt",
        mqttConfig:{
            topic:'topic/mqttx',
            qos: 0,
            clean: true, // 保留会话
            connectTimeout: 4000, // 超时时间
            reconnectPeriod: 4000, // 重连时间间隔
            // 认证信息
            clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
            username:'',
            password:'',
        },
        dbName:"",
        dbInfo:{},
        sqlQuery: 'SELECT * from product LIMIT 3',
        requestMethod: 'get',
        requestHeader: {},
        requestParams: {},
        requestData: {},
        updateTime: 0,
        dataFilter: "(data)=>{\n  return data\n}",
        data: {
            data:[
                {product: 'Milk Tea', count: 235, score: 81.4},
                {product: 'Cheese Cocoa', count: 1042, score: 91.2},
                {product: 'Walnut Brownie', count: 988, score: 76.9}
            ]
        },
        component: {
            name: "polly-line",
            width: 600,
            height: 300,
            scale: 1,
            Click:'(params)=>{\n   console.log(params);\n}',
            DblClick:'(params)=>{\n   console.log(params);\n}',
            MouseEnter:'(params)=>{\n   console.log(params);\n}',
            MouseLeave:'(params)=>{\n   console.log(params);\n}',
        },
        option: {
            title:{
                show: true,
                text: '',
                textStyle: {
                    color: '#333',
                    fontSize: 18,
                    fontWeight: 'normal'
                },
                textAlign: 'center',
                subtext: '',
                subtextStyle: {
                    color: '#333',
                    fontSize: 12,
                    fontWeight: 'normal',
                    align: 'center'
                },
            },
            legned: {

            },
            grid: {
                left: '10%' ,
                top: 60 ,
                right: '10%' ,
                bottom: 60 ,
                width: 'auto' ,
                height: 'auto'
            },
            xAxis: {
                name: '',
                nameTextStyle: {
                    color: '#333',
                    fontSize: 12
                },
                show: true,
                type: 'category' ,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#333'
                    }
                },
                splitLine: {
                    show: false,
                },
                splitNumber: 5,
                nameRotate: 0,
                inverse: false
            },
            yAxis: {
                name: '',
                nameTextStyle: {
                    color: '#333',
                    fontSize: 12
                },
                show: true,
                type: 'value' ,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#333'
                    }
                },
                splitLine: {
                    show: false,
                },
                splitNumber: 5,
                nameRotate: 0,
                inverse: false,
            },
            tooltip: {
                show: true,
                showContent: true,
                alwaysShowContent: false,
                triggerOn: 'mousemove|click',
                renderMode: 'html',
                textStyle: {
                    color: '#fff',
                    fontSize: 13,
                    fontStyle: 'normal'
                },
                backgroundColor: 'rgba(50,50,50,0.7)'
            },
            dataset:{
                source: [
                ],
            },
            series: [
                {
                    type: 'line'
                }
            ],
            category: true
        }
    }, {
        name: "饼图",
        icon: 'iconFamily icon-pie',
        img: require('@/assets/img/build/menu/pie.png'),
        dataType: 0,
        httpUrl: "",
        sqlUrl:"/getsqldata",
        wsUrl: "",
        mqttUrl: "ws://broker.emqx.io:8083/mqtt",
        mqttConfig:{
            topic:'topic/mqttx',
            qos: 0,
            clean: true, // 保留会话
            connectTimeout: 4000, // 超时时间
            reconnectPeriod: 4000, // 重连时间间隔
            // 认证信息
            clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
            username:'',
            password:'',
        },
        dbName:"",
        dbInfo:{},
        sqlQuery: 'SELECT * from product LIMIT 3',
        requestMethod: 'get',
        requestHeader: {},
        requestParams: {},
        requestData: {},
        updateTime: 0,
        dataFilter: "(data)=>{\n  return data\n}",
        data: {
            data:[
                {product: 'Milk Tea', count: 235, score: 81.4},
                {product: 'Cheese Cocoa', count: 1042, score: 91.2},
                {product: 'Walnut Brownie', count: 988, score: 76.9}
            ]
        },
        component: {
            name: "pie",
            width: 600,
            height: 300,
            scale: 1,
            Click:'(params)=>{\n   console.log(params);\n}',
            DblClick:'(params)=>{\n   console.log(params);\n}',
            MouseEnter:'(params)=>{\n   console.log(params);\n}',
            MouseLeave:'(params)=>{\n   console.log(params);\n}',
        },
        option: {
            title:{
                show: true,
                text: '',
                textStyle: {
                    color: '#333',
                    fontSize: 18,
                    fontWeight: 'normal'
                },
                textAlign: 'center',
                subtext: '',
                subtextStyle: {
                    color: '#333',
                    fontSize: 12,
                    fontWeight: 'normal',
                    align: 'center'
                },
            },
            legned: {

            },
            tooltip: {
                show: true,
                showContent: true,
                alwaysShowContent: false,
                triggerOn: 'mousemove|click',
                renderMode: 'html',
                textStyle: {
                    color: '#fff',
                    fontSize: 13,
                    fontStyle: 'normal'
                },
                backgroundColor: 'rgba(50,50,50,0.7)'
            },
            dataset:{
                source: [
                ],
            },
            series: [
                {
                    type: 'pie'
                }
            ],
            category: true
        }
    }, {
        name: "散点图",
        icon: "iconFamily icon-scatter",
        img: require('@/assets/img/build/menu/scatter.png'),
        dataType: 0,
        httpUrl: "",
        sqlUrl:"/getsqldata",
        wsUrl: "",
        mqttUrl: "ws://broker.emqx.io:8083/mqtt",
        mqttConfig:{
            topic:'topic/mqttx',
            qos: 0,
            clean: true, // 保留会话
            connectTimeout: 4000, // 超时时间
            reconnectPeriod: 4000, // 重连时间间隔
            // 认证信息
            clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
            username:'',
            password:'',
        },
        dbName:"",
        dbInfo:{},
        sqlQuery: 'SELECT * from product LIMIT 3',
        requestMethod: 'get',
        requestHeader: {},
        requestParams: {},
        requestData: {},
        updateTime: 0,
        dataFilter: "(data)=>{\n  return data\n}",
        data: {
            data:[
                {product: 'Milk Tea', count: 235, score: 81.4},
                {product: 'Cheese Cocoa', count: 1042, score: 91.2},
                {product: 'Walnut Brownie', count: 988, score: 76.9}
            ]
        },
        component: {
            name: "scatter",
            width: 600,
            height: 300,
            scale: 1,
            Click:'(params)=>{\n   console.log(params);\n}',
            DblClick:'(params)=>{\n   console.log(params);\n}',
            MouseEnter:'(params)=>{\n   console.log(params);\n}',
            MouseLeave:'(params)=>{\n   console.log(params);\n}',
        },
        option: {
            title:{
                show: true,
                text: '',
                textStyle: {
                    color: '#333',
                    fontSize: 18,
                    fontWeight: 'normal'
                },
                textAlign: 'center',
                subtext: '',
                subtextStyle: {
                    color: '#333',
                    fontSize: 12,
                    fontWeight: 'normal',
                    align: 'center'
                },
            },
            legned: {

            },
            grid: {
                left: '10%' ,
                top: 60 ,
                right: '10%' ,
                bottom: 60 ,
                width: 'auto' ,
                height: 'auto'
            },
            xAxis: {
                name: '',
                nameTextStyle: {
                    color: '#333',
                    fontSize: 12
                },
                show: true,
                type: 'category' ,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#333'
                    }
                },
                splitLine: {
                    show: false,
                },
                splitNumber: 5,
                nameRotate: 0,
                inverse: false
            },
            yAxis: {
                name: '',
                nameTextStyle: {
                    color: '#333',
                    fontSize: 12
                },
                show: true,
                type: 'value' ,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#333'
                    }
                },
                splitLine: {
                    show: false,
                },
                splitNumber: 5,
                nameRotate: 0,
                inverse: false,
            },
            tooltip: {
                show: true,
                showContent: true,
                alwaysShowContent: false,
                triggerOn: 'mousemove|click',
                renderMode: 'html',
                textStyle: {
                    color: '#fff',
                    fontSize: 13,
                    fontStyle: 'normal'
                },
                backgroundColor: 'rgba(50,50,50,0.7)'
            },
            dataset:{
                source: [
                ],
            },
            series: [
                {
                    type: 'scatter'
                }
            ],
            category: true
        }
    }, {
        name: "平行坐标",
        icon: "iconFamily icon-parallel",
        img: require('@/assets/img/build/menu/parallel.png'),
        dataType: 0,
        httpUrl: "",
        sqlUrl:"/getsqldata",
        wsUrl: "",
        mqttUrl: "ws://broker.emqx.io:8083/mqtt",
        mqttConfig:{
            topic:'topic/mqttx',
            qos: 0,
            clean: true, // 保留会话
            connectTimeout: 4000, // 超时时间
            reconnectPeriod: 4000, // 重连时间间隔
            // 认证信息
            clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
            username:'',
            password:'',
        },
        dbName:"",
        dbInfo:{},
        sqlQuery: 'SELECT * from product LIMIT 3',
        requestMethod: 'get',
        requestHeader: {},
        requestParams: {},
        requestData: {},
        updateTime: 0,
        dataFilter: "(data)=>{\n  return data\n}",
        data: {
            data:[
                [1, 55, 9, 56, 0.46, 18, 6, '良'],
                [2, 25, 11, 21, 0.65, 34, 9, '优'],
                [3, 56, 7, 63, 0.3, 14, 5, '良'],
                [4, 33, 7, 29, 0.33, 16, 6, '优'],
                [5, 42, 24, 44, 0.76, 40, 16, '优'],
                [6, 82, 58, 90, 1.77, 68, 33, '良'],
                [7, 74, 49, 77, 1.46, 48, 27, '良'],
                [8, 78, 55, 80, 1.29, 59, 29, '良'],
                [9, 267, 216, 280, 4.8, 108, 64, '重度污染'],
                [10, 185, 127, 216, 2.52, 61, 27, '中度污染'],
                [11, 39, 19, 38, 0.57, 31, 15, '优'],
                [12, 41, 11, 40, 0.43, 21, 7, '优'],
                [13, 64, 38, 74, 1.04, 46, 22, '良'],
                [14, 108, 79, 120, 1.7, 75, 41, '轻度污染'],
                [15, 108, 63, 116, 1.48, 44, 26, '轻度污染'],
                [16, 33, 6, 29, 0.34, 13, 5, '优'],
                [17, 94, 66, 110, 1.54, 62, 31, '良'],
                [18, 186, 142, 192, 3.88, 93, 79, '中度污染'],
                [19, 57, 31, 54, 0.96, 32, 14, '良'],
                [20, 22, 8, 17, 0.48, 23, 10, '优'],
                [21, 39, 15, 36, 0.61, 29, 13, '优'],
                [22, 94, 69, 114, 2.08, 73, 39, '良'],
                [23, 99, 73, 110, 2.43, 76, 48, '良'],
                [24, 31, 12, 30, 0.5, 32, 16, '优'],
                [25, 42, 27, 43, 1, 53, 22, '优'],
                [26, 154, 117, 157, 3.05, 92, 58, '中度污染'],
                [27, 234, 185, 230, 4.09, 123, 69, '重度污染'],
                [28, 160, 120, 186, 2.77, 91, 50, '中度污染'],
                [29, 134, 96, 165, 2.76, 83, 41, '轻度污染'],
                [30, 52, 24, 60, 1.03, 50, 21, '良'],
                [31, 46, 5, 49, 0.28, 10, 6, '优']
            ]
        },
        component: {
            name: "parallel",
            width: 600,
            height: 300,
            scale: 1,
            Click:'(params)=>{\n   console.log(params);\n}',
            DblClick:'(params)=>{\n   console.log(params);\n}',
            MouseEnter:'(params)=>{\n   console.log(params);\n}',
            MouseLeave:'(params)=>{\n   console.log(params);\n}',
        },
        option: {
            title:{
                show: true,
                text: '',
                textStyle: {
                    color: '#333',
                    fontSize: 18,
                    fontWeight: 'normal'
                },
                textAlign: 'center',
                subtext: '',
                subtextStyle: {
                    color: '#333',
                    fontSize: 12,
                    fontWeight: 'normal',
                    align: 'center'
                },
            },
            legned: {

            },
            parallel: {
                left: '5%',
                right: '13%',
                bottom: '10%',
                top: '20%',
                parallelAxisDefault: {
                    type: 'value',
                    name: 'AQI指数',
                    nameLocation: 'end',
                    nameGap: 20,
                    nameTextStyle: {
                        fontSize: 12
                    }
                }
            },
            parallelAxis: [                     // 这是一个个『坐标轴』的定义
                {dim: 0, name: '日期'}, // 每个『坐标轴』有个 'dim' 属性，表示坐标轴的维度号。
                {dim: 1, name: 'AQI'},
                {dim: 2, name: 'PM2.5'},
                {dim: 3, name: 'PM10'},
                {dim: 4, name: 'CO'},
                {dim: 5, name: 'NO2'},
                {dim: 6, name: 'SO2'},
                {dim: 7, name: '等级',
                    type: 'category',           // 坐标轴也可以支持类别型数据
                    data: ['优', '良', '轻度污染', '中度污染', '重度污染', '严重污染']
                }
            ],
            tooltip: {
                show: true,
                showContent: true,
                alwaysShowContent: false,
                triggerOn: 'mousemove|click',
                renderMode: 'html',
                textStyle: {
                    color: '#fff',
                    fontSize: 13,
                    fontStyle: 'normal'
                },
                backgroundColor: 'rgba(50,50,50,0.7)'
            },
            dataset:{
                source: [
                ],
            },
            series: [
                {
                    type: 'parallel'
                }
            ],
            category: true
        }
    }, {
        name: "K线图",
        icon: "iconFamily icon-candlestick",
        img: require('@/assets/img/build/menu/candlestick.png'),
        dataType: 0,
        httpUrl: "",
        sqlUrl:"/getsqldata",
        wsUrl: "",
        mqttUrl: "ws://broker.emqx.io:8083/mqtt",
        mqttConfig:{
            topic:'topic/mqttx',
            qos: 0,
            clean: true, // 保留会话
            connectTimeout: 4000, // 超时时间
            reconnectPeriod: 4000, // 重连时间间隔
            // 认证信息
            clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
            username:'',
            password:'',
        },
        dbName:"",
        dbInfo:{},
        sqlQuery: 'SELECT * from product LIMIT 3',
        requestMethod: 'get',
        requestHeader: {},
        requestParams: {},
        requestData: {},
        updateTime: 0,
        dataFilter: "(data)=>{\n  return data\n}",
        data: {
            data:[
                ['2017-10-24',20, 34, 10, 38],
                ['2017-10-25',40, 35, 30, 50],
                ['2017-10-26',31, 38, 33, 44],
                ['2017-10-27',38, 15, 5, 42]
            ]
        },
        component: {
            name: "candlestick",
            width: 600,
            height: 300,
            scale: 1,
            Click:'(params)=>{\n   console.log(params);\n}',
            DblClick:'(params)=>{\n   console.log(params);\n}',
            MouseEnter:'(params)=>{\n   console.log(params);\n}',
            MouseLeave:'(params)=>{\n   console.log(params);\n}',
        },
        option: {
            title:{
                show: true,
                text: '',
                textStyle: {
                    color: '#333',
                    fontSize: 18,
                    fontWeight: 'normal'
                },
                textAlign: 'center',
                subtext: '',
                subtextStyle: {
                    color: '#333',
                    fontSize: 12,
                    fontWeight: 'normal',
                    align: 'center'
                },
            },
            legned: {

            },
            grid: {
                left: '10%' ,
                top: 60 ,
                right: '10%' ,
                bottom: 60 ,
                width: 'auto' ,
                height: 'auto'
            },
            xAxis: {
                name: '',
                nameTextStyle: {
                    color: '#333',
                    fontSize: 12
                },
                show: true,
                type: 'category' ,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#333'
                    }
                },
                splitLine: {
                    show: false,
                },
                splitNumber: 5,
                nameRotate: 0,
                inverse: false
            },
            yAxis: {
                name: '',
                nameTextStyle: {
                    color: '#333',
                    fontSize: 12
                },
                show: true,
                type: 'value' ,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#333'
                    }
                },
                splitLine: {
                    show: false,
                },
                splitNumber: 5,
                nameRotate: 0,
                inverse: false,
            },
            tooltip: {
                show: true,
                showContent: true,
                alwaysShowContent: false,
                triggerOn: 'mousemove|click',
                renderMode: 'html',
                textStyle: {
                    color: '#fff',
                    fontSize: 13,
                    fontStyle: 'normal'
                },
                backgroundColor: 'rgba(50,50,50,0.7)'
            },
            dataset:{
                source: [
                ],
            },
            series: [
                {
                    type: 'candlestick'
                }
            ],
            category: true
        }
    }, {
        name: "漏斗图",
        icon: 'iconFamily icon-funnel',
        img: require('@/assets/img/build/menu/funnel.png'),
        dataType: 0,
        httpUrl: "",
        sqlUrl:"/getsqldata",
        wsUrl: "",
        mqttUrl: "ws://broker.emqx.io:8083/mqtt",
        mqttConfig:{
            topic:'topic/mqttx',
            qos: 0,
            clean: true, // 保留会话
            connectTimeout: 4000, // 超时时间
            reconnectPeriod: 4000, // 重连时间间隔
            // 认证信息
            clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
            username:'',
            password:'',
        },
        dbName:"",
        dbInfo:{},
        sqlQuery: 'SELECT * from product LIMIT 3',
        requestMethod: 'get',
        requestHeader: {},
        requestParams: {},
        requestData: {},
        updateTime: 0,
        dataFilter: "(data)=>{\n  return data\n}",
        data: {
            data:[
                { value: 60, name: 'Visit' },
                { value: 40, name: 'Inquiry' },
                { value: 20, name: 'Order' },
                { value: 80, name: 'Click' },
                { value: 100, name: 'Show' }
            ]
        },
        component: {
            name: "funnel",
            width: 600,
            height: 300,
            scale: 1,
            Click:'(params)=>{\n   console.log(params);\n}',
            DblClick:'(params)=>{\n   console.log(params);\n}',
            MouseEnter:'(params)=>{\n   console.log(params);\n}',
            MouseLeave:'(params)=>{\n   console.log(params);\n}',
        },
        option: {
            title:{
                show: true,
                text: '',
                textStyle: {
                    color: '#333',
                    fontSize: 18,
                    fontWeight: 'normal'
                },
                textAlign: 'center',
                subtext: '',
                subtextStyle: {
                    color: '#333',
                    fontSize: 12,
                    fontWeight: 'normal',
                    align: 'center'
                },
            },
            legned: {

            },
            tooltip: {
                show: true,
                showContent: true,
                alwaysShowContent: false,
                triggerOn: 'mousemove|click',
                renderMode: 'html',
                textStyle: {
                    color: '#fff',
                    fontSize: 13,
                    fontStyle: 'normal'
                },
                backgroundColor: 'rgba(50,50,50,0.7)'
            },
            dataset:{
                source: [
                ],
            },
            series: [
                {
                    type: 'funnel',
                    left: '10%',
                    top: 60,
                    bottom: 60,
                    width: '80%',
                    min: 0,
                    max: 100,
                    minSize: '0%',
                    maxSize: '100%',
                    sort: 'descending',
                    gap: 2,
                    label: {
                        show: true,
                        position: 'inside'
                    },
                    labelLine: {
                        length: 10,
                        lineStyle: {
                            width: 1,
                            type: 'solid'
                        }
                    },
                    itemStyle: {
                        borderColor: '#fff',
                        borderWidth: 1
                    },
                    emphasis: {
                        label: {
                            fontSize: 20
                        }
                    }
                }
            ],
            category: true
         }
      }]
    },
    {
        label: '文本',
        icon: 'iconFamily icon-text',
        children: [{
            name: "文本框",
            icon: 'iconFamily icon-textbox',
            img: require('@/assets/img/build/menu/text.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: "文本框"
            },
            component: {
                name: "textbox",
                width: 120,
                height: 50,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                "display": "flex",
                "-webkit-box-align": "center",
                "-ms-flex-align": "center",
                "align-items": "center",
                "justify-content": "center",
                "font-size": "26px",
                "font-style": "normal",
                "font-weight": "normal",
                "color": "#fff",
                "background-color": "#3365b9"
            }
        }, {
            name: "跑马灯",
            icon: 'iconFamily icon-marquee',
            img: require('@/assets/img/build/menu/text2.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: "跑马灯"
            },
            component: {
                name: "marquee",
                width: 150,
                height: 80,
                scale: 1,
                check: '',
                scrollTime: 5,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                "display": "flex",
                "-webkit-box-align": "center",
                "-ms-flex-align": "center",
                "align-items": "center",
                "font-size": "26px",
                "font-style": "normal",
                "font-weight": "normal",
                "color": "#fff",
                "background-color": "#3365b9"
            }
        }, {
            name: "超链接",
            icon: 'iconFamily icon-link',
            img: require('@/assets/img/build/menu/text3.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: "超链接"
            },
            component: {
                name: "hyperlink",
                width: 100,
                height: 50,
                scale: 1,
                link: true,
                linkHref: 'https://www.runoob.com',
                linkTarget: '_self',
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                "display": "flex",
                "-webkit-box-align": "center",
                "-ms-flex-align": "center",
                "align-items": "center",
                "justify-content": "center",
                "font-size": "26px",
                "font-style": "normal",
                "font-weight": "normal",
                "color": "#fff",
                "background-color": "#3365b9"
            }
        }, {
            name: "实时时间",
            icon: 'iconFamily icon-datetime',
            img: require('@/assets/img/build/menu/datetime.png'),
            component: {
                name: "datetime",
                width: 300,
                height: 50,
                scale: 1,
                check: '',
                format: 'YYYY-MM-DD hh:mm:ss',
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                "display": "flex",
                "-webkit-box-align": "center",
                "-ms-flex-align": "center",
                "align-items": "center",
                "justify-content": "center",
                "font-size": "26px",
                "font-style": "normal",
                "font-weight": "normal",
                "color": "#fff",
                "background-color": "#3365b9"
            }
        }]
    },
    {
        label: '媒体',
        icon: 'iconFamily icon-media',
        children: [{
            name: "图片",
            icon: 'iconFamily icon-picture',
            img: require('@/assets/img/build/menu/img.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: 'https://cdn.pixabay.com/photo/2024/03/29/02/30/ai-generated-8662021_960_720.jpg'
            },
            component: {
                name: 'image',
                width: 360,
                height: 260,
                scale: 1,
                duration: '1000',
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                "display": "flex",
                "-webkit-box-align": "center",
                "-ms-flex-align": "center",
                "align-items": "center",
                "justify-content": "center",
                "background-color": "transparent"
            }
        }, {
            name: "轮播图",
            icon: 'iconFamily icon-carousel',
            img: require('@/assets/img/build/menu/carousel.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: [{
                    path: 'https://cdn.pixabay.com/photo/2023/12/18/14/30/winter-8456170_960_720.png',
                }, {
                    path: 'https://cdn.pixabay.com/photo/2023/11/18/19/06/futuristic-home-8397004_960_720.jpg',
                }, {
                    path: 'https://cdn.pixabay.com/photo/2024/05/26/15/27/anime-8788959_960_720.jpg'
                }]
            },
            component: {
                name: 'carousel',
                width: 380,
                height: 260,
                scale: 1,
                type: '',
                direction: 'horizontal',
                interval: 3000,
                indicatorPosition: '',
                trigger: 'hover',
                arrow: 'hover',
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                "display": "flex",
                "-webkit-box-align": "center",
                "-ms-flex-align": "center",
                "align-items": "center",
                "justify-content": "center",
                "background-color": "transparent"
            },
        }, {
            name: "iframe",
            icon: 'iconFamily icon-iframe',
            img: require('@/assets/img/build/menu/iframe.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: 'https://www.runoob.com'
            },
            component: {
                name: 'myFrame',
                width: 380,
                height: 260,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                border: 'none'
            }
        }, {
            name: "video",
            icon: 'iconFamily icon-video',
            img: require('@/assets/img/build/menu/video.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: {
                    src: '/media/烟火 (剧场版)-吴奇隆.mp4',
                    type: 'video/mp4'
                }
            },
            component: {
                name: "myVideo",
                width: 670,
                height: 370,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                autoplay: true,
                controls: true,
                loop: true,
                fill: true,
            }
        }]
    },
    {
        label: '仪表',
        icon: 'iconFamily icon-gauge',
        children: [{
            name: "翻牌器",
            icon: 'iconFamily icon-flop',
            img: require('@/assets/img/build/menu/flop.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: [10, 100]
            },
            component: {
                name: "flop",
                width: 445.6,
                height: 86.56,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                textAlign: 'center',
                fontSize: 50,
                color: "#afdef2",
                backgroundColor: "#132d4f",
                content: '{nt}个{nt}元',
            },
        }, {
            name: "钟表",
            icon: 'iconFamily icon-clock',
            img: require('@/assets/img/build/menu/gauge.png'),
            dataType: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {

            },
            component: {
                name: "clock",
                width: 590,
                height: 525,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                series: [
                    {
                        name: 'hour',
                        type: 'gauge',
                        startAngle: 90,
                        endAngle: -270,
                        min: 0,
                        max: 12,
                        splitNumber: 12,
                        clockwise: true,
                        axisLine: {
                            lineStyle: {
                                width: 15,
                                color: [[1, 'rgba(0,0,0,0.7)']],
                                shadowColor: 'rgba(0, 0, 0, 0.5)',
                                shadowBlur: 15
                            }
                        },
                        splitLine: {
                            lineStyle: {
                                shadowColor: 'rgba(0, 0, 0, 0.3)',
                                shadowBlur: 3,
                                shadowOffsetX: 1,
                                shadowOffsetY: 2
                            }
                        },
                        axisLabel: {
                            fontSize: 50,
                            distance: 25,
                            formatter: function (value) {
                                if (value === 0) {
                                    return '';
                                }
                                return value + '';
                            }
                        },
                        anchor: {
                            show: true,
                            icon: 'path://M532.8,70.8C532.8,70.8,532.8,70.8,532.8,70.8L532.8,70.8C532.7,70.8,532.8,70.8,532.8,70.8z M456.1,49.6c-2.2-6.2-8.1-10.6-15-10.6h-37.5v10.6h37.5l0,0c2.9,0,5.3,2.4,5.3,5.3c0,2.9-2.4,5.3-5.3,5.3v0h-22.5c-1.5,0.1-3,0.4-4.3,0.9c-4.5,1.6-8.1,5.2-9.7,9.8c-0.6,1.7-0.9,3.4-0.9,5.3v16h10.6v-16l0,0l0,0c0-2.7,2.1-5,4.7-5.3h10.3l10.4,21.2h11.8l-10.4-21.2h0c6.9,0,12.8-4.4,15-10.6c0.6-1.7,0.9-3.5,0.9-5.3C457,53,456.7,51.2,456.1,49.6z M388.9,92.1h11.3L381,39h-3.6h-11.3L346.8,92v0h11.3l3.9-10.7h7.3h7.7l3.9-10.6h-7.7h-7.3l7.7-21.2v0L388.9,92.1z M301,38.9h-10.6v53.1H301V70.8h28.4l3.7-10.6H301V38.9zM333.2,38.9v10.6v10.7v31.9h10.6V38.9H333.2z M249.5,81.4L249.5,81.4L249.5,81.4c-2.9,0-5.3-2.4-5.3-5.3h0V54.9h0l0,0c0-2.9,2.4-5.3,5.3-5.3l0,0l0,0h33.6l3.9-10.6h-37.5c-1.9,0-3.6,0.3-5.3,0.9c-4.5,1.6-8.1,5.2-9.7,9.7c-0.6,1.7-0.9,3.5-0.9,5.3l0,0v21.3c0,1.9,0.3,3.6,0.9,5.3c1.6,4.5,5.2,8.1,9.7,9.7c1.7,0.6,3.5,0.9,5.3,0.9h33.6l3.9-10.6H249.5z M176.8,38.9v10.6h49.6l3.9-10.6H176.8z M192.7,81.4L192.7,81.4L192.7,81.4c-2.9,0-5.3-2.4-5.3-5.3l0,0v-5.3h38.9l3.9-10.6h-53.4v10.6v5.3l0,0c0,1.9,0.3,3.6,0.9,5.3c1.6,4.5,5.2,8.1,9.7,9.7c1.7,0.6,3.4,0.9,5.3,0.9h23.4h10.2l3.9-10.6l0,0H192.7z M460.1,38.9v10.6h21.4v42.5h10.6V49.6h17.5l3.8-10.6H460.1z M541.6,68.2c-0.2,0.1-0.4,0.3-0.7,0.4C541.1,68.4,541.4,68.3,541.6,68.2L541.6,68.2z M554.3,60.2h-21.6v0l0,0c-2.9,0-5.3-2.4-5.3-5.3c0-2.9,2.4-5.3,5.3-5.3l0,0l0,0h33.6l3.8-10.6h-37.5l0,0c-6.9,0-12.8,4.4-15,10.6c-0.6,1.7-0.9,3.5-0.9,5.3c0,1.9,0.3,3.7,0.9,5.3c2.2,6.2,8.1,10.6,15,10.6h21.6l0,0c2.9,0,5.3,2.4,5.3,5.3c0,2.9-2.4,5.3-5.3,5.3l0,0h-37.5v10.6h37.5c6.9,0,12.8-4.4,15-10.6c0.6-1.7,0.9-3.5,0.9-5.3c0-1.9-0.3-3.7-0.9-5.3C567.2,64.6,561.3,60.2,554.3,60.2z',
                            showAbove: false,
                            offsetCenter: [0, '-35%'],
                            size: 120,
                            keepAspect: true,
                            itemStyle: {
                                color: '#707177'
                            }
                        },
                        pointer: {
                            icon: 'path://M2.9,0.7L2.9,0.7c1.4,0,2.6,1.2,2.6,2.6v115c0,1.4-1.2,2.6-2.6,2.6l0,0c-1.4,0-2.6-1.2-2.6-2.6V3.3C0.3,1.9,1.4,0.7,2.9,0.7z',
                            width: 12,
                            length: '55%',
                            offsetCenter: [0, '8%'],
                            itemStyle: {
                                color: '#C0911F',
                                shadowColor: 'rgba(0, 0, 0, 0.3)',
                                shadowBlur: 8,
                                shadowOffsetX: 2,
                                shadowOffsetY: 4
                            }
                        },
                        detail: {
                            show: false
                        },
                        title: {
                            offsetCenter: [0, '30%']
                        },
                        data: [
                            {
                                value: 0
                            }
                        ]
                    },
                    {
                        name: 'minute',
                        type: 'gauge',
                        startAngle: 90,
                        endAngle: -270,
                        min: 0,
                        max: 60,
                        clockwise: true,
                        axisLine: {
                            show: false
                        },
                        splitLine: {
                            show: false
                        },
                        axisTick: {
                            show: false
                        },
                        axisLabel: {
                            show: false
                        },
                        pointer: {
                            icon: 'path://M2.9,0.7L2.9,0.7c1.4,0,2.6,1.2,2.6,2.6v115c0,1.4-1.2,2.6-2.6,2.6l0,0c-1.4,0-2.6-1.2-2.6-2.6V3.3C0.3,1.9,1.4,0.7,2.9,0.7z',
                            width: 8,
                            length: '70%',
                            offsetCenter: [0, '8%'],
                            itemStyle: {
                                color: '#C0911F',
                                shadowColor: 'rgba(0, 0, 0, 0.3)',
                                shadowBlur: 8,
                                shadowOffsetX: 2,
                                shadowOffsetY: 4
                            }
                        },
                        anchor: {
                            show: true,
                            size: 20,
                            showAbove: false,
                            itemStyle: {
                                borderWidth: 15,
                                borderColor: '#C0911F',
                                shadowColor: 'rgba(0, 0, 0, 0.3)',
                                shadowBlur: 8,
                                shadowOffsetX: 2,
                                shadowOffsetY: 4
                            }
                        },
                        detail: {
                            show: false
                        },
                        title: {
                            offsetCenter: ['0%', '-40%']
                        },
                        data: [
                            {
                                value: 0
                            }
                        ]
                    },
                    {
                        name: 'second',
                        type: 'gauge',
                        startAngle: 90,
                        endAngle: -270,
                        min: 0,
                        max: 60,
                        animationEasingUpdate: 'bounceOut',
                        clockwise: true,
                        axisLine: {
                            show: false
                        },
                        splitLine: {
                            show: false
                        },
                        axisTick: {
                            show: false
                        },
                        axisLabel: {
                            show: false
                        },
                        pointer: {
                            icon: 'path://M2.9,0.7L2.9,0.7c1.4,0,2.6,1.2,2.6,2.6v115c0,1.4-1.2,2.6-2.6,2.6l0,0c-1.4,0-2.6-1.2-2.6-2.6V3.3C0.3,1.9,1.4,0.7,2.9,0.7z',
                            width: 4,
                            length: '85%',
                            offsetCenter: [0, '8%'],
                            itemStyle: {
                                color: '#C0911F',
                                shadowColor: 'rgba(0, 0, 0, 0.3)',
                                shadowBlur: 8,
                                shadowOffsetX: 2,
                                shadowOffsetY: 4
                            }
                        },
                        anchor: {
                            show: true,
                            size: 15,
                            showAbove: true,
                            itemStyle: {
                                color: '#C0911F',
                                shadowColor: 'rgba(0, 0, 0, 0.3)',
                                shadowBlur: 8,
                                shadowOffsetX: 2,
                                shadowOffsetY: 4
                            }
                        },
                        detail: {
                            show: false
                        },
                        title: {
                            offsetCenter: ['0%', '-40%']
                        },
                        data: [
                            {
                                value: 0
                            }
                        ]
                    }
                ]
            }
        }, {
            name: "仪表盘",
            icon: 'iconFamily icon-meter',
            img: require('@/assets/img/build/menu/gauge.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: [{
                    value: 50,
                    name: 'SCORE'
                }]
            },
            component: {
                name: "gauge",
                width: 390,
                height: 315,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                tooltip: {
                    formatter: '{a} <br/>{b} : {c}%'
                },
                series: {
                    name: 'Pressure',
                    type: 'gauge',
                    startAngle: 225,
                    endAngle: -45,
                    min: 0,
                    max: 200,
                    splitNumber: 10,
                    progress: {
                        show: true
                    },
                    detail: {
                        valueAnimation: true,
                        formatter: '{value}'
                    },
                    data: [
                        {
                            value: 50,
                            name: 'SCORE'
                        }
                    ]
                }
            }
        }, {
            name: "速度表",
            icon: 'iconFamily icon-speedometer',
            img: require('@/assets/img/build/menu/gauge.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: [{
                    value: 50
                }]
            },
            component: {
                name: "speedometer",
                width: 550,
                height: 500,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                tooltip: {
                    formatter: '{a} <br/>{b} : {c}%'
                },
                series: {
                        type: 'gauge',
                        startAngle: 180,
                        endAngle: 0,
                        min: 0,
                        max: 200,
                        splitNumber: 10,
                        itemStyle: {
                            color: '#58D9F9',
                            shadowColor: 'rgba(0,138,255,0.45)',
                            shadowBlur: 10,
                            shadowOffsetX: 2,
                            shadowOffsetY: 2
                        },
                        progress: {
                            show: true,
                            roundCap: true,
                            width: 18
                        },
                        pointer: {
                            icon: 'path://M2090.36389,615.30999 L2090.36389,615.30999 C2091.48372,615.30999 2092.40383,616.194028 2092.44859,617.312956 L2096.90698,728.755929 C2097.05155,732.369577 2094.2393,735.416212 2090.62566,735.56078 C2090.53845,735.564269 2090.45117,735.566014 2090.36389,735.566014 L2090.36389,735.566014 C2086.74736,735.566014 2083.81557,732.63423 2083.81557,729.017692 C2083.81557,728.930412 2083.81732,728.84314 2083.82081,728.755929 L2088.2792,617.312956 C2088.32396,616.194028 2089.24407,615.30999 2090.36389,615.30999 Z',
                            length: '75%',
                            width: 16,
                            offsetCenter: [0, '5%']
                        },
                        axisLine: {
                            roundCap: true,
                            lineStyle: {
                                width: 18
                            }
                        },
                        axisTick: {
                            splitNumber: 2,
                            lineStyle: {
                                width: 2,
                                color: '#999'
                            }
                        },
                        splitLine: {
                            length: 12,
                            lineStyle: {
                                width: 3,
                                color: '#999'
                            }
                        },
                        axisLabel: {
                            distance: 30,
                            color: '#999',
                            fontSize: 20
                        },
                        title: {
                            show: false
                        },
                        detail: {
                            backgroundColor: '#fff',
                            borderColor: '#999',
                            borderWidth: 2,
                            width: '60%',
                            lineHeight: 40,
                            height: 40,
                            borderRadius: 8,
                            offsetCenter: [0, '35%'],
                            valueAnimation: true,
                            formatter: function (value) {
                                return '{value|' + value.toFixed(0) + '}{unit|km/h}';
                            },
                            rich: {
                                value: {
                                    fontSize: 50,
                                    fontWeight: 'bolder',
                                    color: '#777'
                                },
                                unit: {
                                    fontSize: 20,
                                    color: '#999',
                                    padding: [0, 0, -20, 10]
                                }
                            }
                        },
                        data: [
                            {
                                value: 100
                            }
                        ]
                }
            }
        }, {
            name: "气温表",
            icon: 'iconFamily icon-thermometer',
            img: require('@/assets/img/build/menu/gauge.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: [{
                    value: 50
                }]
            },
            component: {
                name: "thermometer",
                width: 390,
                height: 314,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                tooltip: {
                    formatter: '{a} <br/>{b} : {c}%'
                },
                series: {
                    type: 'gauge',
                    center: ['50%', '60%'],
                    startAngle: 200,
                    endAngle: -20,
                    min: 0,
                    max: 60,
                    splitNumber: 12,
                    itemStyle: {
                        color: '#FFAB91'
                    },
                    progress: {
                        show: true,
                        width: 30
                    },
                    pointer: {
                        show: false
                    },
                    axisLine: {
                        lineStyle: {
                            width: 30
                        }
                    },
                    axisTick: {
                        distance: -45,
                        splitNumber: 5,
                        lineStyle: {
                            width: 2,
                            color: '#999'
                        }
                    },
                    splitLine: {
                        distance: -52,
                        length: 14,
                        lineStyle: {
                            width: 3,
                            color: '#999'
                        }
                    },
                    axisLabel: {
                        distance: -20,
                        color: '#999',
                        fontSize: 20
                    },
                    anchor: {
                        show: false
                    },
                    title: {
                        show: false
                    },
                    detail: {
                        valueAnimation: true,
                        width: '60%',
                        lineHeight: 40,
                        borderRadius: 8,
                        offsetCenter: [0, '-15%'],
                        fontSize: 60,
                        fontWeight: 'bolder',
                        formatter: '{value} °C',
                        color: 'inherit'
                    },
                    data: [
                        {
                            value: 20
                        }
                    ]
                }
            }
        }, {
            name: "气压表",
            icon: 'iconFamily icon-barometer',
            img: require('@/assets/img/build/menu/gauge.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: [{
                    value: 50,
                    name: 'SCORE'
                }]
            },
            component: {
                name: "barometer",
                width: 390,
                height: 315,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                tooltip: {
                    formatter: '{a} <br/>{b} : {c}%'
                },
                series: {
                    type: 'gauge',
                    startAngle: 225,
                    endAngle: -45,
                    min: 0,
                    max: 100,
                    splitNumber: 10,
                    radius: '80%',
                    axisLine: {
                        lineStyle: {
                            color: [[1, '#f00']],
                            width: 3
                        }
                    },
                    splitLine: {
                        distance: -18,
                        length: 18,
                        lineStyle: {
                            color: '#f00'
                        }
                    },
                    axisTick: {
                        distance: -12,
                        length: 10,
                        lineStyle: {
                            color: '#f00'
                        }
                    },
                    axisLabel: {
                        distance: -50,
                        color: '#f00',
                        fontSize: 25
                    },
                    anchor: {
                        show: true,
                        size: 20,
                        itemStyle: {
                            borderColor: '#000',
                            borderWidth: 2
                        }
                    },
                    pointer: {
                        offsetCenter: [0, '10%'],
                        icon: 'path://M2090.36389,615.30999 L2090.36389,615.30999 C2091.48372,615.30999 2092.40383,616.194028 2092.44859,617.312956 L2096.90698,728.755929 C2097.05155,732.369577 2094.2393,735.416212 2090.62566,735.56078 C2090.53845,735.564269 2090.45117,735.566014 2090.36389,735.566014 L2090.36389,735.566014 C2086.74736,735.566014 2083.81557,732.63423 2083.81557,729.017692 C2083.81557,728.930412 2083.81732,728.84314 2083.82081,728.755929 L2088.2792,617.312956 C2088.32396,616.194028 2089.24407,615.30999 2090.36389,615.30999 Z',
                        length: '115%',
                        itemStyle: {
                            color: '#000'
                        }
                    },
                    detail: {
                        valueAnimation: true,
                        precision: 1
                    },
                    title: {
                        offsetCenter: [0, '-50%']
                    },
                    data: [
                        {
                            value: 58.46,
                            name: 'PLP'
                        }
                    ]
                }
            }
        }]
    },
    {
        label: '表格',
        icon: 'iconFamily icon-grid',
        children: [{
            name: "轮播表",
            icon: 'iconFamily icon-scrolltable',
            img: require('@/assets/img/build/menu/table.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: [
                    ['行1列1', '行1列2', '行1列3'],
                    ['行2列1', '行2列2', '行2列3'],
                    ['行3列1', '行3列2', '行3列3'],
                    ['行4列1', '行4列2', '行4列3'],
                    ['行5列1', '行5列2', '行5列3'],
                    ['行6列1', '行6列2', '行6列3'],
                    ['行7列1', '行7列2', '行7列3'],
                    ['行8列1', '行8列2', '行8列3'],
                    ['行9列1', '行9列2', '行9列3'],
                    ['行10列1', '行10列2', '行10列3'],
                ]
            },
            component: {
                name: "scroll-table",
                width: 700,
                height: 350,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                index: true,
                indexHeader: '#',
                header: ['列1', '列2', '列3'],
                headerBGC: '#00BAFF',
                headerHeight: 35,
                columnWidth: [50],
                oddRowBGC: '#003B51',
                evenRowBGC: '#0A2732',
                waitTime: 2000,
                carousel: 'single',
                hoverPause: true,
                align: ['center'],
            }
        }, {
            name: "排名轮播表",
            icon: "iconFamily icon-ranktable",
            img: require('@/assets/img/build/menu/table.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            data: {
                data: [
                    {
                        name: '周口',
                        value: 55,
                    },
                    {
                        name: '南阳',
                        value: 120,
                    },
                    {
                        name: '西峡',
                        value: 78,
                    },
                    {
                        name: '驻马店',
                        value: 66,
                    },
                    {
                        name: '新乡',
                        value: 80,
                    },
                    {
                        name: '信阳',
                        value: 45,
                    },
                    {
                        name: '漯河',
                        value: 29,
                    },
                ]
            },
            component: {
                name: "scroll-ranking-table",
                width: 700,
                height: 350,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n  console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                waitTime: 2000,
                carousel: 'single',
                unit: '',
                sort: true,
                textColor: '#fff',
                color: '#1370fb',
                fontSize: 13
            }
        }]
    },
    {
        label: '边框',
        icon: 'iconFamily icon-border',
        children: [{
            name: "边框1",
            icon: 'iconFamily icon-border1',
            img: require('@/assets/img/build/menu/borderBox_01.gif'),
            data: {},
            component: {
                name: "border1",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 1,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                dur: undefined
            }
        }, {
            name: "边框2",
            icon: 'iconFamily icon-border2',
            img: require('@/assets/img/build/menu/borderBox_02.png'),
            data: {},
            component: {
                name: "border2",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 2,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                dur: undefined
            }
        }, {
            name: "边框3",
            icon: 'iconFamily icon-border3',
            img: require('@/assets/img/build/menu/borderBox_03.png'),
            data: {},
            component: {
                name: "border3",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 3,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                dur: undefined
            }
        }, {
            name: "边框4",
            icon: 'iconFamily icon-border4',
            img: require('@/assets/img/build/menu/borderBox_04.png'),
            data: {},
            component: {
                name: "border4",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 4,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                reverse: false,
                dur: undefined
            }
        }, {
            name: "边框5",
            icon: 'iconFamily icon-border5',
            img: require('@/assets/img/build/menu/borderBox_05.png'),
            data: {},
            component: {
                name: "border5",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 5,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                reverse: false,
                dur: undefined
            }
        }, {
            name: "边框6",
            icon: 'iconFamily icon-border6',
            img: require('@/assets/img/build/menu/borderBox_06.png'),
            data: {},
            component: {
                name: "border6",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 6,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                dur: undefined
            }
        }, {
            name: "边框7",
            icon: 'iconFamily icon-border7',
            img: require('@/assets/img/build/menu/borderBox_07.png'),
            data: {},
            component: {
                name: "border7",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 7,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                dur: undefined
            }
        }, {
            name: "边框8",
            icon: 'iconFamily icon-border8',
            img: require('@/assets/img/build/menu/borderBox_08.gif'),
            data: {},
            component: {
                name: "border8",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 8,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                reverse: false,
                dur: undefined
            }
        }, {
            name: "边框9",
            icon: 'iconFamily icon-border9',
            img: require('@/assets/img/build/menu/borderBox_09.png'),
            data: {},
            component: {
                name: "border9",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 9,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                dur: undefined
            }
        }, {
            name: "边框10",
            icon: 'iconFamily icon-border10',
            img: require('@/assets/img/build/menu/borderBox_10.png'),
            data: {},
            component: {
                name: "border10",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 10,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                dur: undefined
            }
        }, {
            name: "边框11",
            icon: 'iconFamily icon-border11',
            img: require('@/assets/img/build/menu/borderBox_11.png'),
            data: {},
            component: {
                name: "border11",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 11,
                title: '',
                titleWidth: 250,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                dur: undefined
            }
        }, {
            name: "边框12",
            icon: 'iconFamily icon-border12',
            img: require('@/assets/img/build/menu/borderBox_12.png'),
            data: {},
            component: {
                name: "border12",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 12,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                dur: undefined
            }
        }, {
            name: "边框13",
            icon: 'iconFamily icon-border13',
            img: require('@/assets/img/build/menu/borderBox_13.png'),
            data: {},
            component: {
                name: "border13",
                width: 300,
                height: 150,
                scale: 1
            },
            option: {
                type: 13,
                color: ['#4fd2dd', '#235fa7'],
                backgroundColor: 'transparent',
                dur: undefined
            }
        }]
    },
    {
        label: '装饰',
        icon: 'iconFamily icon-decoration',
        children: [{
            name: "装饰1",
            icon: 'iconFamily icon-decoration1',
            img: require('@/assets/img/build/menu/decorate_01.gif'),
            data: {},
            component: {
                name: "decoration1",
                width: 200,
                height: 50,
                scale: 1
            },
            option: {
                type: 1,
                color: ['#4fd2dd', '#235fa7'],
                dur: undefined
            }
        }, {
            name: "装饰2",
            icon: 'iconFamily icon-decoration2',
            img: require('@/assets/img/build/menu/decorate_02.gif'),
            data: {},
            component: {
                name: "decoration2",
                width: 200,
                height: 5,
                scale: 1
            },
            option: {
                type: 2,
                color: ['#4fd2dd', '#235fa7'],
                reverse: false,
                dur: undefined
            }
        }, {
            name: "装饰3",
            icon: 'iconFamily icon-decoration3',
            img: require('@/assets/img/build/menu/decorate_03.gif'),
            data: {},
            component: {
                name: "decoration3",
                width: 250,
                height: 30,
                scale: 1
            },
            option: {
                type: 3,
                color: ['#4fd2dd', '#235fa7'],
                dur: undefined
            }
        }, {
            name: "装饰4",
            icon: 'iconFamily icon-decoration4',
            img: require('@/assets/img/build/menu/decorate_04.gif'),
            data: {},
            component: {
                name: "decoration4",
                width: 5,
                height: 150,
                scale: 1
            },
            option: {
                type: 4,
                color: ['#4fd2dd', '#235fa7'],
                reverse: false,
                dur: undefined
            }
        }, {
            name: "装饰5",
            icon: 'iconFamily icon-decoration5',
            img: require('@/assets/img/build/menu/decorate_05.png'),
            data: {},
            component: {
                name: "decoration5",
                width: 300,
                height: 50,
                scale: 1
            },
            option: {
                type: 5,
                color: ['#4fd2dd', '#235fa7'],
                dur: undefined
            }
        }, {
            name: "装饰6",
            icon: 'iconFamily icon-decoration6',
            img: require('@/assets/img/build/menu/decorate_06.gif'),
            data: {},
            component: {
                name: "decoration6",
                width: 300,
                height: 30,
                scale: 1
            },
            option: {
                type: 6,
                color: ['#4fd2dd', '#235fa7'],
                dur: undefined
            }
        }, {
            name: "装饰7",
            icon: 'iconFamily icon-decoration7',
            img: require('@/assets/img/build/menu/decorate_07.png'),
            data: {},
            component: {
                name: "decoration7",
                width: 150,
                height: 30,
                scale: 1
            },
            option: {
                type: 7,
                color: ['#4fd2dd', '#235fa7'],
                title: '',
                "font-size": "26px",
                "font-style": "normal",
                "font-weight": "normal",
                "font-color": "#fff",
                dur: undefined
            }
        }, {
            name: "装饰8",
            icon: 'iconFamily icon-decoration8',
            img: require('@/assets/img/build/menu/decorate_08.png'),
            data: {},
            component: {
                name: "decoration8",
                width: 300,
                height: 50,
                scale: 1
            },
            option: {
                type: 8,
                color: ['#4fd2dd', '#235fa7'],
                reverse: false,
                dur: undefined
            }
        }, {
            name: "装饰9",
            icon: 'iconFamily icon-decoration9',
            img: require('@/assets/img/build/menu/decorate_09.gif'),
            data: {},
            component: {
                name: "decoration9",
                width: 150,
                height: 150,
                scale: 1
            },
            option: {
                type: 9,
                color: ['#4fd2dd', '#235fa7'],
                title: '66%',
                "font-size": "26px",
                "font-style": "normal",
                "font-weight": "normal",
                "font-color": "#fff",
                dur: undefined
            }
        }, {
            name: "装饰10",
            icon: 'iconFamily icon-decoration10',
            img: require('@/assets/img/build/menu/decorate_10.png'),
            data: {},
            component: {
                name: "decoration10",
                width: 200,
                height: 5,
                scale: 1
            },
            option: {
                type: 10,
                color: ['#4fd2dd', '#235fa7'],
                dur: undefined
            }
        }, {
            name: "装饰11",
            icon: 'iconFamily icon-decoration11',
            img: require('@/assets/img/build/menu/decorate_11.png'),
            data: {},
            component: {
                name: "decoration11",
                width: 150,
                height: 150,
                scale: 1
            },
            option: {
                type: 11,
                color: ['#4fd2dd', '#235fa7'],
                title: '',
                "font-size": "26px",
                "font-style": "normal",
                "font-weight": "normal",
                "font-color": "#fff",
                dur: undefined
            }
        }, {
            name: "装饰12",
            icon: 'iconFamily icon-decoration12',
            img: require('@/assets/img/build/menu/decorate_12.gif'),
            data: {},
            component: {
                name: "decoration12",
                width: 150,
                height: 150,
                scale: 1
            },
            option: {
                type: 12,
                color: ['#4fd2dd', '#235fa7'],
                dur: undefined
            }
        }]
    },
    {
        label: '地图',
        icon: 'iconFamily icon-map',
        children: [{
            name: "GEO地图",
            icon: 'iconFamily icon-geomap',
            img: require('@/assets/img/build/menu/map.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            stylesFormatter: "",
            data: {
                data:[
                    [116.397176, 39.917248, 18],
                    [116.397177, 39.937258, 20]
                ]
            },
            pathMap: "/map/北京市.json",
            component: {
                name: "geoMap",
                width: 600,
                height: 300,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n   console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                title:{
                    show: true,
                    text: '',
                    textStyle: {
                        color: '#333',
                        fontSize: 18,
                        fontWeight: 'normal'
                    },
                    textAlign: 'center',
                    subtext: '',
                    subtextStyle: {
                        color: '#333',
                        fontSize: 12,
                        fontWeight: 'normal',
                        align: 'center'
                    },
                },
                legned: {

                },
                grid: {
                    left: '10%' ,
                    top: 60 ,
                    right: '10%' ,
                    bottom: 60 ,
                    width: 'auto' ,
                    height: 'auto'
                },
                xAxis: {
                    name: '',
                    nameTextStyle: {
                        color: '#333',
                        fontSize: 12
                    },
                    show: false,
                    type: 'category' ,
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: '#333'
                        }
                    },
                    splitLine: {
                        show: false,
                    },
                    splitNumber: 5,
                    nameRotate: 0,
                    inverse: false
                },
                yAxis: {
                    name: '',
                    nameTextStyle: {
                        color: '#333',
                        fontSize: 12
                    },
                    show: false,
                    type: 'value' ,
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: '#333'
                        }
                    },
                    splitLine: {
                        show: false,
                    },
                    splitNumber: 5,
                    nameRotate: 0,
                    inverse: false,
                },
                tooltip: {
                    show: true,
                    showContent: true,
                    alwaysShowContent: false,
                    triggerOn: 'mousemove|click',
                    renderMode: 'html',
                    textStyle: {
                        color: '#fff',
                        fontSize: 13,
                        fontStyle: 'normal'
                    },
                    backgroundColor: 'rgba(50,50,50,0.7)'
                },
                dataset:{
                    source: [
                    ],
                },
                geo: {
                        map: '',
                        show: true,
                        roam: true,
                        // 地图中心经纬度
                        center: [116.397176, 39.917248],
                        zoom: 15,
                        layoutCenter: ['50%', '50%'],
                        layoutSize: '100%',
                        selectedMode: 'single'
                },
                series: [
                    {
                        type: 'scatter',
                        // 使用geo地图坐标系
                        coordinateSystem: 'geo',
                        symbolSize: function (val) {
                            return val[2] / 10;
                        },
                        // 编码数据项中第三个元素作为 value 维度
                        encode: {
                            // encode the third element of data item as the `value` dimension
                            value: 2,
                            lng: 0,
                            lat: 1
                        }
                    }
                ]
            }
        }, {
            name: "百度地图",
            icon: 'iconFamily icon-baidumap',
            img: require('@/assets/img/build/menu/map.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            stylesFormatter: "",
            data: {
                // 数据格式跟在 geo 坐标系上一样，每一项都是 [经度，纬度，数值大小，其它维度...]
                data:[
                    [116.397176, 39.917248, 18],
                    [116.397177, 39.937258, 20]
                ]
            },
            component: {
                name: "bMap",
                width: 600,
                height: 300,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n   console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                title:{
                    show: true,
                    text: '',
                    textStyle: {
                        color: '#333',
                        fontSize: 18,
                        fontWeight: 'normal'
                    },
                    textAlign: 'center',
                    subtext: '',
                    subtextStyle: {
                        color: '#333',
                        fontSize: 12,
                        fontWeight: 'normal',
                        align: 'center'
                    },
                },
                legned: {

                },
                grid: {
                    left: '10%' ,
                    top: 60 ,
                    right: '10%' ,
                    bottom: 60 ,
                    width: 'auto' ,
                    height: 'auto'
                },
                xAxis: {
                    name: '',
                    nameTextStyle: {
                        color: '#333',
                        fontSize: 12
                    },
                    show: false,
                    type: 'category' ,
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: '#333'
                        }
                    },
                    splitLine: {
                        show: false,
                    },
                    splitNumber: 5,
                    nameRotate: 0,
                    inverse: false
                },
                yAxis: {
                    name: '',
                    nameTextStyle: {
                        color: '#333',
                        fontSize: 12
                    },
                    show: false,
                    type: 'value' ,
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: '#333'
                        }
                    },
                    splitLine: {
                        show: false,
                    },
                    splitNumber: 5,
                    nameRotate: 0,
                    inverse: false,
                },
                tooltip: {
                    show: true,
                    showContent: true,
                    alwaysShowContent: false,
                    triggerOn: 'mousemove|click',
                    renderMode: 'html',
                    textStyle: {
                        color: '#fff',
                        fontSize: 13,
                        fontStyle: 'normal'
                    },
                    backgroundColor: 'rgba(50,50,50,0.7)'
                },
                backgroundColor: 'transparent',
                bmap: {
                    // 百度地图中心经纬度。默认为 [104.114129, 37.550339]。
                    center: [116.397176, 39.917248],
                    // 百度地图缩放级别。默认为 5。
                    zoom: 15,
                    // 是否开启拖拽缩放，可以只设置 'scale' 或者 'move'。默认关闭。
                    roam: true,
                    // 百度地图的旧版自定义样式，见 https://lbsyun.baidu.com/custom/index.htm
                    mapStyle: {},
                    // 百度地图 3.0 之后的新版自定义样式，见 https://lbsyun.baidu.com/index.php?title=open/custom
                    mapStyleV2: {},
                    // 百度地图的初始化配置，见 https://lbsyun.baidu.com/cms/jsapi/reference/jsapi_reference.html#a0b1
                    mapOptions: {
                        // 禁用百度地图自带的底图可点功能
                        enableMapClick: false
                    }
                },
                dataset:{
                    source: [
                    ],
                },
                series: [
                    {
                        type: 'scatter',
                        // 使用百度地图坐标系
                        coordinateSystem: 'bmap',
                        symbolSize: function (val) {
                            return val[2] / 10;
                        },
                        // 编码数据项中第三个元素作为 value 维度
                        encode: {
                            // encode the third element of data item as the `value` dimension
                            value: 2,
                            lng: 0,
                            lat: 1
                        }
                    }
                ]
            }
        }, {
            name: "高德地图",
            icon: 'iconFamily icon-gaodemap',
            img: require('@/assets/img/build/menu/map.png'),
            dataType: 0,
            httpUrl: "",
            sqlUrl:"/getsqldata",
            wsUrl: "",
            mqttUrl: "ws://broker.emqx.io:8083/mqtt",
            mqttConfig:{
                topic:'topic/mqttx',
                qos: 0,
                clean: true, // 保留会话
                connectTimeout: 4000, // 超时时间
                reconnectPeriod: 4000, // 重连时间间隔
                // 认证信息
                clientId: "emqx_vue_" + Math.random().toString(16).substring(2, 8),
                username:'',
                password:'',
            },
            dbName:"",
            dbInfo:{},
            sqlQuery: 'SELECT filename from bar LIMIT 1',
            requestMethod: 'get',
            requestHeader: {},
            requestParams: {},
            requestData: {},
            updateTime: 0,
            dataFilter: "(data)=>{\n  return data\n}",
            stylesFormatter: "",
            data: {
                // 数据格式跟在 geo 坐标系上一样，每一项都是 [经度，纬度，数值大小，其它维度...]
                data:[
                    [116.397176, 39.917248, 18],
                    [116.397177, 39.937258, 20]
                ]
            },
            component: {
                name: "aMap",
                width: 600,
                height: 300,
                scale: 1,
                Click:'(params)=>{\n   console.log(params);\n}',
                DblClick:'(params)=>{\n   console.log(params);\n}',
                MouseEnter:'(params)=>{\n   console.log(params);\n}',
                MouseLeave:'(params)=>{\n   console.log(params);\n}',
            },
            option: {
                title:{
                    show: true,
                    text: '',
                    textStyle: {
                        color: '#333',
                        fontSize: 18,
                        fontWeight: 'normal'
                    },
                    textAlign: 'center',
                    subtext: '',
                    subtextStyle: {
                        color: '#333',
                        fontSize: 12,
                        fontWeight: 'normal',
                        align: 'center'
                    },
                },
                legned: {

                },
                grid: {
                    left: '10%' ,
                    top: 60 ,
                    right: '10%' ,
                    bottom: 60 ,
                    width: 'auto' ,
                    height: 'auto'
                },
                xAxis: {
                    name: '',
                    nameTextStyle: {
                        color: '#333',
                        fontSize: 12
                    },
                    show: false,
                    type: 'category' ,
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: '#333'
                        }
                    },
                    splitLine: {
                        show: false,
                    },
                    splitNumber: 5,
                    nameRotate: 0,
                    inverse: false
                },
                yAxis: {
                    name: '',
                    nameTextStyle: {
                        color: '#333',
                        fontSize: 12
                    },
                    show: false,
                    type: 'value' ,
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: '#333'
                        }
                    },
                    splitLine: {
                        show: false,
                    },
                    splitNumber: 5,
                    nameRotate: 0,
                    inverse: false,
                },
                tooltip: {
                    show: true,
                    showContent: true,
                    alwaysShowContent: false,
                    triggerOn: 'mousemove|click',
                    renderMode: 'html',
                    textStyle: {
                        color: '#fff',
                        fontSize: 13,
                        fontStyle: 'normal'
                    },
                    backgroundColor: 'rgba(50,50,50,0.7)'
                },
                backgroundColor: 'transparent',
                // 加载 amap 组件
                amap: {
                    // 3D模式，无论你使用的是1.x版本还是2.x版本，都建议开启此项以获得更好的渲染体验
                    viewMode: '3D',
                    // 高德地图支持的初始化地图配置
                    // 高德地图初始中心经纬度
                    center: [116.397176, 39.917248],
                    // 高德地图初始缩放级别
                    zoom: 15,
                    // 是否开启resize
                    resizeEnable: true,
                    // 自定义地图样式主题
                    //mapStyle: 'amap://styles/dark',
                    // 移动过程中实时渲染 默认为true 如数据量较大 建议置为false
                    renderOnMoving: true,
                    // ECharts 图层的 zIndex 默认 2000
                    // 从 v1.9.0 起 此配置项已被弃用 请使用 `echartsLayerInteractive` 代替
                    // echartsLayerZIndex: 2019,
                    // 设置 ECharts 图层是否可交互 默认为 true
                    // 设置为 false 可实现高德地图自身图层交互
                    // 此配置项从 v1.9.0 起开始支持
                    echartsLayerInteractive: true,
                    // 是否启用大数据模式 默认为 false
                    // 此配置项从 v1.9.0 起开始支持
                    largeMode: false
                    // 说明：如果想要添加卫星、路网等图层
                    // 暂时先不要使用layers配置，因为存在Bug
                    // 建议使用amap.add的方式，使用方式参见最下方代码
                },
                dataset:{
                    source: [
                    ],
                },
                series: [
                    {
                        type: 'scatter',
                        // 使用高德地图坐标系
                        coordinateSystem: 'amap',
                        encode: {
                            // encode the third element of data item as the `value` dimension
                            value: 2,
                            lng: 0,
                            lat: 1
                        }
                    }
                ]
            }
        }]
    },
    {
        label: '其他组件',
        icon: 'iconFamily icon-components',
        children: [{
            name: "自定义组件",
            icon: 'iconFamily icon-comself',
            img: require('@/assets/img/build/menu/text4.png'),
            url: "/component/hello.vue",
            component: {
                name: "myComponent",
                width: 300,
                height: 200,
                scale: 1
            },
            option: {
                fontSize: 20,
            }
        }, {
            name: "按钮",
            icon: 'iconFamily icon-buttonself',
            img: require('@/assets/img/build/menu/text4.png'),
            component: {
                name: "dvButton",
                width: 160,
                height: 60,
                scale: 1
            },
            option: {
                content: '智慧城市',
                color: '#2058c7',
                fontColor: '#2058c7',
                fontSize: 15,
                bg: true,
                border: 'Border1'
            }
        }]
}];
