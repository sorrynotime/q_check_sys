// 品类注册表：新增检索表只需在此登记 + 添加 data/<id>.js + 在 view.html 引入该 js
window.QCATALOG = [
  {
    id: 'mcu_cn',
    title: '国产 MCU / SoC 厂商',
    icon: '🇨🇳',
    desc: '中国大陆厂商，覆盖 Cortex-M/A、RISC-V、Xtensa、自研核的 MCU、无线 SoC、车规 SoC 与 CPU IP',
    facets: ['类型', '内核', '射频'],
    note: '台湾地区企业统一标注为"中国台湾"；"发布存疑"表示参数已挂出但渠道难拿货'
  },
  {
    id: 'mcu_global',
    title: '境外 MCU / SoC 厂商',
    icon: '🌍',
    desc: '中国大陆以外主要厂商（含中国台湾地区企业），覆盖 Cortex-M/A、Neoverse、RISC-V 与自研核',
    facets: ['类型', '内核', '射频', '地区'],
    note: '含 Semtech LoRa、Silicon Labs Si4463 等纯射频收发器（无 CPU 核）'
  },
  {
    id: 'rc_tx',
    title: '航模遥控器厂商',
    icon: '🎮',
    desc: '国内外 RC 发射机厂商，按地区 / 定位 / 空口协议 / 固件生态筛选，含在售状态与官网',
    facets: ['地区', '定位', '空口协议', '固件生态'],
    note: 'SBUS/CRSF/PPM 是输出总线协议而非空口协议；ImmersionRC 为高频头模块厂（非整机厂）；Graupner/Hitec/Walkera 属库存或退出状态'
  }
];
