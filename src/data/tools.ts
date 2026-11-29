export type ToolCategory = '编解码' | '开发' | '网络' | '安全';

export type ToolIcon =
  | 'binary'
  | 'link'
  | 'braces'
  | 'key'
  | 'regex'
  | 'globe'
  | 'wrench'
  | 'markdown'
  | 'dns';

export interface Tool {
  name: string;
  description: string;
  url: string;
  category: ToolCategory;
  icon: ToolIcon;
  featured: boolean;
  tags: string[];
}

export const toolCategories: Array<'全部' | ToolCategory> = [
  '全部',
  '编解码',
  '开发',
  '网络',
  '安全',
];

export const tools: Tool[] = [
  {
    name: 'Base64 编解码',
    description: '快速完成文本与 Base64 内容互转，适合日常调试与数据处理。',
    url: 'https://www.base64encode.org/',
    category: '编解码',
    icon: 'binary',
    featured: true,
    tags: ['Base64', '编码', '转换'],
  },
  {
    name: 'URL 编解码',
    description: '处理 URL 参数中的特殊字符，检查转义前后的请求内容。',
    url: 'https://www.urlencoder.org/',
    category: '编解码',
    icon: 'link',
    featured: false,
    tags: ['URL', 'Encode', 'Decode'],
  },
  {
    name: 'JSON 格式化',
    description: '格式化、校验与压缩 JSON，快速定位接口数据中的结构问题。',
    url: 'https://jsonformatter.org/',
    category: '开发',
    icon: 'braces',
    featured: true,
    tags: ['JSON', '格式化', '接口'],
  },
  {
    name: 'JWT Debugger',
    description: '解析 JWT 的 Header 与 Payload，辅助排查鉴权与令牌问题。',
    url: 'https://jwt.io/',
    category: '安全',
    icon: 'key',
    featured: true,
    tags: ['JWT', '鉴权', 'Token'],
  },
  {
    name: 'Regex101',
    description: '在线编写和解释正则表达式，提供匹配过程与测试样例。',
    url: 'https://regex101.com/',
    category: '安全',
    icon: 'regex',
    featured: false,
    tags: ['正则', '文本', '测试'],
  },
  {
    name: 'IP 查询',
    description: '查询 IP 地理位置、归属网络与基础情报信息。',
    url: 'https://ipinfo.io/',
    category: '网络',
    icon: 'globe',
    featured: false,
    tags: ['IP', '网络', '查询'],
  },
  {
    name: 'Online Tools',
    description: '集中提供哈希、编码、时间戳和文本处理等常用小工具。',
    url: 'https://emn178.github.io/online-tools/',
    category: '编解码',
    icon: 'wrench',
    featured: false,
    tags: ['Hash', '编码', '工具箱'],
  },
  {
    name: 'Markdown 编辑器',
    description: '支持实时预览与文档导出的在线 Markdown 写作环境。',
    url: 'https://stackedit.io/',
    category: '开发',
    icon: 'markdown',
    featured: false,
    tags: ['Markdown', '写作', '预览'],
  },
  {
    name: 'DNS Checker',
    description: '从多个节点检查 DNS 记录传播情况，辅助排查域名解析。',
    url: 'https://dnschecker.org/',
    category: '网络',
    icon: 'dns',
    featured: false,
    tags: ['DNS', '域名', '解析'],
  },
];
