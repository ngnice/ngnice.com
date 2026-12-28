module.exports = {
    title: 'ngnice',
    description: 'NG-NICE 是个为 Angular 开发者提供优质的内容（包括学习资料，类库推荐）的平台',
    logoUrl: 'assets/images/new-logo.png',
    repoUrl: 'https://github.com/ngnice/ngnice.com',
    outputDir: 'dist/site',
    themeConfig: {
        layout: 'site',
        navbar: true,
        footer: 'Open-source MIT Licensed | Copyright © 2020-present Powered by ngnice'
    },
    navs: [
        null,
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
    ],
    locales: [
        {
            key: 'zh-cn',
            name: '中文'
        }
    ],
    defaultLocale: 'zh-cn'
};
