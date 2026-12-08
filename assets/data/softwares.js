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
    },
    {
      "id": "java-video-learner",
      "name": "Java 视频学习",
      "englishName": "JavaVideoLearner",
      "subtitle": "46 节代码生成的视频课 · 92 道练习题 · 内置代码台",
      "version": "2.0.0",
      "updated": "2026-11-12",
      "status": "released",
      "statusText": "已发布",
      "platforms": [
        "Windows"
      ],
      "tags": [
        "Java",
        "编程教学",
        "离线可用"
      ],
      "icon": "assets/img/java-video-learner/icon.png",
      "intro": "把「看视频 + 读代码 + 做练习 + 动手跑 + 记笔记 + 跟进度」放在一起的 Java 学习软件。视频不是录屏，而是用代码逐帧画出来的动画课，带中文旁白和字幕；代码台直接调用本机 JDK，写错立刻看到 javac 的原始报错。",
      "highlights": [
        {
          "value": "46",
          "label": "节视频课"
        },
        {
          "value": "14",
          "label": "个章节"
        },
        {
          "value": "88",
          "label": "分钟视频"
        },
        {
          "value": "92",
          "label": "道练习题"
        }
      ],
      "screenshots": [
        {
          "src": "assets/img/java-video-learner/shot1.png",
          "caption": "主界面：左侧课程目录，中间播放器，下方代码示例与笔记"
        }
      ],
      "features": [
        {
          "title": "视频是代码画出来的",
          "desc": "Pillow 逐帧渲染 1920×1080 画面，自写 Java 语法高亮，系统 TTS 合成中文旁白，ffmpeg 直接编码。没有录屏，改一个字重出一版。"
        },
        {
          "title": "代码台真的编译运行",
          "desc": "内置编辑器，Ctrl+Enter 调用本机 javac 编译、java 执行。编译错误原样展示文件名和行号，支持标准输入，死循环自动杀进程。"
        },
        {
          "title": "92 道练习题都带可运行答案",
          "desc": "每课 2 道，含提示、参考答案、讲解。答案能直接一键丢进代码台跑，不是伪代码。"
        },
        {
          "title": "覆盖到并发实战",
          "desc": "从 hello world 到泛型、Stream、线程池、CompletableFuture，最后用一个命令行记账本把全部知识串起来。"
        },
        {
          "title": "完全离线",
          "desc": "视频、练习、数据都在本地。断网能学，不收集任何数据。进度和笔记存本地，拷走文件夹就能带走。"
        }
      ],
      "requirements": [
        {
          "label": "操作系统",
          "value": "Windows 10 / 11（64 位）"
        },
        {
          "label": "磁盘空间",
          "value": "约 400 MB"
        },
        {
          "label": "内存",
          "value": "2 GB 以上"
        },
        {
          "label": "代码台额外依赖",
          "value": "本机需装有 JDK 17 或更高；没装也能看视频做题，只是不能编译"
        }
      ],
      "downloads": [
        {
          "label": "Windows 安装包",
          "url": "https://github.com/gejunc/software-site/releases/download/java/JavaVideoLearner-Setup-2.0.0.exe",
          "size": "228.7 MB",
          "note": "向导式安装，自动创建快捷方式，带卸载程序，卸载保留学习数据"
        }
      ],
      "changelog": [
        {
          "version": "2.0.0",
          "date": "2026-11-12",
          "items": [
            "46 节课，14 章，88 分钟视频",
            "92 道练习题，答案可直接运行",
            "内置代码台：调用本机 javac / java",
            "第 14 章项目实战：命令行记账本"
          ]
        }
      ],
      "known": [
        "代码台依赖本机 JDK：可用 winget install EclipseAdoptium.Temurin.21.JDK 安装",
        "安装包未做数字签名，首次运行可能被 SmartScreen 提示，点「更多信息 → 仍要运行」即可"
      ]
    },
    {
      "id": "write-studio",
      "name": "写作工坊",
      "englishName": "WriteStudio",
      "subtitle": "章节式写小说，实时字数统计与每日目标",
      "version": "1.0.0",
      "updated": "2026-11-06",
      "status": "released",
      "statusText": "已发布",
      "platforms": [
        "Windows"
      ],
      "tags": [
        "写作",
        "效率",
        "离线可用"
      ],
      "icon": "assets/img/write-studio/icon.png",
      "intro": "给写小说的人用的轻量编辑器。一本书分章节管理，写的时候自动保存，右下角实时显示本书、本章的字数和预计阅读时长，右侧有每日目标进度条。不联网、不登录、没有账号体系，数据就存在本地。",
      "highlights": [
        {
          "value": "自动",
          "label": "保存，不用按 Ctrl+S"
        },
        {
          "value": "2000",
          "label": "字/天的默认目标"
        },
        {
          "value": "本书 / 本章",
          "label": "两级字数统计"
        }
      ],
      "screenshots": [
        {
          "src": "assets/img/write-studio/shot1.png",
          "caption": "左侧章节树，中间编辑区，右侧实时统计与每日目标"
        }
      ],
      "features": [
        {
          "title": "章节式管理",
          "desc": "一本书下挂多个章节，双击章节名直接改名，新建章节一键搞定。"
        },
        {
          "title": "停下就存",
          "desc": "内容自动保存，不需要记得按 Ctrl+S，关掉窗口也不会丢。"
        },
        {
          "title": "字数看得见",
          "desc": "本书总字数、本章字数、预计阅读时长同时显示，写到哪心里有数。"
        },
        {
          "title": "每日目标",
          "desc": "默认 2000 字/天，用进度条盯着自己，写够了会有反馈。"
        },
        {
          "title": "一键导出全书",
          "desc": "全部章节合并导出，拿去投稿或备份都方便。"
        },
        {
          "title": "完全离线",
          "desc": "不联网、不登录、不收集任何数据。书籍数据存在程序目录的 data 文件夹，拷走就能带走。"
        }
      ],
      "requirements": [
        {
          "label": "操作系统",
          "value": "Windows 10 / 11（64 位）"
        },
        {
          "label": "磁盘空间",
          "value": "约 140 MB（已内置 .NET 运行时）"
        },
        {
          "label": "安装方式",
          "value": "解压即用，无需安装"
        }
      ],
      "downloads": [
        {
          "label": "Windows 版（zip）",
          "url": "https://github.com/gejunc/software-site/releases/download/apps/WriteStudio.zip",
          "size": "57.2 MB",
          "note": "解压后双击 WriteStudio.exe 即可运行，不需要另装 .NET 运行时"
        }
      ],
      "changelog": [
        {
          "version": "1.0.0",
          "date": "2026-11-06",
          "items": [
            "章节式写作",
            "自动保存",
            "字数统计与每日目标",
            "导出全书"
          ]
        }
      ],
      "known": [
        "首次运行时单文件解压需要几秒，属正常现象"
      ]
    },
    {
      "id": "shiguang-diary",
      "name": "拾光日记",
      "englishName": "ShiGuangDiary",
      "subtitle": "按日期记日记，自动统计连续记录天数",
      "version": "1.0.0",
      "updated": "2026-11-05",
      "status": "released",
      "statusText": "已发布",
      "platforms": [
        "Windows"
      ],
      "tags": [
        "日记",
        "记录",
        "离线可用"
      ],
      "icon": "assets/img/shiguang-diary/icon.png",
      "intro": "一个安静的本地日记本。左边是日历，点哪天就看哪天；右边写正文，标题和内容都能搜。左下角统计本月篇数、总篇数和连续记录天数——后者是坚持写下去的小动力。",
      "highlights": [
        {
          "value": "日历",
          "label": "按日期翻阅"
        },
        {
          "value": "连续记录",
          "label": "天数自动累计"
        },
        {
          "value": "全文搜索",
          "label": "标题和正文都能找"
        }
      ],
      "screenshots": [
        {
          "src": "assets/img/shiguang-diary/shot1.png",
          "caption": "左侧日历与统计，中间日记列表，右侧写作区"
        }
      ],
      "features": [
        {
          "title": "日历选信",
          "desc": "点日期直接跳到那一天的日记，空白日期就是还没写。"
        },
        {
          "title": "连续记录统计",
          "desc": "本月篇数、总计篇数、连续记录天数，坚持看得见。"
        },
        {
          "title": "全文搜索",
          "desc": "搜索框同时匹配标题和正文，翻旧日记很快。"
        },
        {
          "title": "一天一篇",
          "desc": "每天一条记录，结构简单，不用纠结怎么组织。"
        },
        {
          "title": "完全离线",
          "desc": "日记存在本地文件里，不上传任何服务器。"
        }
      ],
      "requirements": [
        {
          "label": "操作系统",
          "value": "Windows 10 / 11（64 位）"
        },
        {
          "label": "磁盘空间",
          "value": "约 140 MB（已内置 .NET 运行时）"
        },
        {
          "label": "安装方式",
          "value": "解压即用，无需安装"
        }
      ],
      "downloads": [
        {
          "label": "Windows 版（zip）",
          "url": "https://github.com/gejunc/software-site/releases/download/apps/ShiGuangDiary.zip",
          "size": "57.2 MB",
          "note": "解压后双击 ShiGuangDiary.exe 即可运行，不需要另装 .NET 运行时"
        }
      ],
      "changelog": [
        {
          "version": "1.0.0",
          "date": "2026-11-05",
          "items": [
            "日历式浏览",
            "全文搜索",
            "连续记录统计"
          ]
        }
      ],
      "known": []
    },
    {
      "id": "video-learner-player",
      "name": "视频学习播放器",
      "englishName": "Video Learner Player",
      "subtitle": "本地教程视频顺序连播，记住每集看到第几分几秒",
      "version": "1.0.0",
      "updated": "2026-11-07",
      "status": "released",
      "statusText": "已发布",
      "platforms": [
        "Windows"
      ],
      "tags": [
        "视频",
        "学习",
        "离线可用"
      ],
      "icon": "assets/img/video-learner-player/icon.png",
      "intro": "专门看教程视频的本地播放器。把一个装满视频的文件夹拖进来，它会按名称顺序排好，看完一集自动接下一集，并且记住每一集你看到了第几分几秒——下次打开接着看，不用自己找进度。",
      "highlights": [
        {
          "value": "顺序连播",
          "label": "按名称自动排列"
        },
        {
          "value": "进度记忆",
          "label": "每集看到哪都记得"
        },
        {
          "value": "书签",
          "label": "标记重点片段"
        }
      ],
      "screenshots": [
        {
          "src": "assets/img/video-learner-player/shot1.png",
          "caption": "把教程文件夹拖进来，右侧是播放列表与书签"
        }
      ],
      "features": [
        {
          "title": "拖文件夹就能用",
          "desc": "把存教程的文件夹直接拖进窗口，自动读取子文件夹里的视频。"
        },
        {
          "title": "按名称顺序连播",
          "desc": "文件名排好序，看完一集自动接下一集，适合成套课程。"
        },
        {
          "title": "记住每一集的进度",
          "desc": "关掉重开，每集从上次停下的位置继续，不用再拖进度条找。"
        },
        {
          "title": "书签",
          "desc": "遇到重点打一个书签，下次直接跳回那一段。"
        },
        {
          "title": "键盘操作",
          "desc": "空格播放暂停，左右方向键 5 秒，J/L 10 秒，N/P 上下集，[ ] 调变速，F 全屏。"
        },
        {
          "title": "本地播放",
          "desc": "视频不经过网络，不压缩，不收集观看记录。"
        }
      ],
      "requirements": [
        {
          "label": "操作系统",
          "value": "Windows 10 / 11（64 位）"
        },
        {
          "label": "磁盘空间",
          "value": "约 50 MB（不含视频文件）"
        },
        {
          "label": "支持格式",
          "value": "浏览器能播的都支持（mp4 / webm / mkv 等）"
        },
        {
          "label": "安装方式",
          "value": "解压即用，无需安装"
        }
      ],
      "downloads": [
        {
          "label": "Windows 版（zip）",
          "url": "https://github.com/gejunc/software-site/releases/download/apps/VideoLearnerPlayer.zip",
          "size": "10.5 MB",
          "note": "解压后双击「视频学习播放器.exe」即可运行"
        }
      ],
      "changelog": [
        {
          "version": "1.0.0",
          "date": "2026-11-07",
          "items": [
            "文件夹导入与顺序连播",
            "播放进度记忆",
            "书签",
            "键盘快捷键"
          ]
        }
      ],
      "known": []
    }
  ]
};
