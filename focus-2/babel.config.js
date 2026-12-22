module.exports = {
  compact: false,//解决babel处理文件的大小被限制在500K以内，否则报错
  plugins: ["@babel/plugin-transform-class-static-block"],
  presets: [
    '@vue/cli-plugin-babel/preset'
  ]
}
