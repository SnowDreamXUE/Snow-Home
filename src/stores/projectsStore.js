import { defineStore } from 'pinia'

export const useProjectsStore = defineStore('projects', {
    state: () => ({
        projects: [
            {
                id: 1,
                title: 'Authority-System-vue',
                description: '基于vue-admin-element二次开发的后台权限管理系统前端部分',
                technologies: ['Vue.js', 'Element-UI', 'Vuex', 'Vue-router'],
                category: ['前端'],
                demoUrl: null,
                codeUrl: 'https://gitee.com/SnowDreamXUE/authority-system-vue',
                featured: false
            },
            {
                id: 2,
                title: 'Authority-System',
                description: '前后端分离的权限管理系统，包含⽤⼾管理、菜单管理、部⻔管理和⻆⾊管理功能。采⽤ SpringBoot 和 SpringSecurity 实现认证授权',
                technologies: ['Java', 'SpringBoot', 'SpringSecurity', 'MybatisPlus', 'Redis'],
                category: ['后端'],
                demoUrl: null,
                codeUrl: 'https://gitee.com/SnowDreamXUE/authority-system',
                featured: false
            },
            {
                id: 3,
                title: 'BiliBiliDownloader',
                description: 'BiliBiliDownloader 是⼀款专注于哔哩哔哩（B站）视频下载的⼯具，⽀持扫码登录、视频链接解析以及视频⾳频分离下载',
                technologies: ['Vue.js', 'SpringBoot', 'ffmpeg'],
                category: ['前端', '后端'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/BiliBliliDownloader',
                featured: false
            },
            {
                id: 4,
                title: 'Vue-Study-Demo',
                description: '在学习Vue过程中，制作的一些小项目',
                technologies: ['Vue.js', 'Element-UI'],
                category: ['前端'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/vue-study-demo',
                featured: false
            },
            {
                id: 5,
                title: 'Hexo博客',
                description: '使用Hexo搭建的博客，加入了Github-Action完成自动部署',
                technologies: ['Hexo', 'Github-Action'],
                category: ['Hexo'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/SnowDreamXUE.github.io',
                featured: false
            },
            {
                id: 6,
                title: 'BiliBiliDownloader-electron',
                description: 'BiliBiliDownloader-electron使用electron重新构建BiliBiliDownloader，加入aria2c下载工具，支持扫码登录，视频解析下载',
                technologies: ['Vue.js', 'electron', 'ffmpeg', 'aria2c'],
                category: ['前端', 'Electron'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/BiliBiliDownloader-electron',
                featured: true
            },
            {
                id: 7,
                title: 'SnowBlog-vue',
                description: 'SnowBlog Vue 是一个功能完整的个人博客前端应用，采用现代化的技术栈构建，提供了优雅的用户界面和流畅的用户体验。本项目是 SnowBlog 博客系统的前台展示部分。',
                technologies: ['Vue.js', 'Element-UI', 'Vuex', 'Vue-router'],
                category: ['前端'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/SnowBlog-vue',
                featured: false
            },
            {
                id: 8,
                title: 'SnowBlog-back',
                description: 'SnowBlog 后台管理系统是一个功能完整的博客内容管理平台，采用现代化的技术栈构建，为博客管理员提供直观易用的管理界面。本项目是 SnowBlog 博客系统的后台管理部分。',
                technologies:  ['Vue.js', 'Element-UI', 'Vuex', 'Vue-router'],
                category: ['前端'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/SnowBlog-back',
                featured: false
            },
            {
                id: 9,
                title: 'SnowBlog-java',
                description: 'SnowBlog Java 是一个功能完整的个人博客后端服务，采用 Spring Boot + MyBatis Plus 技术栈构建，提供了完整的 RESTful API 接口。本项目是 SnowBlog 博客系统的核心后端服务。',
                technologies: ['Java', 'Spring Boot', 'MyBatis Plus', 'Jwt'],
                category: ['后端'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/SnowBlog-java',
                featured: false
            },
            {
                id: 10,
                title: 'EasyChat-vue',
                description: '一款基于 Electron + Vue 3 开发的即时通讯桌面应用，模仿微信的交互设计和功能体验',
                technologies: ['Vue3', 'Electron', 'Element-Plus', 'Pinia', 'WebSocket', 'ffmpeg'],
                category: ['前端', 'Electron'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/chat-vue',
                featured: true
            },
            {
                id: 11,
                title: 'EasyChat-java',
                description: '一个基于 Spring Boot 和 Netty 构建的功能完整的即时通讯系统，提供实时消息传输、文件分享、群组聊天等核心功能。',
                technologies: ['Java', 'Spring Boot', 'Netty', 'Redis', 'MySQL'],
                category: ['后端'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/chat-vue',
                featured: true
            },
            {
                id: 12,
                title: 'Bili-skin',
                description: '一个用于搜索并下载 Bilibili 装扮或收藏集素材的工具，支持 CLI 命令行版本和 GUI 图形界面版本，提供搜索、下载管理、暂停继续、失败重试等功能',
                technologies: ['Python', 'PySide6', 'requests', 'PyInstaller'],
                category: ['Python'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/Bili-skin',
                featured: false
            },
            {
                id: 13,
                title: 'Snow-Tab',
                description: '一个使用 Vue 3 + Vite 构建的谷歌浏览器新标签页扩展，支持自定义背景图片、搜索栏透明度设置，提供简洁优雅的界面设计，设置自动保存到本地存储',
                technologies: ['Vue 3', 'Vite', 'TypeScript', 'CSS3'],
                category: ['前端', 'Chrome扩展'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/Snow-Tab',
                featured: false
            },
            {
                id: 14,
                title: '小小修仙挂机机器人',
                description: 'QQ 群聊游戏「小小修仙」的自动挂机机器人，纯规则驱动不依赖 LLM。支持状态驱动的每日流程、长任务重启恢复、验证码转人工、坊市巡查与药材自动上架，WebSocket 断线自动重连，现由 SnowLuma 版独立维护',
                technologies: ['Python', 'WebSocket', 'OneBot v11'],
                category: ['Python'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/xiaoxiaoxiuxian_guaji',
                featured: false
            },
            {
                id: 15,
                title: 'NPS.AudioVisualizer',
                description: 'NotchPeninsula 灵动岛音频频谱插件，5 段频谱带峰值保持效果，支持柱形/双声道两种样式、三档柱宽、多种配色与灵敏度，基于 WASAPI Loopback 实时分析，静音可自动隐藏',
                technologies: ['C#', '.NET 10', 'WASAPI', 'SkiaSharp'],
                category: ['C#', 'NPS插件'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/NPS.AudioVisualizer',
                featured: false
            },
            {
                id: 16,
                title: 'NPS.HecateBattery',
                description: 'NotchPeninsula 灵动岛 HECATE G3 MAX 耳机电量插件，直连 2.4G 接收器的 HID 厂商集合读取电量，按链路标志判定在线状态并自动隐藏，支持三种组件样式与低电量提醒',
                technologies: ['C#', '.NET 10', 'HID', 'Win32'],
                category: ['C#', 'NPS插件'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/NPS.HecateBattery',
                featured: false
            },
            {
                id: 17,
                title: 'NPS.NetSpeed',
                description: 'NotchPeninsula 灵动岛实时网速插件，显示上下行速度，支持五档采样间隔、单网卡统计选择、单位自适应与指数平滑，详情页内置最近 60 个样本折线图',
                technologies: ['C#', '.NET 10', 'WidgetKit', 'NetworkInterface'],
                category: ['C#', 'NPS插件'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/NPS.NetSpeed',
                featured: false
            },
            {
                id: 18,
                title: '小小修仙挂机机器人（LLBot 版）',
                description: '由 SnowLuma 版迁移到 LLBot 平台的修仙挂机机器人，带账号登录的网页控制台与 MySQL 配置管理。支持状态驱动每日流程、长任务恢复、AI 多 provider 验证码识别、坊市巡查与药材上架，配置版本化保存、敏感信息加密存储',
                technologies: ['Python', 'FastAPI', 'MySQL', 'OneBot v11', 'SQLAlchemy'],
                category: ['Python'],
                demoUrl: null,
                codeUrl: 'https://github.com/SnowDreamXUE/xiuxian-llbot',
                featured: false
            }
        ],
        categories: ['全部', '前端', '后端', 'Hexo', 'Electron', 'Python', 'Chrome扩展', 'C#', 'NPS插件'],
    }),

    getters: {
        // 获取精选项目
        featuredProjects: (state) => {
            return state.projects.filter(project => project.featured)
        },

        // 按类别筛选项目
        getProjectsByCategory: (state) => {
            return (category) => {
                let filteredProjects;
                if (category === '全部') {
                    filteredProjects = state.projects;
                } else {
                    // 修改这里，使用Array.prototype.some()方法来判断项目是否属于指定的类别
                    filteredProjects = state.projects.filter(project =>
                        Array.isArray(project.category) && project.category.includes(category)
                    );
                }
                // 精选项目排序在前
                return filteredProjects.sort((a, b) => {
                    if (a.featured && !b.featured) return -1;
                    if (!a.featured && b.featured) return 1;
                    return 0;
                });
            }
        },

        // 获取随机三个项目
        randomProjects: (state) => {
            // 创建项目数组的副本
            const projectsCopy = [...state.projects];
            const randomProjects = [];
            const numToSelect = Math.min(3, projectsCopy.length);

            // 随机选择三个项目
            for (let i = 0; i < numToSelect; i++) {
                const randomIndex = Math.floor(Math.random() * projectsCopy.length);
                randomProjects.push(projectsCopy[randomIndex]);
                projectsCopy.splice(randomIndex, 1); // 移除已选项目，避免重复选择
            }

            return randomProjects;
        },

        // 根据 ID 获取单个项目
        getProjectById: (state) => {
            return (id) => {
                return state.projects.find(project => project.id === id);
            }
        }
    },

    actions: {
        // 添加新项目
        addProject(project) {
            // 生成新的 ID
            const newId = Math.max(0, ...this.projects.map(p => p.id)) + 1;
            this.projects.push({ ...project, id: newId });
        },

        // 更新项目
        updateProject(updatedProject) {
            const index = this.projects.findIndex(p => p.id === updatedProject.id);
            if (index !== -1) {
                this.projects[index] = { ...updatedProject };
            }
        },

        // 删除项目
        deleteProject(id) {
            this.projects = this.projects.filter(p => p.id !== id);
        },

        // 切换项目的精选状态
        toggleFeatured(id) {
            const project = this.projects.find(p => p.id === id);
            if (project) {
                project.featured = !project.featured;
            }
        }
    }
})
