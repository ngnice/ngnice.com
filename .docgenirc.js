module.exports = {
    title: 'ngnice',
    description: 'NG-NICE 是个为 Angular 开发者提供优质的内容（包括学习资料，类库推荐）的平台',
    logoUrl: 'assets/images/new-logo.png',
    repoUrl: 'https://github.com/ngnice/ngnice.com',
    outputDir: 'dist/site',
    // 使用 Angular 官网风格主题，并在 .docgeni/theme 中继承扩展首页与品牌样式
    theme: './.docgeni/theme',
    // 开启浅色 / 深色 / 跟随系统的外观切换
    appearance: true,
    themeConfig: {
        layout: 'site',
        navbar: {
            nav: true,
            actions: true
        },
        toc: 'content',
        footer: 'Open-source MIT Licensed | Copyright © 2020-present Powered by ngnice'
    },
    navs: [
        null,
        {
            title: '相关生态',
            path: '',
            items: [
                {
                    title: '微前端',
                    path: 'https://github.com/worktile/ngx-planet',
                    isExternal: true
                },
                {
                    title: 'Angular 官网',
                    path: 'https://angular.io',
                    isExternal: true
                },
                {
                    title: 'Angular 中文版',
                    path: 'https://angular.cn',
                    isExternal: true
                }
            ]
        }
    ],
    locales: [
        {
            key: 'zh-cn',
            name: '中文'
        }
    ],
    defaultLocale: 'zh-cn'
};
