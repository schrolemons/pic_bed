# pic_bed

现有图片路径用于网站外链，请保留文件名和目录。新增大图时可另存预览版，列表使用预览图，点击后再打开原图。

安装 Node.js 22 或更新版本和 ImageMagick 7 后，在仓库根目录运行以下命令，把参数替换为实际原图路径。

```sh
node tools/thumbnail.mjs "img/example.png"
```

输出为 `thumbs/img/example.png.webp`。预览图最长边不超过 640 像素，不放大小图，只保留第一帧。工具不修改原图，不覆盖已有预览，也不自动提交文件。
