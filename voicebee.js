/* global React, ReactDOM */
const {
  useEffect
} = React;
const Icon = ({
  name,
  size = 18,
  stroke = 1.6
}) => {
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  switch (name) {
    case "mic":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "9",
        y: "3",
        width: "6",
        height: "12",
        rx: "3"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M5 11a7 7 0 0 0 14 0M12 18v3"
      }));
    case "globe":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
      }));
    case "bolt":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M13 2 4 14h7l-1 8 9-12h-7l1-8z"
      }));
    case "sparkle":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"
      }));
    case "lock":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "4",
        y: "11",
        width: "16",
        height: "10",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M8 11V7a4 4 0 0 1 8 0v4"
      }));
    case "keyboard":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "2",
        y: "6",
        width: "20",
        height: "12",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"
      }));
    case "chip":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "6",
        y: "6",
        width: "12",
        height: "12",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"
      }));
    case "clock":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 7v5l3 2"
      }));
    case "book":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17z"
      }));
    case "arrow-right":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M5 12h14M13 6l6 6-6 6"
      }));
    case "download":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 3v12m-5-5 5 5 5-5M4 21h16"
      }));
    case "translate":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 5h10M8 3v2c0 4-2 8-5 10M5 9c0 3 4 5 8 5M14 21l4-10 4 10M16 17h6"
      }));
    default:
      return null;
  }
};
const Nav = () => /*#__PURE__*/React.createElement("nav", {
  className: "nav"
}, /*#__PURE__*/React.createElement("div", {
  className: "nav-inner"
}, /*#__PURE__*/React.createElement("a", {
  href: "index.html",
  className: "nav-logo"
}, /*#__PURE__*/React.createElement("span", {
  className: "nav-logo-mark"
}), "ClearSky"), /*#__PURE__*/React.createElement("div", {
  className: "nav-links"
}, /*#__PURE__*/React.createElement("a", {
  href: "voicebee.html",
  style: {
    color: "#fff"
  }
}, "VoiceBee"), /*#__PURE__*/React.createElement("a", {
  href: "index.html"
}, "JotBee"), /*#__PURE__*/React.createElement("a", {
  href: "https://fund.jotbee.app"
}, "基金诊断"), /*#__PURE__*/React.createElement("a", {
  href: "index.html#blog"
}, "Blog"), /*#__PURE__*/React.createElement("a", {
  href: "index.html#about"
}, "\u5173\u4E8E"))));
const SubNav = () => /*#__PURE__*/React.createElement("div", {
  className: "subnav"
}, /*#__PURE__*/React.createElement("div", {
  className: "subnav-inner"
}, /*#__PURE__*/React.createElement("span", {
  className: "subnav-name"
}, /*#__PURE__*/React.createElement("img", {
  src: "assets/voicebee-icon.png",
  alt: ""
}), " VoiceBee"), /*#__PURE__*/React.createElement("div", {
  className: "subnav-links"
}, /*#__PURE__*/React.createElement("a", {
  href: "#features"
}, "\u529F\u80FD"), /*#__PURE__*/React.createElement("a", {
  href: "#translate"
}, "\u7FFB\u8BD1"), /*#__PURE__*/React.createElement("a", {
  href: "#howto"
}, "\u4E0A\u624B"), /*#__PURE__*/React.createElement("a", {
  href: "#changelog"
}, "\u66F4\u65B0\u65E5\u5FD7"), /*#__PURE__*/React.createElement("a", {
  href: "#download"
}, "\u656C\u8BF7\u671F\u5F85"))));
const Hero = () => /*#__PURE__*/React.createElement("section", {
  className: "section section-dark",
  style: {
    paddingBottom: "60px"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner center"
}, /*#__PURE__*/React.createElement("div", {
  className: "product-hero"
}, /*#__PURE__*/React.createElement("img", {
  src: "assets/voicebee-icon.png",
  alt: "VoiceBee",
  className: "product-hero-icon"
}), /*#__PURE__*/React.createElement("h1", null, "VoiceBee"), /*#__PURE__*/React.createElement("p", {
  className: "product-hero-tag"
}, "\u6309\u4F4F\u8BF4\u8BDD\uFF0C\u677E\u5F00\u8F93\u5165\u3002", /*#__PURE__*/React.createElement("br", null), "\u9009\u4E2D\u6587\u5B57\uFF0C\u4E00\u952E\u7FFB\u8BD1\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "cta-buttons"
}, /*#__PURE__*/React.createElement("span", {
  className: "btn btn-primary",
  style: {
    cursor: "default"
  }
}, "\u656C\u8BF7\u671F\u5F85"), /*#__PURE__*/React.createElement("a", {
  href: "#features",
  className: "btn btn-ghost"
}, "\u4E86\u89E3\u66F4\u591A")), /*#__PURE__*/React.createElement("div", {
  className: "product-hero-meta"
}, "macOS 14.0+ \xB7 \u656C\u8BF7\u671F\u5F85")), /*#__PURE__*/React.createElement("div", {
  className: "vb-hero-panel"
}, /*#__PURE__*/React.createElement("div", {
  className: "vb-hero-text"
}, "\u4ECA\u5929\u7684\u5929\u6C14\u771F\u4E0D\u9519\uFF0C\u9002\u5408\u51FA\u53BB\u8D70\u8D70", /*#__PURE__*/React.createElement("span", {
  className: "mock-voicebee-cursor"
})), /*#__PURE__*/React.createElement("div", {
  className: "vb-hero-bottom"
}, /*#__PURE__*/React.createElement("div", {
  className: "mock-voicebee-wave"
}, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("div", {
  className: "mock-voicebee-kbd"
}, "fn \u6309\u4F4F\u8BF4\u8BDD")))));
const FeatureBlock = ({
  eyebrow,
  title,
  desc,
  dark
}) => /*#__PURE__*/React.createElement("section", {
  className: `section ${dark ? "section-dark" : "section-white"}`
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner center"
}, /*#__PURE__*/React.createElement("div", {
  className: "feature-block"
}, eyebrow && /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, eyebrow), /*#__PURE__*/React.createElement("h2", null, title), /*#__PURE__*/React.createElement("p", {
  className: "subtitle"
}, desc))));
const FeaturesGrid = () => {
  const items = [{
    icon: "mic",
    title: "实时识别",
    desc: "流式语音转文字，边说边出字，八种语言，支持词典专名加速识别。"
  }, {
    icon: "keyboard",
    title: "全局可用",
    desc: "任何 App 按住或单击即可语音输入；录音自动静音外放，切窗自动改复制防误贴。"
  }, {
    icon: "translate",
    title: "一键翻译",
    desc: "选中文字按 ⌥T 即刻翻译，也支持录音中口述直译，失败绝不误贴原语言。"
  }, {
    icon: "sparkle",
    title: "AI 润色",
    desc: "修正同音字、补标点、去口头禅与改口；超长口述自动智能分段润色不截断。"
  }, {
    icon: "bolt",
    title: "四档风格",
    desc: "原文 / 轻润色 / 结构化 / 正式，支持独立快捷键 ⌥⇧S 或双击修饰键随时切换。"
  }, {
    icon: "globe",
    title: "浮窗预览",
    desc: "光标附近实时跟随，含 7 柱动态声波与 4.5 秒无声麦克风预警。"
  }, {
    icon: "chip",
    title: "多引擎",
    desc: "支持本地模型与多家云端大模型，接口由你自己填写，自动关冗余思考响应更快。"
  }, {
    icon: "book",
    title: "历史记录",
    desc: "最近 500 条语音记录，原文先落盘防丢稿，支持一键复制与重新润色。"
  }, {
    icon: "lock",
    title: "本地可选",
    desc: "支持 Apple 系统识别、WhisperKit 本地离线及可选云端实时识别，断网自动回退本地。"
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "features",
    className: "section section-light"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "feature-block"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "\u529F\u80FD\u4E00\u89C8"), /*#__PURE__*/React.createElement("h2", null, "\u6BCF\u4E00\u4E2A\u7EC6\u8282\uFF0C\u90FD\u4E3A\u6548\u7387\u800C\u751F\u3002")), /*#__PURE__*/React.createElement("div", {
    className: "features-grid"
  }, items.map(it => /*#__PURE__*/React.createElement("div", {
    className: "feature-card",
    key: it.title
  }, /*#__PURE__*/React.createElement("div", {
    className: "feature-card-icon"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.icon,
    size: 18
  })), /*#__PURE__*/React.createElement("h3", null, it.title), /*#__PURE__*/React.createElement("p", null, it.desc))))));
};
const Steps = () => /*#__PURE__*/React.createElement("section", {
  id: "howto",
  className: "section section-white"
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "feature-block"
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "\u4E0A\u624B\u5373\u7528"), /*#__PURE__*/React.createElement("h2", null, "\u4E09\u6B65\u5F00\u59CB\u7528\u8BED\u97F3\u5199\u5B57\u3002")), /*#__PURE__*/React.createElement("div", {
  className: "steps"
}, /*#__PURE__*/React.createElement("div", {
  className: "step"
}, /*#__PURE__*/React.createElement("div", {
  className: "step-num-circle"
}, "1"), /*#__PURE__*/React.createElement("div", {
  className: "step-text"
}, /*#__PURE__*/React.createElement("h3", null, "\u6309\u4F4F\u5FEB\u6377\u952E\u8BF4\u8BDD"), /*#__PURE__*/React.createElement("p", null, "\u6D6E\u7A97\u81EA\u52A8\u51FA\u73B0\u5728\u5149\u6807\u9644\u8FD1\uFF0C\u5B9E\u65F6\u663E\u793A\u8BC6\u522B\u6587\u5B57\u3002"))), /*#__PURE__*/React.createElement("div", {
  className: "step"
}, /*#__PURE__*/React.createElement("div", {
  className: "step-num-circle"
}, "2"), /*#__PURE__*/React.createElement("div", {
  className: "step-text"
}, /*#__PURE__*/React.createElement("h3", null, "\u677E\u5F00\uFF0C\u6587\u5B57\u4E0A\u5C4F"), /*#__PURE__*/React.createElement("p", null, "文字立即输入到光标位置；切走窗口自动改复制防误贴。按 ⌥⇧S 可随时切换输出风格。"))), /*#__PURE__*/React.createElement("div", {
  className: "step"
}, /*#__PURE__*/React.createElement("div", {
  className: "step-num-circle"
}, "3"), /*#__PURE__*/React.createElement("div", {
  className: "step-text"
}, /*#__PURE__*/React.createElement("h3", null, "\u9009\u4E2D\u6587\u5B57\uFF0C\u2325T \u7FFB\u8BD1"), /*#__PURE__*/React.createElement("p", null, "\u4E2D\u82F1\u81EA\u52A8\u8BC6\u522B\u65B9\u5411\u3002\u7FFB\u8BD1\u7ED3\u679C\u76F4\u63A5\u663E\u793A\u5728\u6D6E\u7A97\u4E2D\u3002"))))));
const Changelog = () => /*#__PURE__*/React.createElement("section", {
  id: "changelog",
  className: "section section-light"
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "feature-block"
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "\u66F4\u65B0\u65E5\u5FD7"), /*#__PURE__*/React.createElement("h2", null, "\u6301\u7EED\u5728\u6253\u78E8\u3002")), /*#__PURE__*/React.createElement("div", {
  className: "changelog"
}, /*#__PURE__*/React.createElement("div", {
  className: "changelog-entry"
}, /*#__PURE__*/React.createElement("h3", null, "v1.4.0 ", /*#__PURE__*/React.createElement("span", {
  className: "changelog-date"
}, "2026.12.20")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "新增切窗防误贴守卫与分级剪贴板恢复：松手等待期间切换应用自动降级为复制并提示，绝不误贴到错误窗口，同时保护原剪贴板内容"), /*#__PURE__*/React.createElement("li", null, "新增录音自动静音系统外放（默认开启，可设置关闭）：说话时自动静音扬声器防串麦，结束或取消即刻精准恢复"), /*#__PURE__*/React.createElement("li", null, "浮窗升级为 7 柱实时动态声波，并新增 4.5 秒无声麦克风预警，静音麦不再白说"), /*#__PURE__*/React.createElement("li", null, "云端实时识别新增阿里云百炼引擎：支持把词典专有名词直接注入声学解码层，专名首遍识别更准；网络闪断先自动重连，彻底断网无缝回退本地补识不丢字"), /*#__PURE__*/React.createElement("li", null, "润色与口述直译全面提速加固：自动关闭冗余思考、支持 1800 字以上长稿智能分段润色防截断，口述直译失败绝不把原文贴进外语输入框"), /*#__PURE__*/React.createElement("li", null, "历史记录升级至 500 条后台原子存储并实现「原文先落盘」：润色中途按 Esc 取消或异常退出也不丢稿，正常识别后零音频残留"), /*#__PURE__*/React.createElement("li", null, "新增独立「切换输出风格」快捷键（默认 ⌥⇧S），按住说话与单击切换两种录音模式均可随时一键切换风格"), /*#__PURE__*/React.createElement("li", null, "新增合规可控的轻量上下文感知：绝不读取或上传窗口标题，本地模型默认开启、云端默认关闭，密码管理器与系统设置自动排除"))), /*#__PURE__*/React.createElement("div", {
  className: "changelog-entry"
}, /*#__PURE__*/React.createElement("h3", null, "v1.3.3 ", /*#__PURE__*/React.createElement("span", {
  className: "changelog-date"
}, "2026.10.05")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "口述翻译失败时，悬浮窗会直接提示原因，不再悄悄输出原文"), /*#__PURE__*/React.createElement("li", null, "WhisperKit 引擎：修复句尾丢字、短句识别不出的问题，出字明显加快"), /*#__PURE__*/React.createElement("li", null, "WhisperKit 现标注为实验性引擎，日常使用建议选内置引擎"))), /*#__PURE__*/React.createElement("div", {
  className: "changelog-entry"
}, /*#__PURE__*/React.createElement("h3", null, "v1.3.2 ", /*#__PURE__*/React.createElement("span", {
  className: "changelog-date"
}, "2026.10.04")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "修复说完话后最后一两个字偶尔没有上屏的问题"))), /*#__PURE__*/React.createElement("div", {
  className: "changelog-entry"
}, /*#__PURE__*/React.createElement("h3", null, "v1.3.1 ", /*#__PURE__*/React.createElement("span", {
  className: "changelog-date"
}, "2026.09.24")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "松开快捷键后继续收音约 0.3 秒，尾字不再被截断"), /*#__PURE__*/React.createElement("li", null, "新增隐私说明页，数据去向一目了然"), /*#__PURE__*/React.createElement("li", null, "权限说明如实标注 Apple 语音识别的数据处理方式"))), /*#__PURE__*/React.createElement("div", {
  className: "changelog-entry"
}, /*#__PURE__*/React.createElement("h3", null, "v1.3.0 ", /*#__PURE__*/React.createElement("span", {
  className: "changelog-date"
}, "2026.07.04")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "新增 WhisperKit 本地识别引擎，英文专有名词识别更准"), /*#__PURE__*/React.createElement("li", null, "录音快捷键完全可自定义：单键或组合键，按住说话 / 单击切换两种模式"), /*#__PURE__*/React.createElement("li", null, "词典自动纠正识别错的专有名词"), /*#__PURE__*/React.createElement("li", null, "四档输出风格：原文 / 轻润色 / 结构化 / 正式"), /*#__PURE__*/React.createElement("li", null, "19 项稳定性与体验修复"))), /*#__PURE__*/React.createElement("div", {
  className: "changelog-entry"
}, /*#__PURE__*/React.createElement("h3", null, "v1.2.2 ", /*#__PURE__*/React.createElement("span", {
  className: "changelog-date"
}, "2026.05.07")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "全新 app 图标：复古金属麦克风设计"), /*#__PURE__*/React.createElement("li", null, "修复：自动更新源迁移到公开 release feed，后续版本可正常推送"))), /*#__PURE__*/React.createElement("div", {
  className: "changelog-entry"
}, /*#__PURE__*/React.createElement("h3", null, "v1.1.0 ", /*#__PURE__*/React.createElement("span", {
  className: "changelog-date"
}, "2026.04.14")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "\u6DA6\u8272\u6A21\u5F0F\u5168\u9762\u5347\u7EA7 \u2014 \u6D41\u5F0F\u54CD\u5E94\uFF0C\u9996\u5B57 ~0.5 \u79D2\u51FA\u73B0"), /*#__PURE__*/React.createElement("li", null, "\u6D6E\u7A97\u5B9E\u65F6\u663E\u793A AI \u6DA6\u8272\u8FC7\u7A0B"), /*#__PURE__*/React.createElement("li", null, "\u652F\u6301\u672C\u5730\u6A21\u578B\u4E0E\u4E91\u7AEF\u5927\u6A21\u578B\u6D41\u5F0F\u8F93\u51FA"), /*#__PURE__*/React.createElement("li", null, "SSE \u89E3\u6790\u4F18\u5316\uFF0C\u517C\u5BB9\u6240\u6709\u4E3B\u6D41 AI \u534F\u8BAE"))), /*#__PURE__*/React.createElement("div", {
  className: "changelog-entry"
}, /*#__PURE__*/React.createElement("h3", null, "v1.0.0 ", /*#__PURE__*/React.createElement("span", {
  className: "changelog-date"
}, "2026.04.12")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "\u65B0\u589E\u7FFB\u8BD1\u529F\u80FD \u2014 \u9009\u4E2D\u6587\u5B57\u6309\u5FEB\u6377\u952E\u5373\u53EF\u7FFB\u8BD1"), /*#__PURE__*/React.createElement("li", null, "\u7FFB\u8BD1\u5F15\u64CE\u72EC\u7ACB\u914D\u7F6E\uFF0C\u652F\u6301\u591A\u5F15\u64CE"), /*#__PURE__*/React.createElement("li", null, "\u5373\u65F6\u6A21\u5F0F AI \u6DA6\u8272\u4F18\u5316"), /*#__PURE__*/React.createElement("li", null, "\u8BBE\u7F6E\u754C\u9762\u65B0\u589E\u7FFB\u8BD1 Tab"))), /*#__PURE__*/React.createElement("div", {
  className: "changelog-entry"
}, /*#__PURE__*/React.createElement("h3", null, "v0.3.0 ", /*#__PURE__*/React.createElement("span", {
  className: "changelog-date"
}, "2026.04.08")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "\u83DC\u5355\u680F\u4EA4\u4E92\u4F18\u5316"), /*#__PURE__*/React.createElement("li", null, "\u4FEE\u590D\u5185\u5B58\u6CC4\u6F0F\u548C\u53CC\u91CD\u89E6\u53D1\u95EE\u9898"), /*#__PURE__*/React.createElement("li", null, "Fn \u952E\u4E0D\u518D\u5E72\u6270\u5176\u4ED6 App"))), /*#__PURE__*/React.createElement("div", {
  className: "changelog-entry"
}, /*#__PURE__*/React.createElement("h3", null, "v0.1.0 ", /*#__PURE__*/React.createElement("span", {
  className: "changelog-date"
}, "2026.04.03")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "\u9996\u4E2A\u53D1\u5E03\u7248\u672C"), /*#__PURE__*/React.createElement("li", null, "\u6D41\u5F0F\u5B9E\u65F6\u8BED\u97F3\u8BC6\u522B + \u5168\u5C40\u5FEB\u6377\u952E + \u53CC\u6A21\u5F0F"), /*#__PURE__*/React.createElement("li", null, "\u591A AI \u5F15\u64CE\u652F\u6301\uFF0C\u6D6E\u7A97\u8DDF\u968F\u5149\u6807"))))));
const CTA = () => /*#__PURE__*/React.createElement("section", {
  id: "download",
  className: "section section-dark",
  style: {
    padding: "100px 0"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner center"
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "\u656C\u8BF7\u671F\u5F85"), /*#__PURE__*/React.createElement("h2", {
  className: "headline-section"
}, "\u6B63\u5728\u6253\u78E8\uFF0C\u656C\u8BF7\u671F\u5F85\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "cta-buttons"
}, /*#__PURE__*/React.createElement("a", {
  href: "index.html",
  className: "btn btn-ghost"
}, "\u4E86\u89E3 ClearSky"))));
const Footer = () => /*#__PURE__*/React.createElement("footer", {
  className: "footer"
}, /*#__PURE__*/React.createElement("div", {
  className: "footer-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "footer-brand-col"
}, /*#__PURE__*/React.createElement("div", {
  className: "footer-brand"
}, "ClearSky"), /*#__PURE__*/React.createElement("p", {
  className: "footer-tagline"
}, "\u72EC\u7ACB\u5DE5\u4F5C\u5BA4\u3002\u4E00\u4EBA + AI\uFF0C\u505A\u81EA\u5DF1\u9700\u8981\u7684\u5DE5\u5177\u3002")), /*#__PURE__*/React.createElement("div", {
  className: "footer-col"
}, /*#__PURE__*/React.createElement("h4", null, "Products"), /*#__PURE__*/React.createElement("a", {
  href: "voicebee.html"
}, "VoiceBee"), /*#__PURE__*/React.createElement("a", {
  href: "index.html"
}, "JotBee"), /*#__PURE__*/React.createElement("a", {
  href: "https://fund.jotbee.app"
}, "基金诊断")), /*#__PURE__*/React.createElement("div", {
  className: "footer-col"
}, /*#__PURE__*/React.createElement("h4", null, "Resources"), /*#__PURE__*/React.createElement("a", {
  href: "index.html#blog"
}, "Blog"), /*#__PURE__*/React.createElement("a", {
  href: "index.html#about"
}, "\u5173\u4E8E")), /*#__PURE__*/React.createElement("div", {
  className: "footer-col"
}, /*#__PURE__*/React.createElement("h4", null, "Contact"), /*#__PURE__*/React.createElement("a", {
  href: "https://x.com/answer2024",
  target: "_blank",
  rel: "noopener noreferrer"
}, "X"), /*#__PURE__*/React.createElement("a", {
  href: "voicebee-privacy.html"
}, "Privacy"), /*#__PURE__*/React.createElement("a", {
  href: "mailto:hi@tangzhihong.com"
}, "Email"))), /*#__PURE__*/React.createElement("div", {
  className: "footer-legal"
}, /*#__PURE__*/React.createElement("span", null, "Copyright \xA9 2026 ClearSky. All rights reserved."), /*#__PURE__*/React.createElement("a", {
  href: "voicebee-privacy.html"
}, "\u9690\u79C1\u653F\u7B56")));
const App = () => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement(SubNav, null), /*#__PURE__*/React.createElement("main", {
  id: "main"
}, /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(FeatureBlock, {
  eyebrow: "\u5B9E\u65F6\u8BC6\u522B",
  title: "\u8FB9\u8BF4\u8FB9\u51FA\u5B57\u3002",
  desc: "\u6D41\u5F0F\u8BED\u97F3\u8F6C\u6587\u5B57\uFF0C\u57FA\u4E8E Apple Speech \u6846\u67B6\u3002\u5EF6\u8FDF\u6781\u4F4E\uFF0C\u652F\u6301\u4E2D\u6587\u3001\u82F1\u8BED\u3001\u65E5\u8BED\u3001\u97E9\u8BED\u3001\u7E41\u4F53\u4E2D\u6587\u3002"
}), /*#__PURE__*/React.createElement(FeatureBlock, {
  eyebrow: "\u9009\u4E2D\u5373\u7FFB\u8BD1",
  title: "\u4E00\u952E\u4E2D\u82F1\u4E92\u8F6C\u3002",
  desc: "\u9009\u4E2D\u4EFB\u610F\u6587\u5B57\uFF0C\u6309\u4E0B \u2325T\uFF0C\u7FFB\u8BD1\u7ED3\u679C\u5373\u523B\u51FA\u73B0\u3002\u4E2D\u82F1\u81EA\u52A8\u8BC6\u522B\uFF0C\u4E5F\u652F\u6301\u65E5\u8BED\u76EE\u6807\u8BED\u8A00\u3002\u7FFB\u8BD1\u5F15\u64CE\u72EC\u7ACB\u914D\u7F6E\u3002",
  dark: true
}), /*#__PURE__*/React.createElement(FeatureBlock, {
  eyebrow: "\u9690\u79C1",
  title: "语音可完全在本地处理。",
  desc: "选用 WhisperKit 引擎（实验性）+ 本地模型时，语音和文字全程不出设备。也支持 Apple 系统识别与可选云端识别（直连你自己的接口，VoiceBee 不中转、不留副本）。绝不读取或上传窗口标题，云端轻量上下文默认关闭，正常识别后零音频残留。"
}), /*#__PURE__*/React.createElement(FeaturesGrid, null), /*#__PURE__*/React.createElement(Steps, null), /*#__PURE__*/React.createElement(Changelog, null), /*#__PURE__*/React.createElement(CTA, null)), /*#__PURE__*/React.createElement(Footer, null));
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));