---
name: "standard-security-baseline"
description: "检查常见前端安全隐患（XSS、CSRF、依赖漏洞）并给出可执行修复清单。用户提到安全/被扫出漏洞/要上线前自查/出现XSS或CSRF风险时调用。"
---

# Standard Security Baseline（前端安全基线检查）

## 目标
对前端项目做“快速但系统”的安全隐患排查，覆盖：
- XSS：输入/输出处理、危险 DOM API、模板注入点、URL 注入
- CSRF：鉴权与跨站请求策略、Cookie/Token 使用方式、跨域与同站策略
- 依赖漏洞：已知漏洞、重复/过旧依赖、危险包使用与供应链风险

输出要求：以“可执行修复清单”为主，附带证据（文件路径+关键代码片段/配置项），避免泛泛而谈。

## 何时调用
- 用户说“安全自查/基线检查/要上线前检查/被扫描出 XSS/CSRF/依赖漏洞”
- 用户反馈：出现脚本注入、URL 跳转异常、跨域携带凭证、登录态被滥用、npm audit 报高危
- 需要做代码审计或安全整改清单

## 工作流程（必须按顺序）
1) 识别技术栈与入口
- 确认框架（React/Vue/Angular/Next/Nuxt 等）、构建工具（Vite/Webpack）、请求库（axios/fetch）、路由与富文本方案
- 找到常见输入来源：URL 参数、表单输入、富文本编辑器、后端返回 HTML、Markdown 渲染

2) XSS 基线检查（按“高危优先”）
A. 直接危险点（优先级最高）
- React：dangerouslySetInnerHTML
- Vue：v-html
- DOM：innerHTML/outerHTML/insertAdjacentHTML/document.write
- JS 执行：eval/new Function/setTimeout(string)/setInterval(string)
- URL 注入：location.href/assign/replace、window.open、<a :href>、iframe src、script src 的动态拼接

B. 过滤/编码策略是否正确
- 是否存在统一的“转义/编码”工具函数（HTML/属性/URL/JS/JSON 场景要区分）
- 富文本/Markdown 渲染是否做了白名单净化（例如 DOMPurify 类方案）并正确配置（禁止 script/on* 事件、javascript: URL 等）
- 是否把后端返回的“HTML 字符串”直接渲染；是否允许用户可控内容进入上述危险点

C. 可被利用的注入链
- “用户输入/URL 参数/后端字段” → “拼接 HTML/属性/URL” → “渲染/跳转/执行”
- 对每条链路给出：来源、汇聚点（sink）、当前缺陷、修复建议

XSS 修复建议模板（按实际命中点选择）
- 能不用 HTML 注入就不用：改为数据驱动渲染（组件/节点创建）而非字符串拼接
- 必须渲染富文本：使用白名单净化；并在渲染前净化、在存储/传输层不“反转义”
- URL：使用 URL 构造器/白名单协议（http/https），拒绝 javascript/data（除非严格限制）
- 不要用 string 形式的定时器与 eval；改为函数引用或可控映射表

3) CSRF 基线检查（结合鉴权方式）
A. 识别鉴权方式
- Cookie Session？（含 HttpOnly Cookie）
- Token（Bearer）？存在哪里（localStorage/sessionStorage/memory）？
- 同时使用 Cookie + 自定义 Header（常见于 XSRF）？

B. Cookie 场景 CSRF 风险判断
- 请求是否默认携带凭证（fetch credentials、axios withCredentials）
- 是否有 CSRF Token（双提交 Cookie / 自定义 Header / 同步 Token）并在关键写接口使用
- Cookie 是否设置 SameSite=Lax/Strict；是否设置 Secure；是否有合理的域与路径限制

C. 跨域与预检
- 前端是否对跨域请求开启了 withCredentials；若开启，后端必须配合严格的允许来源与禁止通配
- 对“写操作”是否使用非简单请求 + 自定义头，从而触发预检（不能替代 CSRF，但有助于降低误配风险）

CSRF 修复建议模板
- Cookie 会话：SameSite 优先（Lax/Strict），关键接口使用 CSRF Token；配合 Origin/Referer 校验（服务端）
- 跨站业务必须支持：使用明确 allowlist 的 CORS 与严格凭证策略（服务端），前端只对必要域名开启 withCredentials
- Token 模式：优先 Authorization Bearer + 禁止把 Token 放在可被第三方自动携带的位置；避免把敏感 Token 放 localStorage（需结合 XSS 风险一起评估）

4) 依赖漏洞基线检查
A. 收集依赖清单与锁文件
- package.json、package-lock.json / pnpm-lock.yaml / yarn.lock
- 识别是否存在多个包管理器并存、重复版本、未锁版本范围过宽

B. 漏洞与供应链风险点
- 是否存在已知高危包或弃用包（例如旧版富文本/Markdown 渲染器、过期 polyfill、已弃用请求库）
- 是否存在安装脚本风险（postinstall 等）需要关注（不直接判定为漏洞，但要提示）

C. 给出可执行处理路径
- 升级路径：最小可行升级（patch/minor/major）与替代包建议
- 若升级会破坏：建议用 resolutions/overrides（按项目包管理器）进行临时约束并记录原因

## 需要重点搜索的关键词（建议优先）
- XSS sinks：dangerouslySetInnerHTML、v-html、innerHTML、outerHTML、insertAdjacentHTML、document.write、eval、new Function
- URL sinks：location.href、location.assign、location.replace、window.open、src=、href=
- 请求与 CSRF：withCredentials、credentials: 'include'、xsrf、csrf、X-CSRF-Token、X-XSRF-TOKEN、SameSite
- 富文本/Markdown：markdown、md、remark、rehype、sanitize、DOMPurify、editor、quill、tinymce、ckeditor

## 输出格式（强制）
1) 结论概览
- 高危/中危/低危数量
- 最高优先级的 3 项整改建议

2) 详细发现（按风险排序）
每条包含：
- 风险类型：XSS/CSRF/依赖
- 证据：文件路径 + 关键代码片段/配置点
- 可利用性说明：攻击面与前置条件（简短）
- 修复方案：可直接落地的改法（必要时给替代 API/配置方向）
- 验证方式：如何自测或复现（不要求跑 lint/typecheck）

## 注意事项
- 不要把“可能存在风险”当作结论；尽量给出明确命中点与证据
- 不要输出或记录任何真实密钥/Token；发现疑似敏感信息时仅提示位置与处理建议
- 不把 CSP 当作唯一防线；CSP 只能降低影响，不能替代修复注入点