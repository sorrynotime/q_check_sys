// 航模遥控器厂商检索数据（调研截至 2026-12）—— 与 data/rc_tx.json 同步的 legacy 镜像
window.QDATA = window.QDATA || {};
window.QDATA.rc_tx = {
  "title": "航模遥控器厂商检索",
  "desc": "国内外 RC 发射机厂商 · 按地区 / 定位 / 空口协议 / 固件生态多维筛选 · 含在售状态 · 提示：SBUS/CRSF/PPM 是输出总线协议，非空口协议；协议与固件标签按厂商产品线逐项核对",
  "icon": "🎮",
  "facets": [
    {
      "key": "region",
      "label": "地区",
      "values": [
        "日本",
        "美国",
        "捷克",
        "德国",
        "中国",
        "中国香港",
        "瑞士"
      ]
    },
    {
      "key": "tier",
      "label": "定位",
      "values": [
        "高端专业",
        "中端进阶",
        "入门性价比",
        "行业应用",
        "已退出/库存"
      ]
    },
    {
      "key": "proto",
      "label": "空口协议",
      "values": [
        "FASSTest / T-FHSS / S-FHSS",
        "DSMX / DSMR / DSM2",
        "SLT",
        "DMSS",
        "Duplex EX + 900M",
        "HoTT",
        "M-LINK",
        "AFHSS",
        "GHST",
        "ACCESS / ACCST / TD / TW",
        "ELRS",
        "4IN1 多协议",
        "AFHDS / AFHDS2A / AFHDS3",
        "DSSS / FHSS",
        "FHSS (S-FHSS)",
        "DEVO",
        "私有数传 / 图传"
      ]
    },
    {
      "key": "fw",
      "label": "固件生态",
      "values": [
        "原厂封闭",
        "EdgeTX / OpenTX",
        "ETHOS",
        "Android",
        "开源刷机"
      ]
    }
  ],
  "searchKeys": [
    "v",
    "e",
    "s",
    "m",
    "f",
    "proto",
    "tier",
    "region",
    "fw"
  ],
  "columns": [
    {
      "key": "v",
      "label": "厂商",
      "width": "126px",
      "kind": "vendor"
    },
    {
      "key": "region",
      "label": "地区",
      "width": "58px"
    },
    {
      "key": "tier",
      "label": "定位",
      "width": "92px"
    },
    {
      "key": "m",
      "label": "代表型号",
      "width": "290px",
      "kind": "models",
      "series": "s"
    },
    {
      "key": "proto",
      "label": "空口协议",
      "width": "150px"
    },
    {
      "key": "fw",
      "label": "固件",
      "width": "90px"
    },
    {
      "key": "f",
      "label": "特点 / 在售状态",
      "kind": "feature",
      "warn": "w"
    },
    {
      "key": "u",
      "label": "官网",
      "width": "80px",
      "kind": "site"
    }
  ],
  "items": [
    {
      "v": "Futaba 双叶",
      "e": "Futaba / 双葉電子工業",
      "u": "https://www.rc.futaba.co.jp/",
      "region": "日本",
      "tier": "高端专业",
      "proto": [
        "FASSTest / T-FHSS / S-FHSS"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "T / 6PV / 4PM",
      "m": "T32MZ / T26SZ PRO / T16IZ SUPER / T10PX(R) / 6PV / 4PM Plus",
      "f": "行业老大哥，高端竞赛与工业遥控双线。空模 6~32 通道齐全，车模 10PX/6PV/4PM 在竞速漂移市场占主导；生态封闭但稳定、舵机陀螺仪配套完整，价格偏高。S.BUS/S.BUS2 总线即其引入。",
      "w": "注意：欧版部分型号不支持 FASST；futaba.com 实为美国站（含显示业务），RC 主站为 rc.futaba.co.jp。"
    },
    {
      "v": "Spektrum",
      "e": "Horizon Hobby 旗下",
      "u": "https://www.spektrumrc.com/",
      "region": "美国",
      "tier": "中端进阶",
      "proto": [
        "DSMX / DSMR / DSM2",
        "SLT"
      ],
      "fw": [
        "原厂封闭",
        "Android"
      ],
      "s": "iX / NX / DX",
      "m": "iX20 SE / iX14+ / NX10+ / NX8+ / NX7e+ / DX6e / DXS / SLT6",
      "f": "北美 BNF/RTF 套机事实标准，绑定 Horizon Hobby 整机生态；接收机便宜、入门销量大。高端 iX 系列用 Android 触屏（仍为封闭系统）。DSMX/DSM2 为 DSSS+FHSS，GUID 跳频 23 通道；车用 DSMR/DSMR+；入门 SLT6 用自家 SLT 协议，与 DSM 系列不互通。"
    },
    {
      "v": "JR Propo",
      "e": "Dee Force / 国西模型接续",
      "u": "https://www.jrpropo-jp.com/",
      "region": "日本",
      "tier": "高端专业",
      "proto": [
        "DMSS"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "ELITE / MATRIX / T",
      "m": "ELITE(28ch) / MATRIX 22 / T44 SE / T14x4 / T6 X4",
      "f": "传统高端品牌，原 JR 停产后由日本国西模型/Dee Force Aviation 接手重做产品线；主打盒式/枪式、CNC 金属摇杆、XBus 全数字总线。DMSS 为 DSSS+FHSS 双向遥测，与 Spektrum DSM 不兼容。",
      "w": "官方商店 deeforce.net 可下单；国内口碑尚在但销量远不如 Futaba。"
    },
    {
      "v": "Jeti Model",
      "e": "Jeti Model s.r.o.",
      "u": "https://www.jetimodel.com/",
      "region": "捷克",
      "tier": "高端专业",
      "proto": [
        "Duplex EX + 900M"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "DC / DS",
      "m": "DC-24 II / DS-24 II / DC-16 II / DS-12",
      "f": "欧洲高端精品，金属 CNC 机身、双频三冗余（2×2.4G + 1×900M）安全标杆，4096 分辨率霍尔摇杆，4\"/5\" 彩屏，蓝牙+Wi-Fi；面向大型固定翼/喷气/滑翔机，价格昂贵、生态小众但遥测传感器体系完善。"
    },
    {
      "v": "Graupner",
      "e": "GRAUPNER Technology GmbH",
      "u": "https://www.graupner.com/",
      "region": "德国",
      "tier": "已退出/库存",
      "proto": [
        "HoTT"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "mz / mc HoTT",
      "m": "mz-32 HoTT / mc-32EX HoTT / mz-16 HoTT",
      "f": "1930 年德国老牌，HoTT 遥测体系（接收机/传感器/电调/舵机）完整，2.4G FHSS、SUMD/CROSSFIRE 输出。2013/2019 两度破产，品牌 2026-11 回归德国科隆重建。",
      "w": "当前官网为品牌重启公告页，非在售商城；在售多为经销商库存，新接收机计划 2027 Q1 推出，旧型号慎选。"
    },
    {
      "v": "Multiplex",
      "e": "Multiplex Modellsport",
      "u": "https://www.multiplex-rc.de/",
      "region": "德国",
      "tier": "中端进阶",
      "proto": [
        "M-LINK"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "COCKPIT / Profi TX",
      "m": "COCKPIT SX M-LINK / Profi TX 9/12/16 / POWERBOX ATOM",
      "f": "德国传统品牌，以滑翔机/泡沫机套机与 M-LINK（FHSS 双向遥测）闻名；遥控器线收缩为 COCKPIT SX 中端与 Profi TX 高端，主力已转向 ELAPOR 泡沫机、ROXXY 动力、Hitec 舵机。与 Hitec 欧洲同属一家。"
    },
    {
      "v": "Hitec",
      "e": "Hitec RCD",
      "u": "https://www.hitecrcd.com/",
      "region": "美国",
      "tier": "已退出/库存",
      "proto": [
        "AFHSS"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "Aurora / Flash",
      "m": "Aurora 9X / Flash 8 / Flash 7",
      "f": "曾以 Aurora 9X（双处理器、5.1\" 触屏、AFHSS 2.4G 双向遥测）闻名，2020 年前后退出遥控器整机业务，官网现仅舵机/充电器。老接收机玩家只能二手市场采购。"
    },
    {
      "v": "ImmersionRC",
      "e": "Ghost / GHST 链路",
      "u": "https://www.immersionrc.com/",
      "region": "瑞士",
      "tier": "高端专业",
      "proto": [
        "GHST"
      ],
      "fw": [
        "EdgeTX / OpenTX"
      ],
      "s": "Ghost 模块",
      "m": "Ghost 2.4GHz JR 模块式高频头",
      "f": "非整机厂，FPV 竞速长距离链路：Chirp Spread Spectrum + 自适应 FHSS，222Hz 帧率、约 4ms 延迟；需搭配 OpenTX/EdgeTX 遥控器（Taranis、RadioMaster 等）使用。是\"Ghost\"协议来源，常与 ELRS/CRSF 对比。"
    },
    {
      "v": "FrSky 睿思凯",
      "e": "FrSky",
      "u": "https://www.frsky-rc.com/",
      "region": "中国",
      "tier": "中端进阶",
      "proto": [
        "ACCESS / ACCST / TD / TW"
      ],
      "fw": [
        "ETHOS",
        "EdgeTX / OpenTX"
      ],
      "s": "TANDEM / TWIN / Taranis / Horus",
      "m": "X20 PRO AW / X20RS / X18 / X14 / Q X7 / X9D Plus / X10 / X12S",
      "f": "开源生态先行者，ACCST/ACCESS 曾定义多协议格局；现主推 ETHOS 系统与 Tandem 双频段（900M+2.4G）远程链路，最高 50–100km。产品线从入门 OpenTX 到旗舰 X20 Pro AW 全覆盖，滑翔机/固定翼玩家基础深厚。",
      "w": "总部深圳，属中国厂商但走国际品牌路线；FPV 市场份额被 RadioMaster/Jumper 挤压。"
    },
    {
      "v": "RadioMaster",
      "e": "RadioMaster",
      "u": "https://www.radiomasterrc.com/",
      "region": "中国",
      "tier": "入门性价比",
      "proto": [
        "ELRS",
        "4IN1 多协议"
      ],
      "fw": [
        "EdgeTX / OpenTX"
      ],
      "s": "TX / Boxer / Zorro / Pocket",
      "m": "TX16S MK3 MAX / TX15 MAX / Boxer MAX / GX15 MAX / TX12 MKII / Zorro / Pocket / T8L",
      "f": "2019 年深圳成立的新锐，高性价比 + EdgeTX 开源 + ELRS；TX16S 是 FPV 圈销量标杆，价格 $35–350 全覆盖。内置 4IN1 多协议可兼容 FlySky/FrSky/Spektrum/Futaba 等数十种协议，Gemini-X 双频 ELRS，配件接收机生态丰富。"
    },
    {
      "v": "Jumper",
      "e": "Jumper RC",
      "u": "https://jumper-rc.com/",
      "region": "中国",
      "tier": "入门性价比",
      "proto": [
        "ELRS",
        "4IN1 多协议"
      ],
      "fw": [
        "EdgeTX / OpenTX"
      ],
      "s": "T / T-Lite",
      "m": "T15 PRO / T18 / T22 Duo / T14 / T12 Max / T-Lite V2 / Bumblebee",
      "f": "与 RadioMaster 类似的开源性价比阵营，定位\"最低价开源硬件\"；T-Lite 是最便宜手柄控之一，T15 PRO 为高端主力（CNC 摇杆、3.5\" 触屏、ELRS 1W）。JP4IN1 支持 50+ 协议，产品线较杂，适合入门与 DIY。"
    },
    {
      "v": "FlySky 富斯",
      "e": "FlySky / 深圳市富斯科技",
      "u": "https://www.flysky-cn.com/",
      "region": "中国",
      "tier": "中端进阶",
      "proto": [
        "AFHDS / AFHDS2A / AFHDS3"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "Paladin / FS / Noble",
      "m": "PL18 / PL18 Ultra / FS-i10 / FS-i6X / FS-i6S / NB4+ / NB4 Pro+",
      "f": "国内规模最大的遥控器自主品牌之一，兼做工业遥控与机器人控。PL18 为 18 通道旗舰（AFHDS3，3.5\" 触屏，<5ms 延时，>10km）；车模 NB4 用 LoRA 调制、3ms 延迟，与 Futaba 正面竞争。",
      "w": "AFHDS3 与 AFHDS2A/一代接收机不兼容，选型务必核对；英文站 flyskytech.com。"
    },
    {
      "v": "RadioLink 乐迪",
      "e": "RadioLink / 深圳乐迪电子",
      "u": "https://www.radiolink.com.cn/",
      "region": "中国",
      "tier": "中端进阶",
      "proto": [
        "DSSS / FHSS"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "AT / T / RC",
      "m": "AT10 II / AT9S Pro / T16D / T12D / T8FB / RC8X / RC6GS V3",
      "f": "国产航模/车模中坚，强项是\"遥控器+飞控+电调+接收机\"整套方案；AT9S/AT10 固定翼口碑好，价格约 Futaba 同级 1/3–1/5。采用自有 DSSS/FHSS 跳频（AT9 系列 DSSS&FHSS 16 信道、T 系列 FHSS 67 信道），不兼容富斯系接收机；AT9S Pro/T16D/T12D 支持外接 ELRS/CRSF 高频头（非内置）。车模 RC8X 对标中端枪控。"
    },
    {
      "v": "SIYI 思翼",
      "e": "SIYI Technology",
      "u": "https://siyi.biz/",
      "region": "中国",
      "tier": "行业应用",
      "proto": [
        "私有数传 / 图传"
      ],
      "fw": [
        "原厂封闭",
        "Android"
      ],
      "s": "MK / HM",
      "m": "MK32 / MK32E / MK15 植保版 / HM30",
      "f": "面向农业无人机、商用/行业无人机、无人车船的\"遥控+高清图传+数传+安卓地面站\"一体化，非传统 RC 跳频协议。MK32 为 7\" 安卓地面站（10 小时续航、5G 数传+图传、S.Bus 16ch 输出），单价数千至上万元，走 B2B。"
    },
    {
      "v": "Walkera 华科尔",
      "e": "Walkera / 广州华科尔",
      "u": "https://www.walkera.com/",
      "region": "中国",
      "tier": "已退出/库存",
      "proto": [
        "DEVO"
      ],
      "fw": [
        "开源刷机"
      ],
      "s": "DEVO",
      "m": "DEVO 10 / DEVO 7 / DEVO 8S / DEVO 12",
      "f": "老牌国产航模厂，靠\"直升机+DEVO 遥控器\"套机起家，DEVO 10/7 曾风靡入门圈（DSSS 2.4G、自动 ID 绑定、USB 升级）。近年重心转向无人机整机/云台，遥控器已边缘化；DIY 玩家多用 Deviation 开源固件刷机改造。"
    },
    {
      "v": "Turnigy / HobbyKing",
      "e": "HobbyKing 自有品牌",
      "u": "https://www.hobbyking.com/",
      "region": "中国香港",
      "tier": "入门性价比",
      "proto": [
        "AFHDS / AFHDS2A / AFHDS3",
        "ACCESS / ACCST / TD / TW"
      ],
      "fw": [
        "原厂封闭",
        "ETHOS",
        "开源刷机"
      ],
      "s": "Turnigy",
      "m": "Evolution Pro / TGY-i6/i6S/i10 / T6A-V2 / TWIN X14",
      "f": "跨境电商自有品牌（贴牌/ODM），无独立官网。9X/9XR 曾是开源改装经典（er9x 固件）；现主力为低价 AFHDS 2A 入门控（TGY-i6/i6S/i10 即富斯贴牌）；另有与 FrSky 合作的 TWIN X14（HobbyKing 橙色独占版，TWIN 双 2.4G + ACCST D16/ACCESS 兼容，跑 ETHOS）。"
    },
    {
      "v": "Microzone 迈科",
      "e": "Microzone / 深圳奥拓斯",
      "u": "",
      "region": "中国",
      "tier": "入门性价比",
      "proto": [
        "FHSS (S-FHSS)"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "MC",
      "m": "MC6 / MC7",
      "f": "低价 6/7 通道入门遥控器，社区常提，几十至百元级；使用自有 FHSS(S-FHSS) 制式（MC6C 协议），非富斯制式，接收机不可混用；主要面向玩具级与入门固定翼，生态与售后较弱。",
      "w": "未找到可核验的独立官网，建议通过电商渠道搜索\"Microzone MC6\"。"
    },
    {
      "v": "iFlight 翼飞",
      "e": "iFlight",
      "u": "https://www.iflight-rc.com/",
      "region": "中国",
      "tier": "中端进阶",
      "proto": [
        "ELRS"
      ],
      "fw": [
        "EdgeTX / OpenTX"
      ],
      "s": "Commando",
      "m": "Commando 8 / Commando 14",
      "f": "以 FPV 穿越机整机闻名，兼营遥控器；Commando 系列仅内置 ELRS 射频（不支持 4IN1 多协议），主打 FPV 玩家一站式配套。"
    }
  ]
};
