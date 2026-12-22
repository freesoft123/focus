const { defineConfig } = require('@vue/cli-service')
const webpack = require('webpack')
const MonacoWebpackPlugin = require('monaco-editor-webpack-plugin');
module.exports = defineConfig({//解决mqtt报错
  transpileDependencies: true,
  configureWebpack: {
    plugins: [
      new webpack.ProvidePlugin({
          process: "process/browser",
          Buffer: ["buffer","Buffer"]
        }),
      new MonacoWebpackPlugin()
    ]
  },
  devServer: {
    port: 8081,
    proxy: {
      "/getdata": {
        target: "http://localhost:8090",
        changeOrigin: true,
        ws: true
      },
      "/": {
        target: "http://localhost:8080",
        changeOrigin: true,
        ws: false,
        bypass:(req, res, proxyOptions)=>{//解决刷新后路由问题
          if (req.headers.accept.indexOf('html') !== -1) {
            console.log('Skipping proxy for browser request.');
            return '/index.html';
          }
        }
      }
    }
  }
})
