import { loadFont, uuid, addParam, funEval, getFunction,validatenull } from '@/assets/js/utils/utils';
import httpRequest from "@/assets/js/axios/axios";
import config from './config';
import mqtt from 'mqtt';
import { markRaw } from 'vue';
export default (() => {
    return {
        props: {
            dataFilter: {
                type: String,
                default: ''
            },
            fontFamily: {
                type: String,
                default: ''
            },
            width: {
                type: [Number, String],
                default: 600
            },
            height: {
                type: [Number, String],
                default: 300
            },
            theme: {
                type: String,
                default: null
            },
            dbName: {
                type: String
            },
            dbInfo: {
                type: Object,
                default: () => {
                    return {};
                }
            },
            sqlQuery: {
                type: String
            },
            updateTime: {
                type: Number,
                default: 0
            },
            httpUrl: {
                type: String
            },
            sqlUrl: {
                type: String
            },
            wsUrl: {
                type: String
            },
            mqttUrl: {
                type: String
            },
            mqttConfig: {
                type: Object,
                default: () => {
                    return {};
                }
            },
            dataType: {
                type: Number,
                default: 0
            },
            requestMethod: {
                type: String,
                default: 'get'
            },
            requestHeader: {
                type: Object,
                default: {}
            },
            requestParams: {
                type: Object,
                default: {}
            },
            requestData: {
                type: Object
            },
            id: {
                type: String,
                default: uuid()
            },
            data: {
                type: [Object, String, Array]
            },
            component: {
                type: Object,
                default: () => {
                    return {};
                }
            },
            option: {
                type: Object,
                default: () => {
                    return {};
                }
            }
        },
        data () {
            return {
                headerHeight: '',
                checkChart: '',
                myChart: {},
                dataOldChart: [],
                dataChart: [],
                wsClient: {},
                mqClient: {},
                refList: [],
                appendCheck: {},
                appendObj: {},
                appendList: []
            };
        },
        watch: {
            data () {
                this.updateChart();
            },
            dataType () {
                this.updateChart();
            },
            updateTime () {
                this.updateChart();
            },
            dataAppend (val) {
                this.appendObj = {};
                this.appendList = [];
                if (!val) {
                    this.appendCheck = clearInterval(this.appendCheck);
                } else {
                    this.dataChart = [];
                }
                this.updateChart();
            },
            width () {
                this.$nextTick(() => {
                    this.updateSize();
                })
            },
            height () {
                this.$nextTick(() => {
                    this.updateSize();
                })
            },
            theme () {
                this.myChart.dispose();
                this.init();
            },
            option: {
                handler () {
                    this.$nextTick(() => {
                        this.updateOption();
                    })
                },
                deep: true
            }
        },
        computed: {
            count () {
                return this.option.count;
            },
            dataAppend () {
                return this.option.dataAppend;
            },
            dataChartLen () {
                return (this.dataChart || []).length;
            },
            name () {
                const { name } = this.$options;
                const result = name;
                return result;
            },
            minWidth () {
                const val = this.option.minWidth;
                if (val > this.width) return val;

            },
            animateStyle () {
                return `animate__animated animate__${this.component.animated || ''}`;
            },
            chartStyle () {
                const obj = {
                    width: (this.minWidth || this.width) + 'px',
                    height: this.height + 'px',
                    fontFamily: loadFont(this.component.fontFamily),
                    opacity: this.component.opacity || 1,
                    transform: `scale(${this.component.scale || 1}) perspective(${this.component.perspective || 500}px) rotateX(${this.component.rotateX || 0}deg) rotateY(${this.component.rotateY || 0}deg) rotateZ(${this.component.rotateZ || 0}deg)`
                };
                return obj;
            },
            sizeStyle () {
                return Object.assign({
                    width: this.width + 'px',
                    height: this.height + 'px',
                }, (() => {
                    if (this.minWidth) {
                        return {
                            overflowX: 'auto',
                            overflowY: 'hidden'
                        };
                    }
                    return {};
                })());
            },
        },
        mounted () {
            this.init();
        },
        methods: {
            init () {
                //this.animateStyle = `animated ${this.component.animated || ''}`
                const main = this.$refs[this.id];
                if (main) {
                    // 判断是否图表去初始化
                    const isChart = config.echart.includes(this.name);
                    if( isChart ) {
                        this.myChart =markRaw(this.$echarts.init(main, this.theme));//toRaw：
                    }
                }                                                               //作用：将一个由reactive生成的响应式对象转为普通对象。
                this.updateChart();                                             //使用场景：
            },                                                                  //用于读取响应式对象对应的普通对象，对这个普通对象的所有操作，不会引起页面更新。
            // 更新eCharts核心方法
            updateChart () {
                let key = false;
                // eslint-disable-next-line
                return new Promise((resolve, reject) => {
                    if (key) return;
                    key = true;
                    let safe = this;
                    let curwsUrl = "";
                    let wsCount = 0;
                    let curmqttUrl = '';
                    let isConnected = false;
                    const formatter = (data) => {
                        this.dataOldChart = data;
                        const dataFilter = getFunction(safe.dataFilter);
                        if (typeof dataFilter === 'function') {
                            try {
                                data = dataFilter(data);
                            } catch (err) {
                                console.log(new Error(err))
                                data = err + ''
                            }
                        }
                        return data
                    }
                    const getData = () => {
                        key = false;
                        let isApi = safe.dataType === 1;
                        let isSql = safe.dataType === 2;
                        let isWs = safe.dataType === 3;
                        let isMqtt = safe.dataType === 4;
                        const bindEvent = () => {
                            this.updateOption();
                            if (this.myChart) {
                                [{
                                    name: 'click',
                                    event: 'handleClick'
                                }, {
                                    name: 'dblclick',
                                    event: 'handleDblClick'
                                }, {
                                    name: 'mouseover',
                                    event: 'handleMouseEnter'
                                }, {
                                    name: 'mouseout',
                                    event: 'handleMouseLeave'
                                }].forEach(ele => {
                                    this.myChart.off(ele.name);
                                    this.myChart.on(ele.name, params => this[ele.event](params));
                                })
                            }
                            resolve({
                                news: this.dataChart,
                                old: this.dataOldChart
                            });
                        }
                        if (isApi) {
                            let url = safe.httpUrl;
                            if (validatenull(url)) return;
                            let axiosParams = {};
                            if (['post', 'put'].includes(safe.requestMethod)) {
                                axiosParams.data = safe.requestData;
                            } else if (['get', 'delete'].includes(safe.requestMethod)) {
                                axiosParams.params = safe.requestParams;
                            }
                            httpRequest({
                                ...{
                                    method: safe.requestMethod,
                                    url: url,
                                    headers: safe.requestHeader,
                                },
                                ...axiosParams
                            }).then(res => {
                                let result = res.data;
                                result = formatter(result);
                                safe.dataChart = result;
                                bindEvent();
                            }).catch(error => {
                                console.log(error);
                                this.$message.error(error.message);
                            });
                        } else if (isSql) {
                            let url = safe.sqlUrl;
                            let axiosParams = {};
                            axiosParams.data = safe.dbInfo;
                            axiosParams.params = {
                                sqlQuery: safe.sqlQuery
                            };
                            httpRequest({
                                ...{
                                    url: url,
                                    method: 'post',
                                    headers: { "Content-Type":"application/json" }
                                },
                                ...axiosParams
                            }).then(res => {
                                let result = res.data;
                                safe.dataChart = formatter(result);
                                bindEvent();
                            }).catch(error => {
                                console.log(error);
                                this.$message.error(error.message);
                            });
                        } else if (isWs) {
                            let url = safe.wsUrl;
                            if (validatenull(url)) return;
                            if (url !== curwsUrl) {
                                curwsUrl = url;
                                if (this.wsClient.readyState == 1) {
                                    this.wsClient.close && this.wsClient.close();
                                }
                                let params = safe.requestParams;
                                url = url + addParam(params);
                                this.wsClient = new WebSocket(url);
                                this.wsClient.onmessage = (msgEvent = {}) => {
                                    let result = funEval(msgEvent.data);
                                    safe.dataChart = formatter(result);
                                    bindEvent();
                                }
                                this.wsClient.onopen = () => {
                                    console.log("WebSocket通信建立连接！")
                                }
                                this.wsClient.onerror = () => {
                                    console.log("WebSocket通信发生错误！")
                                }
                            } else {
                                if (this.wsClient.readyState == 1) {
                                    this.wsClient.send("请发送数据！")
                                } else {
                                    wsCount++;
                                    if (wsCount >= 100) {//一定时间之后重新建立连接
                                        wsCount = 0;
                                        curwsUrl = '';//清空，在下一个周期重新建立连接
                                    }
                                }
                            }
                        } else if (isMqtt) {
                            let url = safe.mqttUrl;
                            if (validatenull(url)) return;
                            if (url !== curmqttUrl) {
                                curmqttUrl = url;
                                const { topic, qos,...options } = safe.mqttConfig;
                                if (isConnected == true) {
                                    this.mqClient.end && this.mqClient.end();
                                    this.mqClient.close && this.mqClient.close();
                                }
                                this.mqClient = mqtt.connect(url, options);
                                this.mqClient.on('connect',() => {
                                    isConnected = true;
                                    console.log("Connection succeeded!");
                                    this.mqClient.subscribe(topic, { qos }, (error, granted) => {
                                        if (error) {
                                            console.log(`Subscribe to topics ${error}!`)
                                            return
                                        }
                                        console.log(`${granted[0].topic} was subscribed!`);
                                    });
                                });
                                this.mqClient.on("reconnect", () => {
                                    console.log("Reconnecting...!");
                                });
                                this.mqClient.on("error", (error) => {
                                    console.log(`Connection failed ${error}!`);
                                });
                                this.mqClient.on('message', (topic, message) => {
                                    let result = JSON.parse(message);
                                    safe.dataChart = formatter(result);
                                    console.log(`Received ${message} from ${topic}`);
                                    bindEvent();
                                });
                            }
                        } else {
                            let result = safe.data;
                            safe.dataChart = formatter(result);
                            bindEvent();
                        }
                    };
                    const StartGetData = () => {
                        this.$nextTick(() => {
                            getData();
                            clearInterval(safe.checkChart);
                            if (safe.updateTime !== 0 && safe.dataType !== 0 && safe.dataType !== 4) {
                                safe.checkChart = setInterval(() => {
                                    getData();
                                }, safe.updateTime);
                            }
                        });
                    };

                    StartGetData();
                })
            },
            handleClick(params) {
                const Click = getFunction(this.component.Click);
                if (typeof Click === 'function') {
                    try {
                        Click(params);
                    } catch (err) {
                        console.log(new Error(err))
                    }
                }
            },
            handleDblClick(params) {
                const DblClick = getFunction(this.component.DblClick);
                if (typeof DblClick === 'function') {
                    try {
                        DblClick(params);
                    } catch (err) {
                        console.log(new Error(err))
                    }
                }
            },
            handleMouseEnter(params) {
                const MouseEnter = getFunction(this.component.MouseEnter);
                if (typeof MouseEnter === 'function') {
                    try {
                        MouseEnter(params);
                    } catch (err) {
                        console.log(new Error(err))
                    }
                }
            },
            handleMouseLeave(params) {
                const MouseLeave = getFunction(this.component.MouseLeave);
                if (typeof MouseLeave === 'function') {
                    try {
                        MouseLeave(params);
                    } catch (err) {
                        console.log(new Error(err))
                    }
                }
            },
            closeClient () {
                this.wsClient.close && this.wsClient.close();
                this.mqClient.end && this.mqClient.end();
                this.mqClient.close && this.mqClient.close();
            },

        },
        beforeUnmount () {
            clearInterval(this.checkChart);
            this.myChart && this.myChart.dispose();
            this.closeClient()
        }
    };
})();
