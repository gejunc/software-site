/* 站点数据：加新软件就在这里加一条，页面会自动渲染 */
window.SITE_DATA = {
  "site": {
    "name": "DSH 软件工坊",
    "tagline": "自己写的工具，自己天天用",
    "intro": "这里收录我独立完成并持续维护的软件。每一个都是从一个具体的小麻烦开始的：先解决自己的问题，再打磨到别人也能用。全部离线可用，不联网、不收集数据。",
    "author": "DSH",
    "since": "2024",
    "contact": {
      "email": "",
      "github": "",
      "note": "联系方式填在 assets/data/softwares.json 里"
    }
  },
  "softwares": [
    {
      "id": "cpp-video-learner",
      "name": "C++ 视频学习",
      "englishName": "CppVideoLearner",
      "subtitle": "50 节代码生成的视频课 · 100 道练习题 · 内置代码台",
      "version": "2.0.0",
      "updated": "2026-11-08",
      "status": "released",
      "statusText": "已发布",
      "platforms": [
        "Windows",
        "macOS"
      ],
      "platformNote": "Windows 版为安装包；macOS 版由 GitHub Actions 自动构建，按你的 Mac 芯片选 arm64 或 x64。",
      "tags": [
        "C++",
        "编程教学",
        "离线可用"
      ],
      "icon": "assets/img/cpp-video-learner/icon.png",
      "intro": "一个把「看视频 + 读代码 + 做练习 + 动手跑 + 记笔记 + 跟进度」放在一起的 C++ 学习软件。视频不是录屏，而是用代码逐帧画出来的动画课，带中文旁白和字幕。",
      "highlights": [
        {
          "value": "50",
          "label": "节视频课"
        },
        {
          "value": "14",
          "label": "个章节"
        },
        {
          "value": "106",
          "label": "分钟视频"
        },
        {
          "value": "100",
          "label": "道练习题"
        }
      ],
      "screenshots": [
        {
          "src": "assets/img/cpp-video-learner/shot-main.png",
          "caption": "主界面：左侧课程目录，中间播放器，下方代码示例与笔记"
        },
        {
          "src": "assets/img/cpp-video-learner/shot-playground.png",
          "caption": "代码台：写 C++ 直接调用本地 g++ 编译运行，报错原样展示"
        },
        {
          "src": "assets/img/cpp-video-learner/shot-exercise.png",
          "caption": "练习题：每课 2 道，答案可折叠，能一键丢进代码台"
        },
        {
          "src": "assets/img/cpp-video-learner/shot-course.png",
          "caption": "课程视频本身也是代码生成的：封面、要点、代码、终端四种版式"
        }
      ],
      "features": [
        {
          "title": "视频真的是代码画出来的",
          "desc": "Pillow 逐帧渲染 1920×1080 画面，自写 C++ 词法高亮，Windows TTS 合成中文旁白，ffmpeg 直接编码。没有一场录屏，改一个字的稿子就能重出一版视频。"
        },
        {
          "title": "代码台能真的编译运行",
          "desc": "内置编辑器（语法高亮 + 行号），Ctrl+Enter 调用本机 g++ 编译执行，编译错误原样展示文件名和行号，支持标准输入，死循环 6 秒自动杀进程。"
        },
        {
          "title": "100 道练习题都带可运行的答案",
          "desc": "每课 2 道，含提示、参考答案、讲解。答案代码可以直接丢进代码台跑，不是伪代码。"
        },
        {
          "title": "完全不联网",
          "desc": "所有视频、数据、练习都在本地。断网也能学，不收集任何数据。进度和笔记存在本地 JSON 里，拷贝文件夹就能带走。"
        },
        {
          "title": "课程覆盖到现代 C++",
          "desc": "从 hello world 一路到并发（thread/mutex/atomic）、CMake、gdb/sanitizer、模板、C++20 的 concepts 与 ranges。"
        },
        {
          "title": "结尾是一个能跑的项目",
          "desc": "第 14 章用 270 行的命令行记账本串起全部知识，源码随软件附带，已实际编译运行验证。"
        }
      ],
      "requirements": [
        {
          "label": "操作系统",
          "value": "Windows 10 / 11（64 位）"
        },
        {
          "label": "磁盘空间",
          "value": "约 500 MB"
        },
        {
          "label": "内存",
          "value": "2 GB 以上"
        },
        {
          "label": "代码台额外依赖",
          "value": "本机需装有 g++（MinGW-w64）；没装也能看视频做题，只是不能编译"
        }
      ],
      "downloads": [
        {
          "label": "Windows 安装包",
          "url": "https://github.com/gejunc/CppVideoLearner/releases/download/v2.0.0/CppVideoLearner-Setup-2.0.0.exe",
          "size": "266 MB",
          "note": "推荐。向导式安装，自动创建快捷方式，带卸载程序，卸载保留学习数据"
        },
        {
          "label": "Windows 便携版",
          "url": "https://github.com/gejunc/CppVideoLearner/releases/download/v2.0.0/CppVideoLearner-Portable-2.0.0.exe",
          "size": "230 MB",
          "note": "免安装单文件，解压即用。适合放 U 盘带走"
        },
        {
          "label": "macOS (Apple Silicon)",
          "url": "https://github.com/gejunc/CppVideoLearner/releases/download/mac-latest/CppVideoLearner-arm64.zip",
          "size": "约 226 MB",
          "note": "M1 / M2 / M3 / M4 芯片。下载后解压，把 App 拖进「应用程序」"
        },
        {
          "label": "macOS (Intel)",
          "url": "https://github.com/gejunc/CppVideoLearner/releases/download/mac-latest/CppVideoLearner-x64.zip",
          "size": "约 226 MB",
          "note": "2020 年及更早的 Intel Mac。首次打开若被拦截：右键 App → 打开"
        }
      ],
      "downloadNote": "全部下载走 GitHub Releases，网站本身不托管安装包，因此可以部署在任何静态托管上。",
      "changelog": [
        {
          "version": "2.0.0",
          "date": "2026-11-08",
          "items": [
            "课程从 26 节扩到 50 节，新增并发、工具链与调试、模板、C++20、工程实践五章",
            "新增每课 2 道练习题，共 100 道，答案可直接运行",
            "新增代码台：内置编辑器 + 调用本地 g++ 编译运行",
            "新增第 14 章项目实战：270 行命令行记账本",
            "修复打字动画越打越慢的问题（缓出曲线改为匀速，速度收窄到 14–45 字/秒）",
            "修复部分 Intel 核显 H.264 硬解花屏（改用 CPU 软解）",
            "新增 macOS 跨平台适配与构建配置"
          ]
        },
        {
          "version": "1.0.0",
          "date": "2026-11-06",
          "items": [
            "首个版本：26 节课，8 章，56 分钟视频",
            "课程目录、播放器、字幕、进度记忆、笔记、代码示例"
          ]
        }
      ],
      "known": [
        "代码台依赖本机 g++：Windows 上可用 winget install BrechtSanders.WinLibs.POSIX.UCRT 安装",
        "安装包与主程序未做数字签名，首次运行可能被 SmartScreen 提示，点「更多信息 → 仍要运行」即可",
        "macOS 版暂无现成安装包，需要 macOS 环境构建"
      ]
    }
  ]
};
