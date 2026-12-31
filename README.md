# Workbench

A personal work organiser for people who run projects and bids, in Chinese and English. It runs on the device. No account. What you type stays in the browser storage of your own device and is never uploaded.

**Anonymous visit counter.** When the app is opened, and once when someone starts to use it on a device, it tells [GoatCounter](https://www.goatcounter.com/help/privacy) one fixed word (`open` or `start`). No cookie, no name, nothing you typed. GoatCounter sees the kind of browser and system and the rough location, and states that it does not store IP addresses. Switch it off under Data & Settings, "Anonymous visit counter".

**匿名访问计数。** 打开 app、以及在一台设备上第一次开始使用时，会告诉 GoatCounter 一个固定的词。不用 cookie，不发送名字，也不发送你写的任何内容。GoatCounter 能看到浏览器和系统类型、大致地区，并声明不保存 IP 地址。可以在“数据与设置”的“匿名访问计数”里关掉。

**Recording and speech to text.** The notebook can record a meeting. The recording is kept in your browser and is not uploaded. By default the text is made on your own device, in Chinese, English or both mixed, with the SenseVoice Small model by FunAudioLLM: the first time, your browser downloads 239 MB from [Hugging Face](https://huggingface.co), which sees that your address fetched the file, and nothing you said. You can choose the speech service of your browser instead; then what is said goes to the maker of the browser, and the page tells you so first. Meeting minutes are written by Claude only when you copy the text there yourself. Tell everyone in the room before you record.

**录音与转文字。** 笔记本可以录会议。录音只存在你的浏览器里，不会上传。默认在你自己的设备上转成文字，支持中文、英文和中英混说，用的是 FunAudioLLM 的 SenseVoice Small 模型：第一次使用时，浏览器会从 Hugging Face 下载 239 MB，对方只能看到你的网络地址下载了这个文件，看不到你说的内容。也可以改用浏览器自带的语音服务，那样说的话会传给浏览器厂商，页面会先告诉你。会议纪要要由你自己把文字复制给 Claude 来写。录音前请先告诉在场的每个人。

These are the built files. Licences of the open-source parts are in `licenses.txt`.
