import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Layout, ThemeTemplateDef } from '@docgeni/template';

interface QuickLink {
    index: string;
    title: string;
    description: string;
    link: string;
}

/**
 * NG-NICE 站点布局：继承 Angular 主题的 <dg-layout>，并通过模板插槽为首页追加设计元素。
 * 插槽内容只在首页渲染，不影响文档页。
 */
@Component({
    selector: 'ngnice-layout',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterLink, Layout, ThemeTemplateDef],
    template: `
        <dg-layout>
            <ng-template dgName="home-hero-actions-after">
                <a
                    class="dg-launch-action dg-btn dg-btn-outline-primary-light dg-btn-xlg dg-btn-round"
                    href="https://github.com/ngnice/ngnice.com"
                    target="_blank"
                    rel="noopener"
                >
                    GitHub 源码
                </a>
            </ng-template>

            <ng-template dgName="home-hero-after">
                <section class="ngnice-quick-links" aria-label="快捷入口">
                    <h2 class="ngnice-section-title">从这里开始</h2>
                    <div class="ngnice-quick-links-grid">
                        @for (item of quickLinks; track item.link) {
                            <a class="ngnice-quick-link" [routerLink]="item.link">
                                <span class="ngnice-quick-link-index">{{ item.index }}</span>
                                <span class="ngnice-quick-link-title">{{ item.title }}</span>
                                <span class="ngnice-quick-link-desc">{{ item.description }}</span>
                                <span class="ngnice-quick-link-arrow" aria-hidden="true">→</span>
                            </a>
                        }
                    </div>
                </section>
            </ng-template>

            <ng-template dgName="home-features-before">
                <h2 class="ngnice-section-title ngnice-section-title--center">为什么选择 NG-NICE</h2>
            </ng-template>

            <ng-template dgName="home-features-after">
                <section class="ngnice-community" aria-label="参与社区">
                    <div class="ngnice-community-inner">
                        <h2>一起为 Angular 社区做点贡献</h2>
                        <p>
                            加微信 <code>why520crazy</code> 备注 Angular 即可入群，也欢迎到 GitHub 提 Issue、贡献文档与示例。
                        </p>
                        <div class="ngnice-community-actions">
                            <a class="ngnice-btn ngnice-btn-primary" routerLink="/docs/more/about">关于 NG-NICE</a>
                            <a class="ngnice-btn" href="https://github.com/ngnice/ngnice.com" target="_blank" rel="noopener">
                                GitHub 仓库
                            </a>
                        </div>
                    </div>
                </section>
            </ng-template>
        </dg-layout>
    `,
})
export class NgniceLayout {
    readonly quickLinks: QuickLink[] = [
        {
            index: '01',
            title: '认识 Angular',
            description: '从框架理念到模板语法，快速建立 Angular 心智模型',
            link: '/docs/intro',
        },
        {
            index: '02',
            title: '快速上手',
            description: '跟着步骤创建并运行第一个 Angular 应用',
            link: '/docs/getting-started',
        },
        {
            index: '03',
            title: '依赖注入',
            description: '组件解耦与可测试性的基石',
            link: '/docs/di/concept',
        },
        {
            index: '04',
            title: 'RxJS 指南',
            description: '用操作符组合响应式数据流',
            link: '/rxjs/operators',
        },
    ];
}
