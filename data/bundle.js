// 由 _tools/build.js 从 JSON 数据源自动生成，请勿手工编辑
window.QDATA = window.QDATA || {};
window.QCATALOG = [
  {
    "id": "mcu_cn",
    "title": "国产 MCU / SoC 厂商",
    "icon": "🇨🇳",
    "desc": "中国大陆厂商，覆盖 Cortex-M/A、RISC-V、Xtensa、自研核的 MCU、无线 SoC、车规 SoC 与 CPU IP",
    "facets": [
      "类型",
      "内核",
      "射频"
    ],
    "note": "台湾地区企业统一标注为\"中国台湾\"；\"发布存疑\"表示参数已挂出但渠道难拿货"
  },
  {
    "id": "mcu_global",
    "title": "境外 MCU / SoC 厂商",
    "icon": "🌍",
    "desc": "中国大陆以外主要厂商（含中国台湾地区企业），覆盖 Cortex-M/A、Neoverse、RISC-V 与自研核",
    "facets": [
      "类型",
      "内核",
      "射频",
      "地区"
    ],
    "note": "含 Semtech LoRa、Silicon Labs Si4463 等纯射频收发器（无 CPU 核）"
  },
  {
    "id": "rc_tx",
    "title": "航模遥控器厂商",
    "icon": "🎮",
    "desc": "国内外 RC 发射机厂商，按地区 / 定位 / 空口协议 / 固件生态筛选，含在售状态与官网",
    "facets": [
      "地区",
      "定位",
      "空口协议",
      "固件生态"
    ],
    "note": "SBUS/CRSF/PPM 是输出总线协议而非空口协议；Graupner/Hitec/Walkera 属库存或退出状态"
  }
];
window.QDATA["mcu_cn"] = {
  "title": "国产 MCU / SoC 厂商",
  "desc": "中国大陆厂商，覆盖 Cortex-M/A、RISC-V、Xtensa、自研核的 MCU、无线 SoC、车规 SoC 与 CPU IP",
  "icon": "🇨🇳",
  "facets": [
    {
      "key": "t",
      "label": "类型",
      "values": [
        "通用MCU",
        "车规MCU",
        "RISC-V MCU",
        "无线SoC",
        "音频/穿戴SoC",
        "应用处理器",
        "AI视觉SoC",
        "车规SoC",
        "CPU IP"
      ]
    },
    {
      "key": "c",
      "label": "内核",
      "values": [
        "M0/M0+",
        "M3",
        "M4",
        "M7",
        "M23/M33",
        "A7/A53",
        "A53",
        "A55",
        "A76",
        "RISC-V",
        "Xtensa",
        "Star-MC1",
        "自研核",
        "无核/射频收发"
      ]
    },
    {
      "key": "r",
      "label": "射频",
      "values": [
        "无",
        "Wi-Fi",
        "蓝牙",
        "Zigbee/Thread",
        "2.4G私有",
        "蜂窝",
        "LoRa/Sub-GHz"
      ]
    }
  ],
  "searchKeys": [
    "v",
    "e",
    "s",
    "m",
    "f"
  ],
  "items": [
    {
      "v": "兆易创新",
      "e": "GigaDevice",
      "u": "https://www.gd32mcu.com/",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M3",
        "M4",
        "M7",
        "M23/M33"
      ],
      "r": [
        "无"
      ],
      "s": "GD32",
      "m": "GD32F103 / F303 / E230 / E503 / H78D / A5(车规)",
      "f": "国产 MCU 出货龙头，85+ 系列 800+ 款；与 STM32 引脚兼容，资料与生态最全；另有 GD32V RISC-V 产品线。"
    },
    {
      "v": "普冉半导体",
      "e": "Puya / 688766",
      "u": "https://www.puyasemi.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+",
        "M4"
      ],
      "r": [
        "无"
      ],
      "s": "PY32",
      "m": "PY32F002A / F003 / F030 / F072 / F403 / E407(M4)",
      "f": "Flash/EEPROM 起家，MCU 走极致性价比；超值系列 M0+ 32MHz、SOP8/QFN20 小封装，主打电子烟、数码显示、8 位替代。"
    },
    {
      "v": "雅特力",
      "e": "Artery",
      "u": "https://www.arterychip.com/cn/index.jsp",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M4",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "AT32",
      "m": "AT32F403A / F423 / F435 / L021 / A423(车规) / M412",
      "f": "主频最高 240MHz，自研 sLib 安全库；AEC-Q100 / ISO 26262 / IEC 61508 认证；电机与车规产品线完整。"
    },
    {
      "v": "灵动微",
      "e": "MindMotion",
      "u": "https://www.mindmotion.com.cn",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M3",
        "M0/M0+",
        "Star-MC1"
      ],
      "r": [
        "无"
      ],
      "s": "MM32",
      "m": "MM32F3270 / F5330 / L0130 / SPIN / H5480",
      "f": "1.8–5.5V 宽压，主力 M3/M0+ 走量，电机与车规齐全；同时获 KEIL/IAR/SEGGER 官方支持。",
      "w": "MM32H5480（Star-MC1/300MHz）官网挂着、拿过奖，但渠道难寻，按\"发布存疑\"看待。"
    },
    {
      "v": "小华半导体",
      "e": "XHSC / 原华大 MCU",
      "u": "https://www.xhsc.com.cn",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M4",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "HC32",
      "m": "HC32F460 / F4A0 / L072 / M140 / A4A0(车规)",
      "f": "中国电子（CEC）旗下；F460 为 168MHz/512KB；L 系列深睡 1.2μA，超低功耗见长。"
    },
    {
      "v": "极海半导体",
      "e": "Geehy",
      "u": "https://www.geehy.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M3",
        "M4",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "APM32 / G32",
      "m": "APM32F103 / F407 / F427 / G32R501 / A407(车规)",
      "f": "纳思达旗下；55nm 工艺，集成国密算法；G32R5 实时控制 200MHz；车规覆盖 ASIL-B~D。"
    },
    {
      "v": "国民技术",
      "e": "Nations / NSING",
      "u": "https://www.nationstech.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M4",
        "M7",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "N32",
      "m": "N32G430 / H487 / L406 / A455(车规) / H787(双核)",
      "f": "集成 SM2/3/4 国密硬件加速，车规 ASIL-D 流程认证；安全芯片与 MCU 双主线。",
      "w": "N32H78x/H787（M7+M4 双核 600MHz）官宣 2025-07 量产，但市面难拿货，按\"发布存疑\"看待。"
    },
    {
      "v": "中颖电子",
      "e": "SinoWealth",
      "u": "https://www.sinowealth.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M3",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "SH32 / SH30",
      "m": "SH32F9803 / F9001 / SH30F / SH4225(车规)",
      "f": "主打家电、电机、电表；SH4225 车规 M3 用于车载 BLDC/PMSM；另有 1T 8051 系列（SH79F）。"
    },
    {
      "v": "复旦微电子",
      "e": "FMSH",
      "u": "https://www.fmsh.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "FM33",
      "m": "FM33A0xx / LG0xx / LE0xx / LC",
      "f": "智能电表 MCU 国内份额领先；集成 LCD 驱动、温补 RTC、AES；1.8–5.5V 低功耗，另有 FPGA 产品线。"
    },
    {
      "v": "芯海科技",
      "e": "Chipsea",
      "u": "https://www.chipsea.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "CS32",
      "m": "CS32F03x / A01x / L010 / G02x / F116Q(车规)",
      "f": "\"全信号链\"定位，高精度 ADC / 模拟前端优势明显；Type-C PD、快充协议与车规 MCU 齐全。"
    },
    {
      "v": "士兰微",
      "e": "Silan",
      "u": "https://www.silan.com.cn",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "SC32F",
      "m": "SC32F5616 / F5432 / F58128(双核) / F68160",
      "f": "IDM 模式，MCU 与 IPM 功率器件配套；增强 PWM/ADC，主攻白电、电机、数字电源。"
    },
    {
      "v": "中微半导",
      "e": "CMS / 688380",
      "u": "http://www.mcu.com.cn",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M4",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "BAT32 / CMS32",
      "m": "BAT32A459(车规 M4F) / A259 / CMS32F159 / M6610",
      "f": "电机 FOC 与白电见长；BAT32A459 为 M4F 80MHz/512KB、CAN-FD、ASIL-B。"
    },
    {
      "v": "沁恒微电子",
      "e": "WCH",
      "u": "https://www.wch.cn",
      "t": [
        "通用MCU",
        "RISC-V MCU"
      ],
      "c": [
        "M3",
        "RISC-V"
      ],
      "r": [
        "蓝牙"
      ],
      "s": "CH32F / CH32V / CH58x",
      "m": "CH32F103(M3) / CH32V103 / V203 / V303 / CH582(BLE)",
      "f": "自研青稞 RISC-V 内核 + 专业接口 IP（USB/以太网/蓝牙）；M3 仅 CH32F 系列，主力已转向 RISC-V。"
    },
    {
      "v": "杰发科技",
      "e": "AutoChips / 四维图新",
      "u": "https://www.autochips.com",
      "t": [
        "车规MCU"
      ],
      "c": [
        "M4",
        "M3",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "AC78xx",
      "m": "AC7801 / AC7811 / AC7840x / AC7870",
      "f": "专注车规 MCU，累计出货破亿颗；支持 AUTOSAR MCAL，ASIL-B/D，车身控制、BMS、OBC 等。"
    },
    {
      "v": "比亚迪半导体",
      "e": "BYD Semi",
      "u": "https://www.bydmicro.com",
      "t": [
        "车规MCU"
      ],
      "c": [
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "BF / BS",
      "m": "BF7807AMXX / BF7707AMXX / BF7905AMXX",
      "f": "32 位 M0+ 工业/家电三合一 MCU，128KB Flash；车规 MCU 以自用为主，另有 8 位 8051 系列。"
    },
    {
      "v": "航顺芯片",
      "e": "HK / Hangsun",
      "u": "http://www.hsxp-hk.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M4",
        "M3",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "HK32",
      "m": "HK32F103 / F030 / F39A / A040(车规)",
      "f": "型号丰富、性价比高；经济型/主流型/高性能/车规齐全，ISO 26262 ASIL-D 流程认证。"
    },
    {
      "v": "赛元微",
      "e": "SOCMCU / 688381",
      "u": "http://www.socmcu.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "SC / SH",
      "m": "SC92F / SC95F(1T 8051) / SC32F(M0+)",
      "f": "深圳厂商，1T 8051 内核 MCU 走量极大（家电、小家电、显示面板），近年补 M0+ 32 位线；性价比高、抗干扰强。",
      "w": "官网域名 socmcu.com 未在本次 curl 中核验，如打不开可搜索\"赛元微\"进入。"
    },
    {
      "v": "中科芯",
      "e": "CETC 58",
      "u": "https://www.cetc58.com",
      "t": [
        "通用MCU",
        "车规MCU"
      ],
      "c": [
        "M4",
        "M3",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "CKS / CKS32",
      "m": "CKS32F103 / CKS32F4xx / CKS32L0xx",
      "f": "中国电子科技集团第 58 所，老牌军工/工业 MCU 供应商，CIS 数字 IC 设计中心，产品线覆盖 M0/M3/M4 与车规。",
      "w": "官网域名 cetc58.com 未在本次 curl 中核验，如打不开可搜索\"中科芯 CKS32\"进入。"
    },
    {
      "v": "芯邦科技",
      "e": "Chipsbank",
      "u": "https://www.chipsbank.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "CBM / CBC",
      "m": "CBM2199 / CBM2210 / CBC32 系列",
      "f": "U 盘/读卡器控制芯片起家，市占率领先；延伸至 MCU 与触控芯片，主攻消费电子与存储控制。",
      "w": "官网域名 chipsbank.com 未在本次 curl 中核验，如打不开可搜索\"芯邦科技\"进入。"
    },
    {
      "v": "云途半导体",
      "e": "YTMicro",
      "u": "http://www.ytmicro.com",
      "t": [
        "车规MCU"
      ],
      "c": [
        "M7",
        "M23/M33",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "YTM32",
      "m": "YTM32B1L(M0+) / B1M(M33) / B1H(M7锁步) / Z1M",
      "f": "专注高端车规控制 MCU/HPU，团队来自国际一线车规厂；AEC-Q100 G1 + ISO 26262（B1H 达 ASIL-D），自研 AUTOSAR MCAL，2026 年单月出货破 600 万颗。"
    },
    {
      "v": "国芯科技",
      "e": "C*Core / 688262",
      "u": "https://www.china-core.com",
      "t": [
        "车规MCU",
        "CPU IP"
      ],
      "c": [
        "M0/M0+",
        "自研核",
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "CCFC / CCR / CCM",
      "m": "CCFC2010/3007/3012PT(车规) / CCR7002 / CCR4001S / CCM3310S",
      "f": "自研 C*Core 内核（兼容 PowerPC）+ RISC-V；车规域控 CCFC3012 对标 Infineon TC399、ASIL-D；CCR7002 为四核 RISC-V + 0.3TOPS NPU 的 AI MCU（与赛昉共研）。"
    },
    {
      "v": "华润微",
      "e": "China Resources Micro",
      "u": "https://www.crmicro.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+",
        "M3",
        "M4"
      ],
      "r": [
        "无"
      ],
      "s": "CDC / CSC",
      "m": "CDC32F / CS32F / CSC32F 系列",
      "f": "IDM 模式，MCU 与功率器件（MOSFET/IGBT）配套供货；主攻家电、电机、电源与工业控制。",
      "w": "官网域名 crmicro.com 未在本次 curl 中核验，如打不开可搜索\"华润微电子\"进入。"
    },
    {
      "v": "峰岹科技",
      "e": "Fortior Tech / 688279",
      "u": "https://fortiortech.com",
      "t": [
        "通用MCU",
        "车规MCU"
      ],
      "c": [
        "自研核"
      ],
      "r": [
        "无"
      ],
      "s": "FU / FT",
      "m": "FU7512/64/65/74Q1(车规) / FT32F 系列",
      "f": "电机驱动专用 SoC 头部厂商，自研电机控制专用 IP 内核 + ME 双核架构，硬件固化 FOC；FU75 车规系列 AEC-Q100 G1，单芯片集成预驱/运放/电源，覆盖车载风扇、水泵、座椅等。"
    },
    {
      "v": "凌鸥创芯",
      "e": "LKS MCU",
      "u": "https://www.lksmcu.com",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "LKS32MC",
      "m": "LKS32MC03x / 05x / 08x / 09x / 45x",
      "f": "电控专用 MCU，96MHz Cortex-M0 + 自研电机控制 DSP（FOC 电流环 1.2μs），集成 PGA/ADC/运放/预驱，主打 BLDC/PMSM、电动工具、家电与伺服。"
    },
    {
      "v": "曦华科技",
      "e": "Xihua Tech",
      "u": "https://www.xihuatech.com",
      "t": [
        "车规MCU"
      ],
      "c": [
        "M4",
        "M0/M0+"
      ],
      "r": [
        "无"
      ],
      "s": "XH7 / XH6",
      "m": "XH7 系列 / XH6 系列",
      "f": "车规 MCU 与触控/显示驱动厂商，产品覆盖车身控制、智能座舱交互，符合 AEC-Q100 与 ISO 26262 流程。",
      "w": "官网域名 xihuatech.com 未在本次 curl 中核验，如打不开可搜索\"曦华科技\"进入。"
    },
    {
      "v": "芯旺微电子",
      "e": "ChipON",
      "u": "https://www.chipon-ic.com",
      "t": [
        "车规MCU",
        "通用MCU"
      ],
      "c": [
        "自研核"
      ],
      "r": [
        "无"
      ],
      "s": "KF32 / KF8",
      "m": "KF32A136 / A146 / A156 / F350 / L530",
      "f": "自研 KungFu32/KungFu64 内核（非 Arm、非 RISC-V），软硬全栈自主；车规 MCU 已在几十款品牌车型量产，ASIL-D 流程认证。"
    },
    {
      "v": "博流智能",
      "e": "Bouffalo Lab",
      "u": "https://www.bouffalolab.com",
      "t": [
        "无线SoC"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "Wi-Fi",
        "蓝牙",
        "Zigbee/Thread"
      ],
      "s": "BL 系列",
      "m": "BL602 / BL604 / BL702 / BL706 / BL606P(四模双核)",
      "f": "2019 年量产首颗低功耗 Wi-Fi，2020 年推出业界首颗 RISC-V Wi-Fi+BLE 二合一；支持 Matter，接入 AliOS/OpenHarmony 生态。"
    },
    {
      "v": "赛昉科技",
      "e": "StarFive",
      "u": "http://www.starfivetech.com/",
      "t": [
        "应用处理器",
        "RISC-V MCU"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "昉·惊鸿 / 昉·天枢",
      "m": "JH7110(四核 A55 级) / JH-B100(BMC) / CF3310 / CF5010",
      "f": "JH7110 为全球首款量产高性能 RISC-V 应用处理器（28nm/1.5GHz，支持 Linux）；自研 CPU IP + NoC，VisionFive 开发板生态。"
    },
    {
      "v": "平头哥",
      "e": "T-Head / 阿里",
      "u": "https://occ.t-head.cn",
      "t": [
        "CPU IP"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "玄铁 XuanTie",
      "m": "C906 / C908 / C910 / C920 / C950 / E902 / E906 / R908",
      "f": "国内 RISC-V IP 核心供应商，累计授权芯片出货超 45 亿颗；C 系列应用处理、E 系列 MCU、R 系列实时；出售 IP 授权，非成品 MCU。"
    },
    {
      "v": "奕斯伟计算",
      "e": "ESWIN Computing",
      "u": "https://www.eswincomputing.com",
      "t": [
        "CPU IP"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "玄灵 / 玄衍",
      "m": "S500 / S500A / E330 / R500A / R520A",
      "f": "RISC-V IP 厂商，32/64 位内核覆盖 MCU 到应用处理；R500A 为全球首个通过 ASIL-B 认证的 RISC-V 内核，R520A 达 ASIL-D。"
    },
    {
      "v": "芯来科技",
      "e": "Nuclei",
      "u": "https://www.nucleisys.com",
      "t": [
        "CPU IP"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "N / NA / UX",
      "m": "N200/N300(对标 M3/M4/M33) / N600/N900 / NA300(车规 ASIL-B/D) / UX900(对标 A53)",
      "f": "国内 RISC-V CPU IP 授权量领先（100+ 客户），翱捷 Wi-Fi 6、多个 MCU 厂商均用其核；NMSIS 库兼容 CMSIS，迁移成本低；NA300 为车规核。"
    },
    {
      "v": "中科昊芯",
      "e": "Haawking",
      "u": "https://haawking.cn/",
      "t": [
        "通用MCU",
        "CPU IP"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "HX2000 (DSC)",
      "m": "HXS320F28027/049C/035 / F28379D / F280039C",
      "f": "自研 H28x 内核的 32 位 RISC-V DSP（DSC），对标 TI C2000，主频 120–280MHz、带 FPU/CLA/TMU/CLB；主打电机 FOC、光伏逆变、数字电源，已获 AEC-Q100 车规认证。"
    },
    {
      "v": "算能",
      "e": "SOPHGO",
      "u": "https://www.sophgo.com",
      "t": [
        "应用处理器",
        "CPU IP"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "SG / CV",
      "m": "SG2042(64核 RISC-V) / SG2380 / CV18xx",
      "f": "原比特大陆 AI 芯片团队；SG2042 为全球首款 64 核 RISC-V 服务器级处理器，SG2380 面向边缘/桌面；CV 系列为 RISC-V AI 视觉 SoC。"
    },
    {
      "v": "进迭时空",
      "e": "SpacemiT",
      "u": "https://www.spacemit.com",
      "t": [
        "应用处理器"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "K1 / K2",
      "m": "K1(8核 RISC-V) / K2",
      "f": "高性能 RISC-V 应用处理器，K1 为 8 核 64 位 RISC-V、支持 Linux，面向 AI PC、边缘计算与机器人；配套 RISC-V 软件生态。"
    },
    {
      "v": "乐鑫科技",
      "e": "Espressif / 688018",
      "u": "https://www.espressif.com",
      "t": [
        "无线SoC"
      ],
      "c": [
        "RISC-V",
        "Xtensa"
      ],
      "r": [
        "Wi-Fi",
        "蓝牙"
      ],
      "s": "ESP32 / ESP8266",
      "m": "ESP32(Xtensa 双核) / S3 / C3 / C6 / P4 / E22",
      "f": "全球 Wi-Fi MCU 出货第一，累计出货超 10 亿颗；自研 RISC-V 内核，C/P 系列已全面转向 RISC-V；开发者生态极强。"
    },
    {
      "v": "泰凌微电子",
      "e": "Telink / 688591",
      "u": "https://www.telink-semi.cn",
      "t": [
        "无线SoC"
      ],
      "c": [
        "RISC-V",
        "自研核"
      ],
      "r": [
        "蓝牙",
        "Zigbee/Thread",
        "2.4G私有",
        "Wi-Fi"
      ],
      "s": "TLSR / TL / TC",
      "m": "TLSR825x / TLSR951x / TL721x / TL323x / TC321x",
      "f": "无线 IoT SoC 产品最全之一：BLE/经典蓝牙/蓝牙 Mesh/Zigbee/Thread/Matter/Wi-Fi 6/2.4G 私有；主攻键鼠遥控、电子价签、无线音频。"
    },
    {
      "v": "恒玄科技",
      "e": "Bestechnic / 688608",
      "u": "https://www.bestechnic.com",
      "t": [
        "音频/穿戴SoC",
        "无线SoC"
      ],
      "c": [
        "M4",
        "Star-MC1"
      ],
      "r": [
        "蓝牙",
        "Wi-Fi"
      ],
      "s": "BES",
      "m": "BES2300 / BES2700 / BES2800BP / BES2800HP",
      "f": "超低功耗无线计算 SoC 龙头；BES2800 为 6nm，双核 M55 + 双核 Star-MC1 + 自研 NPU，用于智能手表/AI 眼镜（小米 AI 眼镜 Pro 等）。"
    },
    {
      "v": "中科蓝讯",
      "e": "Bluetrum / 688332",
      "u": "https://www.bluetrum.com",
      "t": [
        "音频/穿戴SoC",
        "无线SoC"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "蓝牙"
      ],
      "s": "AB / BT",
      "m": "AB57 系列 / AB561X / AB573X / BT8922",
      "f": "自成立即采用 RISC-V，蓝牙音频芯片累计出货超 1 亿颗；全集成射频/编解码/电源管理，主攻 TWS、开放式耳机、蓝牙音箱。"
    },
    {
      "v": "杰理科技",
      "e": "Zhuhai Jieli",
      "u": "https://www.zh-jieli.com",
      "t": [
        "音频/穿戴SoC",
        "无线SoC"
      ],
      "c": [
        "自研核"
      ],
      "r": [
        "蓝牙"
      ],
      "s": "AC / AD",
      "m": "AC693N / AC695N / AC697N / AD698N",
      "f": "蓝牙音频 SoC 国产出货最大系列之一；AC69 全集成射频/基带/DSP/PMU，外围极简 BOM 低，主打耳机与音箱。"
    },
    {
      "v": "炬芯科技",
      "e": "Actions / 688049",
      "u": "https://www.actions-semi.com",
      "t": [
        "音频/穿戴SoC",
        "无线SoC"
      ],
      "c": [
        "自研核"
      ],
      "r": [
        "蓝牙"
      ],
      "s": "ATS",
      "m": "ATS2935 / ATS288X / ATS2835P / ATS3085 / ATS3089",
      "f": "CK802 自研核 + CEVA DSP；蓝牙 6.0 / LE Audio / Auracast；主攻蓝牙音箱、智能手表、无线麦克风、端侧 AI 处理器。"
    },
    {
      "v": "思澈科技",
      "e": "SiFli",
      "u": "https://www.sifli.com",
      "t": [
        "音频/穿戴SoC",
        "无线SoC"
      ],
      "c": [
        "RISC-V",
        "M4"
      ],
      "r": [
        "蓝牙"
      ],
      "s": "SF32",
      "m": "SF32LB52x / SF32LB55x",
      "f": "超低功耗蓝牙 MCU/SoC，主打智能穿戴、人机交互与图形显示；团队芯片累计出货超 10 亿颗。"
    },
    {
      "v": "翱捷科技",
      "e": "ASR / 688220",
      "u": "https://www.asrmicro.com",
      "t": [
        "无线SoC"
      ],
      "c": [
        "RISC-V",
        "M4"
      ],
      "r": [
        "蜂窝",
        "Wi-Fi",
        "蓝牙"
      ],
      "s": "ASR",
      "m": "ASR595X / ASR160x / ASR39xx",
      "f": "蜂窝基带起家（4G/5G/Cat.1），Wi-Fi 6 芯片集成芯来 RISC-V N300；与阿里合作在 5G/NB-IoT 集成玄铁 IP。"
    },
    {
      "v": "嘉德兴电子",
      "e": "Godsend",
      "u": "https://www.szgodsend.com",
      "t": [
        "无线SoC"
      ],
      "c": [
        "无核/射频收发"
      ],
      "r": [
        "LoRa/Sub-GHz"
      ],
      "s": "QX / Sub-1G",
      "m": "QX403(直替 Si4463) / QX 系列",
      "f": "深圳厂商（2010 年成立），Sub-1G/NFC/电机驱动芯片；QX403 对 Silicon Labs Si4463 做 Pin-to-Pin + 寄存器兼容，119–1050MHz、-126dBm、+20dBm，休眠 30nA，硬件 AES/CRC/FEC；FSK/OOK 调制（非 LoRa），主打三表集抄、安防遥控、工业传感国产替代，价格较进口低 50–60%。"
    },
    {
      "v": "博通集成",
      "e": "Beken / 603068",
      "u": "https://www.beken.cn",
      "t": [
        "无线SoC"
      ],
      "c": [
        "M4"
      ],
      "r": [
        "Wi-Fi",
        "蓝牙",
        "2.4G私有"
      ],
      "s": "BK / BEKEN",
      "m": "BK7231 / BK7236 / BK3432 / BK2461",
      "f": "Wi-Fi/BT/2.4G 无线 SoC 老牌厂商，BK723x 系列广泛用于智能照明、插座、小家电；性价比高、资料开源。",
      "w": "官网域名 beken.cn 未在本次 curl 中核验，如打不开可搜索\"博通集成\"进入。"
    },
    {
      "v": "联盛德",
      "e": "Winner Micro",
      "u": "https://www.winnermicro.com",
      "t": [
        "无线SoC"
      ],
      "c": [
        "M4"
      ],
      "r": [
        "Wi-Fi",
        "蓝牙"
      ],
      "s": "W / H",
      "m": "W600 / W601 / W800 / W801",
      "f": "IoT Wi-Fi SoC 厂商，W600/W800 集成 Cortex-M4 + Wi-Fi + BLE，支持 RTOS 与阿里云/腾讯云，主攻智能家电与物联网模组。"
    },
    {
      "v": "全志科技",
      "e": "Allwinner / 300458",
      "u": "https://www.allwinnertech.com",
      "t": [
        "应用处理器",
        "AI视觉SoC"
      ],
      "c": [
        "A7/A53",
        "A55",
        "A76"
      ],
      "r": [
        "无"
      ],
      "s": "T / R / V / MR",
      "m": "T113-i(双A7) / T527(8×A55) / T736(A76+A55) / V85x / MR153",
      "f": "应用处理器 + RISC-V 实时核异构（T527 含 E906）；D1 搭载玄铁 C906 已大批量；主攻工业、车载、机器人、智能视觉。"
    },
    {
      "v": "瑞芯微",
      "e": "Rockchip / 603893",
      "u": "https://www.rock-chips.com",
      "t": [
        "应用处理器",
        "AI视觉SoC"
      ],
      "c": [
        "A53",
        "A55",
        "A76"
      ],
      "r": [
        "无"
      ],
      "s": "RK / RV",
      "m": "RK3588(4×A76+4×A55) / RK3576 / RK3568 / RV1126B / RV1106",
      "f": "AIoT 应用处理器龙头；RK3588 支持 8K 解码、6TOPS NPU；RV 系列为 AI 视觉处理器，Android/Linux SDK 完善。"
    },
    {
      "v": "晶晨半导体",
      "e": "Amlogic / 688099",
      "u": "https://www.amlogic.com",
      "t": [
        "应用处理器",
        "AI视觉SoC"
      ],
      "c": [
        "A53",
        "A73",
        "A76"
      ],
      "r": [
        "无"
      ],
      "s": "S / A / T / C",
      "m": "S905X5 / S928X(A76+A55) / A311D(5TOPS) / C308X(4TOPS) / T962X3",
      "f": "智能机顶盒/电视 SoC 全球领先；S928X 为首颗 8K UHD STB SoC；近年发力智能影像与车载。"
    },
    {
      "v": "星宸科技",
      "e": "SigmaStar / 301536",
      "u": "https://www.sigmastar.com.cn",
      "t": [
        "AI视觉SoC"
      ],
      "c": [
        "A7/A53"
      ],
      "r": [
        "无"
      ],
      "s": "SSC",
      "m": "SSC338Q / SSC30KQ / SSC37E / SSC8836",
      "f": "原联发科视讯团队拆分，IPC/视觉 SoC 出货领先；内置自研 ISP + NPU，主攻摄像头、智能门禁、车载视觉。"
    },
    {
      "v": "富瀚微",
      "e": "Fullhan / 300613",
      "u": "https://www.fullhan.com",
      "t": [
        "AI视觉SoC"
      ],
      "c": [
        "A7/A53"
      ],
      "r": [
        "无"
      ],
      "s": "FH",
      "m": "FH8858V500 / FH8856 / FH8626 / FH8330E(车载)",
      "f": "视频监控 ISP/SoC 老牌厂商，海思视觉产品线的重要替代；4K AI ISP 网络摄像机 SoC、车载前装图像处理芯片。"
    },
    {
      "v": "北京君正",
      "e": "Ingenic / 300223",
      "u": "https://www.ingenic.com.cn",
      "t": [
        "AI视觉SoC",
        "应用处理器"
      ],
      "c": [
        "自研核",
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "T / X / 君正",
      "m": "T41 / T31 / X2600 / 智能座舱 RISC-V 芯片",
      "f": "XBurst 自研核起家，近年转 RISC-V；收购 ISSI 后布局车规存储；视觉 AIoT 与车规芯片双线，RISC-V 座舱芯片已通过 AEC-Q100。"
    },
    {
      "v": "国科微",
      "e": "GoKe / 300672",
      "u": "https://www.goke.com",
      "t": [
        "AI视觉SoC"
      ],
      "c": [
        "A7/A53"
      ],
      "r": [
        "无"
      ],
      "s": "GK",
      "m": "GK72xx / GK76xx",
      "f": "8K 超高清解码、智能视频监控与车载 AI 芯片；覆盖媒体显示、AI 视觉、端侧 AI、无线连接。"
    },
    {
      "v": "紫光展锐",
      "e": "UNISOC",
      "u": "https://www.unisoc.com",
      "t": [
        "应用处理器"
      ],
      "c": [
        "A53",
        "A55",
        "A76"
      ],
      "r": [
        "蜂窝"
      ],
      "s": "虎贲 / 春藤",
      "m": "虎贲 T7520 / T618 / UMS512 / 春藤 V510(5G)",
      "f": "国内手机基带与应用处理器双龙头之一，5G SoC 全覆盖；同时做 IoT/可穿戴平台。手机 SoC 一般不对小客户开放。"
    },
    {
      "v": "华为海思",
      "e": "HiSilicon",
      "u": "https://www.hisilicon.com",
      "t": [
        "应用处理器",
        "AI视觉SoC",
        "车规SoC"
      ],
      "c": [
        "A53",
        "A55",
        "A72",
        "A76"
      ],
      "r": [
        "无"
      ],
      "s": "麒麟 / 昇腾 / MDC",
      "m": "麒麟 9000S / 昇腾 310 / MDC 610 / 鸿鹄",
      "f": "Cortex-A 全栈自研平台，手机/AI/车载域控；受外部限制，通用对外供货与资料获取受限。"
    },
    {
      "v": "芯驰科技",
      "e": "SemiDrive",
      "u": "https://semidrive.com",
      "t": [
        "车规SoC"
      ],
      "c": [
        "A55",
        "R5"
      ],
      "r": [
        "无"
      ],
      "s": "X / V / G",
      "m": "X9SP(12×A55/100K DMIPS) / V9P(20TOPS) / G9(网关) / X10(4nm)",
      "f": "国内座舱芯片装机量本土第一（10 万以上车型），覆盖 50+ 车型；AEC-Q100 Grade2 + ISO 26262 ASIL-B，硬隔离安全岛。"
    },
    {
      "v": "黑芝麻智能",
      "e": "Black Sesame / 2533.HK",
      "u": "https://www.blacksesame.com.cn",
      "t": [
        "车规SoC"
      ],
      "c": [
        "A55"
      ],
      "r": [
        "无"
      ],
      "s": "华山 / 武当",
      "m": "华山 A1000(58TOPS) / A1000L / A2000X(1000TOPS) / 武当 C1296",
      "f": "自动驾驶与舱驾融合 SoC；A1000 已量产上车（吉利/领克/东风等），A2000 获 ASIL-D 产品认证，C1296 支持一芯多域。"
    },
    {
      "v": "地平线",
      "e": "Horizon Robotics / 9660.HK",
      "u": "https://www.horizon.cc",
      "t": [
        "车规SoC"
      ],
      "c": [
        "A53",
        "A55"
      ],
      "r": [
        "无"
      ],
      "s": "征程 / 旭日",
      "m": "征程 2 / 征程 3 / 征程 5(128TOPS) / 征程 6",
      "f": "自研 BPU 架构，自动驾驶计算方案；征程系列大规模量产上车，配套算法工具链与开发套件完善。"
    }
  ]
};
window.QDATA["mcu_global"] = {
  "title": "境外 MCU / SoC 厂商",
  "desc": "中国大陆以外主要厂商（含中国台湾地区企业），覆盖 Cortex-M/A、Neoverse、RISC-V 与自研核",
  "icon": "🌍",
  "facets": [
    {
      "key": "t",
      "label": "类型",
      "values": [
        "通用MCU",
        "车规MCU",
        "无线SoC",
        "音频/穿戴SoC",
        "应用处理器",
        "AI视觉SoC",
        "车规SoC",
        "FPGA+SoC",
        "CPU IP"
      ]
    },
    {
      "key": "c",
      "label": "内核",
      "values": [
        "M0/M0+",
        "M3",
        "M4",
        "M7",
        "M23/M33",
        "M55/M85",
        "A53",
        "A55",
        "A72",
        "A76",
        "Neoverse",
        "RISC-V",
        "自研核",
        "无核/射频收发"
      ]
    },
    {
      "key": "r",
      "label": "射频",
      "values": [
        "无",
        "Wi-Fi",
        "蓝牙",
        "Zigbee/Thread",
        "2.4G私有",
        "蜂窝",
        "GNSS",
        "LoRa/Sub-GHz"
      ]
    },
    {
      "key": "region",
      "label": "地区",
      "values": [
        "美国",
        "欧洲",
        "日本",
        "韩国",
        "中国台湾",
        "以色列"
      ]
    }
  ],
  "searchKeys": [
    "v",
    "e",
    "s",
    "m",
    "f"
  ],
  "items": [
    {
      "v": "意法半导体",
      "e": "STMicroelectronics",
      "u": "https://www.st.com",
      "region": "欧洲",
      "t": [
        "通用MCU",
        "车规MCU"
      ],
      "c": [
        "M0/M0+",
        "M3",
        "M4",
        "M7",
        "M23/M33",
        "M55/M85"
      ],
      "r": [
        "无"
      ],
      "s": "STM32 / SPC5 / Stellar",
      "m": "STM32F103 / F407 / H743 / U585 / H7RS / SPC58 / Stellar E",
      "f": "全球通用 MCU 龙头，STM32 生态最全（CubeMX/CubeIDE/HAL），覆盖 M0 到 M7/M55；车规另有 SPC5（PowerPC/Cortex-M）与新一代 Stellar（M7/M4），面向动力、底盘与区域控制。"
    },
    {
      "v": "恩智浦",
      "e": "NXP",
      "u": "https://www.nxp.com",
      "region": "欧洲",
      "t": [
        "通用MCU",
        "车规MCU",
        "应用处理器"
      ],
      "c": [
        "M0/M0+",
        "M3",
        "M4",
        "M7",
        "M23/M33",
        "A53",
        "A55",
        "A72"
      ],
      "r": [
        "Wi-Fi",
        "蓝牙"
      ],
      "s": "LPC / MCX / i.MX / S32",
      "m": "LPC55S69 / MCX N947 / i.MX 93 / i.MX 8M Plus / S32K3xx / S32G3",
      "f": "LPC 老牌广受欢迎，MCX 为新一代；i.MX 8/9 应用处理器覆盖 A53/A55/A72 + M33/M7 实时域；车规 S32K 为 M4/M7 MCU、S32G 为网关/区域处理器，AUTOSAR 支持完善。"
    },
    {
      "v": "微芯科技",
      "e": "Microchip (含 Atmel)",
      "u": "https://www.microchip.com",
      "region": "美国",
      "t": [
        "通用MCU",
        "车规MCU"
      ],
      "c": [
        "M0/M0+",
        "M4",
        "M7",
        "自研核"
      ],
      "r": [
        "无"
      ],
      "s": "SAM / AVR / PIC",
      "m": "SAM D21 / SAME70 / SAMD51 / AVR ATmega328 / PIC32MZ",
      "f": "收购 Atmel 后同时拥有 AVR/PIC 8/16 位与 SAM Cortex-M 线；AVR 生态（Arduino）庞大；开发工具 MPLAB X 免费。"
    },
    {
      "v": "瑞萨电子",
      "e": "Renesas",
      "u": "https://www.renesas.com",
      "region": "日本",
      "t": [
        "通用MCU",
        "车规MCU",
        "车规SoC"
      ],
      "c": [
        "M0/M0+",
        "M4",
        "M23/M33",
        "M55/M85",
        "自研核",
        "A55",
        "A76"
      ],
      "r": [
        "蓝牙"
      ],
      "s": "RA / RX / RH850 / R-Car",
      "m": "RA4M1 / RA8D1(M85) / RX65N / RH850/U2x / R-Car V4H",
      "f": "RA 基于 Cortex-M（RA8 为首批 M85 之一），RX/RH850 为自研核；RH850 车身/动力/网关车规 MCU 海量装车；R-Car V4H/S4 为 ADAS 与网关 SoC，全球领先。"
    },
    {
      "v": "德州仪器",
      "e": "TI",
      "u": "https://www.ti.com",
      "region": "美国",
      "t": [
        "通用MCU",
        "车规MCU",
        "应用处理器"
      ],
      "c": [
        "M0/M0+",
        "M4",
        "A53",
        "自研核"
      ],
      "r": [
        "蓝牙",
        "2.4G私有"
      ],
      "s": "MSPM0 / C2000 / Sitara / Hercules",
      "m": "MSPM0G3507 / TMS320F28379D / AM623 / TDA4VM / TMS570LS3137",
      "f": "C2000 是数字电源/电机控制事实标准；MSP430/MSPM0 超低功耗；Sitara AM6x 为工业 A53，TDA4VM 车规视觉 SoC（A72+R5F+C7x）；Hercules/TMS570 为锁步安全 MCU。"
    },
    {
      "v": "英飞凌",
      "e": "Infineon",
      "u": "https://www.infineon.com",
      "region": "欧洲",
      "t": [
        "通用MCU",
        "车规MCU"
      ],
      "c": [
        "M0/M0+",
        "M4",
        "M7",
        "自研核"
      ],
      "r": [
        "蓝牙",
        "Wi-Fi"
      ],
      "s": "XMC / PSoC / AURIX",
      "m": "XMC4500 / PSoC 6 / AURIX TC3x(TC39x) / TC4x(TC4Dx)",
      "f": "PSoC 可编程模拟/数字阵列独树一帜；AURIX TriCore 是车规动力/底盘/制动/EPS 主力（TC4x 集成 PPU、ASIL-D，非 Cortex 核）；收购 Cypress 后补齐 Wi-Fi/BT。"
    },
    {
      "v": "Silicon Labs",
      "e": "Silicon Labs",
      "u": "https://www.silabs.com",
      "region": "美国",
      "t": [
        "通用MCU",
        "无线SoC"
      ],
      "c": [
        "M0/M0+",
        "M3",
        "M4",
        "M23/M33",
        "无核/射频收发"
      ],
      "r": [
        "蓝牙",
        "Zigbee/Thread",
        "2.4G私有",
        "LoRa/Sub-GHz"
      ],
      "s": "EFM32 / EFR32 / Si446x",
      "m": "EFM32PG / EFR32MG21 / EFR32BG22 / Si4463(Sub-GHz 收发)",
      "f": "EFM32 超低功耗 MCU；EFR32 多协议无线 SoC（BLE/Zigbee/Thread）；Si4463 为经典 Sub-GHz FSK/OOK 收发器（142–1050MHz、-126dBm、+20dBm、QFN20，不带 MCU 核），国产 QX403 即 Pin-to-Pin 直替它；Simplicity Studio + WDS 生态完善。"
    },
    {
      "v": "新唐科技",
      "e": "Nuvoton",
      "u": "https://www.nuvoton.com",
      "region": "中国台湾",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+",
        "M4",
        "M23/M33"
      ],
      "r": [
        "无"
      ],
      "s": "M 系列 / NUC",
      "m": "M051 / M451 / M471 / M481 / NUC980",
      "f": "中国台湾地区厂商，MCU 产品线完整（M0/M4/M23），主打工业、家电、电机；还有 NUC 系列 A 核工控 MP 与音频芯片。"
    },
    {
      "v": "合泰半导体",
      "e": "Holtek",
      "u": "https://www.holtek.com",
      "region": "中国台湾",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+",
        "M3",
        "M4"
      ],
      "r": [
        "无"
      ],
      "s": "HT32 / HT66",
      "m": "HT32F52352 / HT32F1655 / HT66F",
      "f": "中国台湾地区厂商，MCU 与 8 位 MCU 并重，家电/电池供电/显示器应用见长。"
    },
    {
      "v": "Ambiq",
      "e": "Ambiq Micro",
      "u": "https://ambiq.com",
      "region": "美国",
      "t": [
        "通用MCU"
      ],
      "c": [
        "M0/M0+",
        "M4",
        "M55/M85"
      ],
      "r": [
        "蓝牙"
      ],
      "s": "Apollo",
      "m": "Apollo510 / Apollo520 / Apollo550",
      "f": "主打超低功耗，自研 SPOT 阈值电压技术；Apollo510 为 Cortex-M55 + Ethos-U55 NPU，可穿戴与边缘 AI 续航领先。"
    },
    {
      "v": "Nordic 半导体",
      "e": "Nordic Semiconductor",
      "u": "https://www.nordicsemi.com",
      "region": "欧洲",
      "t": [
        "无线SoC"
      ],
      "c": [
        "M4",
        "M23/M33"
      ],
      "r": [
        "蓝牙",
        "Zigbee/Thread",
        "2.4G私有",
        "蜂窝"
      ],
      "s": "nRF52 / nRF53 / nRF54 / nRF91",
      "m": "nRF52840 / nRF5340(双M33) / nRF54L15 / nRF54LM20B / nRF9161",
      "f": "BLE 全球龙头，nRF54 系列集成 Cortex-M33 与自研 Axon NPU；nRF Connect SDK 生态极佳；覆盖 BLE/Mesh/Thread/Matter/蜂窝/NTN 卫星。"
    },
    {
      "v": "高通",
      "e": "Qualcomm",
      "u": "https://www.qualcomm.com",
      "region": "美国",
      "t": [
        "无线SoC",
        "应用处理器",
        "车规SoC"
      ],
      "c": [
        "自研核",
        "A53",
        "A55",
        "A76"
      ],
      "r": [
        "Wi-Fi",
        "蓝牙",
        "蜂窝"
      ],
      "s": "骁龙 / QCC / Snapdragon Ride",
      "m": "骁龙 8 Elite Gen 5 / QCC5181 / SA8650P / Ride Elite",
      "f": "手机 SoC 与基带全球龙头，自研 Oryon CPU；QCC 系列为 TWS 音频主力；Snapdragon Ride 面向舱驾一体与 ADAS。"
    },
    {
      "v": "联发科",
      "e": "MediaTek",
      "u": "https://www.mediatek.com",
      "region": "中国台湾",
      "t": [
        "无线SoC",
        "应用处理器",
        "车规SoC"
      ],
      "c": [
        "自研核",
        "A53",
        "A55",
        "A76"
      ],
      "r": [
        "Wi-Fi",
        "蓝牙",
        "蜂窝"
      ],
      "s": "天玑 / Genio / 天玑汽车",
      "m": "天玑 9500 / Genio 1200(MT8395) / Genio 520 / C-X1",
      "f": "中国台湾地区厂商，手机 SoC 出货全球前列，天玑 9500 采用 Arm C1 核族；Genio 为 IoT 边缘 AI 平台；车载 C-X1 面向智能座舱。"
    },
    {
      "v": "瑞昱",
      "e": "Realtek",
      "u": "https://www.realtek.com",
      "region": "中国台湾",
      "t": [
        "无线SoC"
      ],
      "c": [
        "M4",
        "M23/M33"
      ],
      "r": [
        "Wi-Fi",
        "蓝牙"
      ],
      "s": "RTL87xx / RTL88xx",
      "m": "RTL8720DN / RTL8762 / RTL8812",
      "f": "中国台湾地区厂商，Wi-Fi/BT 芯片与网卡方案出货巨大；RTL8720 为 Wi-Fi+BLE MCU，Ameba SDK 支持 Arduino。"
    },
    {
      "v": "u-blox",
      "e": "u-blox",
      "u": "https://www.u-blox.com",
      "region": "欧洲",
      "t": [
        "无线SoC"
      ],
      "c": [
        "M4"
      ],
      "r": [
        "蜂窝",
        "GNSS",
        "Wi-Fi",
        "蓝牙"
      ],
      "s": "NINA / ANNA / SARA / M8",
      "m": "NINA-W10 / SARA-R5 / ZED-F9P",
      "f": "瑞士厂商，蜂窝（LTE-M/NB-IoT）、GNSS 定位与 Wi-Fi/BT 模组/芯片方案领先，主打工业与车规联网。"
    },
    {
      "v": "Semtech",
      "e": "Semtech (升特)",
      "u": "https://www.semtech.com",
      "region": "美国",
      "t": [
        "无线SoC"
      ],
      "c": [
        "无核/射频收发"
      ],
      "r": [
        "LoRa/Sub-GHz",
        "2.4G私有",
        "GNSS"
      ],
      "s": "LoRa Connect / LoRa Edge / LoRa Plus",
      "m": "SX1280 / SX1281(2.4G LoRa) / LR1121(多频+卫星) / SX1262 / LLCC68 / LR2021(Gen4)",
      "f": "LoRa 技术发明者与核心 IP 持有方，全球 5 亿+ LoRa 器件；SX1280 为 2.4GHz LoRa/FLRC 收发器，LR1121 支持 Sub-GHz+2.4GHz+卫星 L/S 频段；均为纯射频收发器（不带 CPU 核，需外接 MCU）。"
    },
    {
      "v": "苹果",
      "e": "Apple",
      "u": "https://www.apple.com",
      "region": "美国",
      "t": [
        "应用处理器",
        "音频/穿戴SoC"
      ],
      "c": [
        "自研核"
      ],
      "r": [
        "Wi-Fi",
        "蓝牙"
      ],
      "s": "A 系列 / M 系列 / W 系列",
      "m": "A19 Pro / M5 / W3 / U2",
      "f": "自研 Apple Silicon CPU/GPU/NPU，A 系列用于 iPhone、M 系列用于 Mac/iPad、W/U 系列用于手表与超宽带；不对外供货。"
    },
    {
      "v": "英伟达",
      "e": "NVIDIA",
      "u": "https://www.nvidia.com",
      "region": "美国",
      "t": [
        "应用处理器",
        "AI视觉SoC",
        "车规SoC"
      ],
      "c": [
        "A72",
        "A76",
        "Neoverse"
      ],
      "r": [
        "无"
      ],
      "s": "Jetson / DRIVE",
      "m": "Jetson Orin NX / AGX Orin(12×A78AE) / Jetson Thor / DRIVE Thor",
      "f": "Jetson 为边缘 AI/机器人主流平台；Thor 采用 14 核 Neoverse-V3AE + Blackwell GPU，最高 2070 FP4 TFLOPS；CUDA 生态护城河极深。"
    },
    {
      "v": "三星",
      "e": "Samsung",
      "u": "https://www.samsung.com",
      "region": "韩国",
      "t": [
        "应用处理器"
      ],
      "c": [
        "A53",
        "A55",
        "A72",
        "A76",
        "自研核",
        "M55/M85"
      ],
      "r": [
        "蜂窝",
        "Wi-Fi",
        "蓝牙"
      ],
      "s": "Exynos",
      "m": "Exynos 2500 / 1480 / W1000 / Auto V920",
      "f": "自研 Exynos 应用处理器，旗舰采用 Cortex-X4/A720/A520 或自研 C1；车规 Exynos Auto V920 面向数字座舱。"
    },
    {
      "v": "安谋科技",
      "e": "Arm Ltd.",
      "u": "https://www.arm.com",
      "region": "欧洲",
      "t": [
        "CPU IP"
      ],
      "c": [
        "M0/M0+",
        "M3",
        "M4",
        "M7",
        "M23/M33",
        "M55/M85",
        "A53",
        "A55",
        "A72",
        "A76",
        "Neoverse"
      ],
      "r": [
        "无"
      ],
      "s": "Cortex / Neoverse / Ethos",
      "m": "Cortex-M85 / M55 / A78 / Neoverse V3 / Ethos-U NPU",
      "f": "全球 MCU/AP CPU IP 霸主，Cortex-M/A/R 与 Neoverse 全系授权；几乎每家 MCU 厂商都基于其 IP；不卖成品芯片。"
    },
    {
      "v": "博世",
      "e": "Bosch",
      "u": "https://www.bosch-mobility.com",
      "region": "欧洲",
      "t": [
        "车规SoC"
      ],
      "c": [
        "自研核"
      ],
      "r": [
        "无"
      ],
      "s": "ADAS Integration Platform / 雷达 SoC",
      "m": "ADAS 域控平台(10–1000 TOPS) / SX600 雷达 SoC",
      "f": "Tier1 系统方案商，ADAS 平台采用多 SoC 方案（芯片来自不同厂商），自研内容是平台集成与软件；另有 77GHz 雷达 SoC。"
    },
    {
      "v": "Mobileye",
      "e": "Mobileye (Intel)",
      "u": "https://www.mobileye.com",
      "region": "以色列",
      "t": [
        "AI视觉SoC",
        "车规SoC"
      ],
      "c": [
        "自研核"
      ],
      "r": [
        "无"
      ],
      "s": "EyeQ",
      "m": "EyeQ6 High(34 DL TOPS) / EyeQ6 Lite(5 TOPS) / EyeQ5",
      "f": "视觉 ADAS SoC 龙头，EyeQ6 采用 MIPS I6500 架构（非 Cortex-A），下一代已授权 RISC-V；配套 REM 众包地图与 SuperVision 方案。"
    },
    {
      "v": "超威半导体",
      "e": "AMD (含 Xilinx)",
      "u": "https://www.amd.com",
      "region": "美国",
      "t": [
        "应用处理器",
        "车规SoC",
        "FPGA+SoC"
      ],
      "c": [
        "A53",
        "A55",
        "A72",
        "A76"
      ],
      "r": [
        "无"
      ],
      "s": "Zynq / Versal",
      "m": "Zynq 7000(A9) / UltraScale+ MPSoC(A53) / Versal AI Edge(A72) / Versal Prime Gen2(A78AE)",
      "f": "FPGA+SoC 自适应计算龙头；Zynq 集成 Cortex-A9/A53 + FPGA；Versal 集成 AI 引擎与 A72/A78AE，面向工业视觉与车规 ADAS。"
    },
    {
      "v": "英特尔 / Altera",
      "e": "Intel / Altera",
      "u": "https://www.altera.com",
      "region": "美国",
      "t": [
        "应用处理器",
        "FPGA+SoC"
      ],
      "c": [
        "A53",
        "A55",
        "A72",
        "A76"
      ],
      "r": [
        "无"
      ],
      "s": "Agilex / Cyclone / Arria",
      "m": "Agilex 7 SoC(A53×4) / Agilex 5(A76+A55) / Cyclone V SoC(A9)",
      "f": "Altera 已于 2024 年从 Intel 分拆独立；SoC FPGA 集成 Cortex-A53/A76 + FPGA 逻辑，面向数据中心加速、雷达、机器视觉。"
    },
    {
      "v": "SiFive",
      "e": "SiFive",
      "u": "https://www.sifive.com",
      "region": "美国",
      "t": [
        "CPU IP"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "Performance / Intelligence / Essential",
      "m": "P870 / P870-D / P870-A(车规) / X390 / U74",
      "f": "RISC-V IP 龙头，P870 为 6 发射乱序、支持 32 核集群，P870-A 为车规版；出售 IP 授权而非成品 MCU。"
    },
    {
      "v": "GreenWaves",
      "e": "GreenWaves Technologies",
      "u": "https://greenwaves-technologies.com",
      "region": "欧洲",
      "t": [
        "应用处理器"
      ],
      "c": [
        "RISC-V"
      ],
      "r": [
        "无"
      ],
      "s": "GAP",
      "m": "GAP9 / GAP8",
      "f": "法国厂商，GAP9 为 10 核 RISC-V（1 控制核 + 9 计算核）+ NE16 NPU，超低功耗边缘 AI，面向助听/ANC/可穿戴传感。"
    }
  ]
};
window.QDATA["rc_tx"] = {
  "title": "航模遥控器厂商检索",
  "desc": "国内外 RC 发射机厂商 · 按地区 / 定位 / 空口协议 / 固件生态多维筛选 · 含在售状态 · 提示：SBUS/CRSF/PPM 是输出总线协议，非空口协议，见文末说明",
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
        "中国香港",
        "中国",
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
        "FASSTest/T-FHSS/S-FHSS",
        "DSMX/DSMR/DSM2",
        "DMSS",
        "Duplex EX+900M",
        "HoTT",
        "M-LINK",
        "ACCESS/ACCST/TD/TW",
        "ELRS/多协议",
        "AFHDS3/AFHDS2A",
        "DSSS(DEVO)",
        "私有数传+图传",
        "AFHSS(已停产)",
        "Ghost/GHST"
      ]
    },
    {
      "key": "fw",
      "label": "固件生态",
      "values": [
        "原厂封闭",
        "EdgeTX/OpenTX",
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
    "tier"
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
        "FASSTest/T-FHSS/S-FHSS"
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
        "DSMX/DSMR/DSM2"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "iX / NX / DX",
      "m": "iX20 SE / iX14+ / NX10+ / NX8+ / NX7e+ / DX6e / DXS / SLT6",
      "f": "北美 BNF/RTF 套机事实标准，绑定 Horizon Hobby 整机生态；接收机便宜、入门销量大。高端 iX 系列用 Android 触屏。DSMX/DSM2 为 DSSS+FHSS，GUID 跳频 23 通道；车用 DSMR/DSMR+。"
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
        "Duplex EX+900M"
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
        "AFHSS(已停产)"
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
        "Ghost/GHST"
      ],
      "fw": [
        "EdgeTX/OpenTX"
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
        "ACCESS/ACCST/TD/TW"
      ],
      "fw": [
        "ETHOS"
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
        "ELRS/多协议"
      ],
      "fw": [
        "EdgeTX/OpenTX"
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
        "ELRS/多协议"
      ],
      "fw": [
        "EdgeTX/OpenTX"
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
        "AFHDS3/AFHDS2A"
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
        "AFHDS3/AFHDS2A",
        "ELRS/多协议"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "AT / T / RC",
      "m": "AT10 II / AT9S Pro / T16D / T12D / T8FB / RC8X / RC6GS V3",
      "f": "国产航模/车模中坚，强项是\"遥控器+飞控+电调+接收机\"整套方案；AT9S/AT10 固定翼口碑好，价格约 Futaba 同级 1/3–1/5。T16D/T12D 加入 ELRS 选项覆盖开源链路；车模 RC8X 对标中端枪控。"
    },
    {
      "v": "SIYI 思翼",
      "e": "SIYI Technology",
      "u": "https://siyi.biz/",
      "region": "中国",
      "tier": "行业应用",
      "proto": [
        "私有数传+图传"
      ],
      "fw": [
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
        "DSSS(DEVO)"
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
        "AFHDS3/AFHDS2A"
      ],
      "fw": [
        "EdgeTX/OpenTX"
      ],
      "s": "Turnigy",
      "m": "Evolution Pro / TGY-i6/i6S/i10 / T6A-V2 / TWIN X14",
      "f": "跨境电商自有品牌（贴牌/ODM），无独立官网。9X/9XR 曾是开源改装经典（ER9x 固件）；现主力为低价 AFHDS 2A 入门控，以及与 FrSky 合作的 TWIN X14（双 2.4G ACCESS、HobbyKing 橙色版）。"
    },
    {
      "v": "Microzone 迈科",
      "e": "Microzone / 深圳奥拓斯",
      "u": "",
      "region": "中国",
      "tier": "入门性价比",
      "proto": [
        "AFHDS3/AFHDS2A"
      ],
      "fw": [
        "原厂封闭"
      ],
      "s": "MC",
      "m": "MC6 / MC7",
      "f": "低价 6/7 通道入门遥控器，社区常提，几十至百元级；主要面向玩具级与入门固定翼，生态与售后较弱。",
      "w": "未找到可核验的独立官网，建议通过电商渠道搜索\"Microzone MC6\"。"
    },
    {
      "v": "iFlight 翼飞",
      "e": "iFlight",
      "u": "https://www.iflight-rc.com/",
      "region": "中国",
      "tier": "中端进阶",
      "proto": [
        "ELRS/多协议"
      ],
      "fw": [
        "EdgeTX/OpenTX"
      ],
      "s": "Commando",
      "m": "Commando 8 / Commando 14",
      "f": "以 FPV 穿越机整机闻名，兼营遥控器；Commando 系列内置 ELRS，主打 FPV 玩家一站式配套。"
    }
  ]
};
