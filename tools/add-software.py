# -*- coding: utf-8 -*-
"""往 DSH 软件工坊里加一个软件。

用法示例：

    python tools/add-software.py ^
        --id my-tool ^
        --name "我的工具" ^
        --subtitle "一句话说清它是什么" ^
        --version 1.0.0 ^
        --exe "D:\\path\\MyTool-Setup.exe" ^
        --icon "D:\\path\\icon.png" ^
        --screenshot "D:\\path\\shot1.png" --screenshot "D:\\path\\shot2.png" ^
        --tags "效率" --tags "离线可用"

会做四件事：
  1. 复制 exe 到 downloads/<id>-<version>.exe
  2. 复制图标到 assets/img/<id>/icon.png（截图放同目录）
  3. 在 assets/data/softwares.js 里插入一条数据（放在最前面）
  4. 打印本地与访问路径

加 --dry-run 只看会做什么，不落盘。
"""

import argparse
import json
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "assets", "data", "softwares.js")
DOWNLOADS = os.path.join(ROOT, "downloads")
IMG = os.path.join(ROOT, "assets", "img")


def load():
    raw = open(DATA, encoding="utf-8").read()
    marker = "window.SITE_DATA = "
    i = raw.index(marker) + len(marker)
    body = raw[i:].rstrip().rstrip(";")
    return raw, body


def save(data):
    raw, _ = load()
    head = raw[: raw.index("window.SITE_DATA = ") + len("window.SITE_DATA = ")]
    out = head + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
    open(DATA, "w", encoding="utf-8").write(out)


def human_size(path):
    n = os.path.getsize(path)
    for unit in ("B", "KB", "MB", "GB"):
        if n < 1024:
            return f"{n:.0f} {unit}" if unit == "B" else f"{n:.1f} {unit}"
        n /= 1024.0
    return f"{n:.1f} TB"


def main():
    ap = argparse.ArgumentParser(description="往站点里加一个软件")
    ap.add_argument("--id", required=True, help="唯一 id，用作链接锚点 #/<id>")
    ap.add_argument("--name", required=True, help="软件名")
    ap.add_argument("--subtitle", default="", help="一句话简介")
    ap.add_argument("--english-name", default="", help="英文名")
    ap.add_argument("--version", default="1.0.0")
    ap.add_argument("--intro", default="", help="详细介绍，缺省用 subtitle")
    ap.add_argument("--exe", action="append", default=[], help="安装包路径，可多次")
    ap.add_argument("--exe-label", action="append", default=[], help="对应安装包的按钮文字")
    ap.add_argument("--icon", default="", help="图标 png 路径（建议 1024×1024）")
    ap.add_argument("--screenshot", action="append", default=[], help="截图路径，可多次")
    ap.add_argument("--platforms", action="append", default=[], help="平台，默认 Windows")
    ap.add_argument("--tags", action="append", default=[], help="标签，可多次")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    raw, body = load()
    data = json.loads(body)

    if any(s["id"] == args.id for s in data["softwares"]):
        print(f"[错误] id 已存在: {args.id}")
        return 1

    img_dir = os.path.join(IMG, args.id)
    icon_rel = ""
    shot_rels = []

    actions = []

    # ---- 图标
    if args.icon:
        if not os.path.isfile(args.icon):
            print(f"[错误] 图标不存在: {args.icon}")
            return 1
        dst = os.path.join(img_dir, "icon.png")
        icon_rel = f"assets/img/{args.id}/icon.png"
        actions.append(("复制图标", args.icon, dst))

    # ---- 截图
    for i, s in enumerate(args.screenshot, 1):
        if not os.path.isfile(s):
            print(f"[错误] 截图不存在: {s}")
            return 1
        dst = os.path.join(img_dir, f"shot{i}.png")
        shot_rels.append(f"assets/img/{args.id}/shot{i}.png")
        actions.append(("复制截图", s, dst))

    # ---- 安装包
    downloads = []
    if not args.exe:
        print("[提示] 没有指定 --exe，条目里不会有下载按钮")
    for i, e in enumerate(args.exe):
        if not os.path.isfile(e):
            print(f"[错误] 安装包不存在: {e}")
            return 1
        ext = os.path.splitext(e)[1] or ".exe"
        fname = f"{args.id}-{args.version}{ext}"
        dst = os.path.join(DOWNLOADS, fname)
        label = args.exe_label[i] if i < len(args.exe_label) else (
            "Windows 安装包" if i == 0 else f"下载 {i + 1}")
        downloads.append({
            "label": label,
            "url": f"downloads/{fname}",
            "size": human_size(e),
            "note": "",
        })
        actions.append(("复制安装包", e, dst))

    # ---- 组装条目
    entry = {
        "id": args.id,
        "name": args.name,
        "englishName": args.english_name,
        "subtitle": args.subtitle or args.name,
        "version": args.version,
        "updated": "",
        "status": "released",
        "statusText": "已发布",
        "platforms": args.platforms or ["Windows"],
        "tags": args.tags,
        "icon": icon_rel,
        "intro": args.intro or args.subtitle or args.name,
        "highlights": [],
        "screenshots": [{"src": s, "caption": ""} for s in shot_rels],
        "features": [],
        "requirements": [],
        "downloads": downloads,
        "changelog": [{
            "version": args.version,
            "date": "",
            "items": ["首次发布"],
        }],
        "known": [],
    }

    # ---- 打印计划
    print("=" * 60)
    print(f"要添加的软件: {args.name}  (id={args.id})")
    print("=" * 60)
    for what, src, dst in actions:
        rel = dst.replace(ROOT + os.sep, "")
        print(f"  {what}: {os.path.basename(src)}  ->  {rel}")
    print(f"  数据条目: 插入到 softwares.js 的数组最前面")
    print(f"  访问地址: index.html#/{args.id}")
    print()

    if args.dry_run:
        print("[dry-run] 未做任何修改")
        return 0

    # ---- 落盘
    os.makedirs(img_dir, exist_ok=True)
    os.makedirs(DOWNLOADS, exist_ok=True)
    for what, src, dst in actions:
        shutil.copy2(src, dst)

    data["softwares"].insert(0, entry)
    save(data)

    print("[完成] 已写入。刷新浏览器即可看到（网站无需重启）。")
    if not icon_rel:
        print("[提醒] 没提供图标，列表里会显示破图。补一张 png 后重跑或手动填 icon 字段。")
    if not shot_rels:
        print("[提醒] 没提供截图，详情页会没有图。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
