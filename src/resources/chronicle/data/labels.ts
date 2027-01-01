import type { Locale as Language } from '../../../lib/site';

export const translations: Record<Language, Record<string, string>> = {
  'zh-TW': {
    // Header
    'header.title': '聖經年代表',
    'header.subtitle': '君王、先知與時期 (1100–400 BC)',
    
    // Controls
    'controls.display': '顯示：',
    'controls.kings': '君王',
    'controls.prophets': '先知',
    'controls.periods': '時期',
    
    // Legend
    'legend.united': '聯合王國',
    'legend.israel': '以色列（北國）',
    'legend.judah': '猶大（南國）',
    'legend.majorProphet': '大先知',
    'legend.minorProphet': '小先知',
    'legend.historicalProphet': '歷史先知',
    'legend.historicalProphets': '歷史先知與先見',
    
    // Timeline labels
    'timeline.kings': '📜 君王與統治者',
    'timeline.prophets': '📖 先知',
    'timeline.periods': '📅 歷史時期',
    'timeline.scrollHint': '滾動或拖動以瀏覽',
    
    // Welcome screen
    'welcome.title': '歡迎來到聖經年代表',
    'welcome.description': '透過互動式視覺化探索君王、先知和歷史時期的交織歷史（西元前 1100–400 年）。',
    'welcome.kingsTitle': '君王與統治者',
    'welcome.kingsDesc': '追蹤聯合王國、以色列和猶大的君王統治。見證王朝如何跨越數個世紀興衰。',
    'welcome.prophetsTitle': '先知',
    'welcome.prophetsDesc': '了解大小先知的生活與事奉時期。理解他們信息的歷史背景。',
    'welcome.periodsTitle': '歷史時期',
    'welcome.periodsDesc': '查看主要時代，如聯合王國、分裂王國、被擄時期和歸回時期。',
    'welcome.howToUse': '使用說明',
    'welcome.toggleTitle': '切換時間線',
    'welcome.toggleDesc': '使用下方按鈕顯示或隱藏不同的時間線。您可以顯示任意組合！',
    'welcome.navigateTitle': '瀏覽時間',
    'welcome.navigateDesc': '在每條時間線內水平滾動以探索不同時期，或使用兩側的箭頭按鈕。',
    'welcome.detailsTitle': '查看詳情',
    'welcome.detailsDesc': '點擊任何條形查看詳細資訊，包括日期、描述和聖經參考。',
    'welcome.cta': '選擇下方的時間線開始探索！',
    'welcome.ctaHint': '切換君王、先知或時期，開始您的聖經歷史之旅。',
    
    // Footer
    'footer.text': '互動式聖經年代表 • 資料來自聖經經文',
    'footer.copyright': '多果數位',
    
    // Instructions
    'instructions.text': '點擊任何條形查看詳情 • 水平滾動以瀏覽時間',
    
    // Dialog
    'dialog.biblicalRef': '聖經參考',
    
    // View toggle
    'view.scroll': '卷軸視圖',
    'view.graph': '關係圖',
    
    // Graph view
    'graph.filter': '篩選',
    'graph.filterNodes': '節點',
    'graph.filterEdges': '連線',
    'graph.books': '書卷',
    'graph.instructions': '拖動平移 • 滾動縮放 • 懸停查看詳情',
    'graph.edgeFamily': '血統',
    'graph.edgeAssociated': '關聯',
    'graph.edgeOverlap': '同期',
    'graph.edgeMentioned': '提及',
    'graph.legend.nodes': '節點類型',
    'graph.legend.edges': '連線類型',
    'graph.legend.family': '父子關係',
    'graph.legend.grandfather': '祖孫關係',
    'graph.legend.uncle': '叔姪關係',
    'graph.legend.associated': '先知關聯',
    'graph.legend.overlap': '同期重疊',
    'graph.legend.mentioned': '書卷提及',
    'graph.hideIsolated': '隱藏孤立節點',
    
    // Mobile menu
    'mobile.menu': '選單',
    'mobile.options': '選項',
    'mobile.viewMode': '檢視模式',
    'mobile.language': '語言',
    
    // Share
    'share.button': '分享',
    'share.title': '聖經年代表',
    'share.text': '探索互動式聖經年代表 - 君王、先知與歷史時期',
    'share.copyLink': '複製連結',
    'share.copied': '已複製！',
    'share.twitter': 'Twitter / X',
    'share.threads': 'Threads',
    'share.facebook': 'Facebook',
    'share.linkedin': 'LinkedIn',
    'share.whatsapp': 'WhatsApp',
    'share.line': 'LINE',
  },
  'en': {
    // Header
    'header.title': 'Biblical Timeline',
    'header.subtitle': 'Kings, Prophets & Periods (1100–400 BC)',
    
    // Controls
    'controls.display': 'Display:',
    'controls.kings': 'Kings',
    'controls.prophets': 'Prophets',
    'controls.periods': 'Periods',
    
    // Legend
    'legend.united': 'United Kingdom',
    'legend.israel': 'Israel (North)',
    'legend.judah': 'Judah (South)',
    'legend.majorProphet': 'Major Prophet',
    'legend.minorProphet': 'Minor Prophet',
    'legend.historicalProphet': 'Historical Prophet',
    
    // Timeline labels
    'timeline.kings': '📜 Kings & Rulers',
    'timeline.prophets': '📖 Prophets',
    'timeline.periods': '📅 Historical Periods',
    'timeline.scrollHint': 'Scroll or drag to navigate',
    
    // Welcome screen
    'welcome.title': 'Welcome to the Biblical Timeline',
    'welcome.description': 'Explore the interconnected history of Kings, Prophets, and Historical Periods from 1100–400 BC through an interactive visualization.',
    'welcome.kingsTitle': 'Kings & Rulers',
    'welcome.kingsDesc': 'Track the reigns of rulers from the United Kingdom, Israel, and Judah. See how dynasties rose and fell across centuries.',
    'welcome.prophetsTitle': 'Prophets',
    'welcome.prophetsDesc': 'Discover when major and minor prophets lived and ministered. Understand the historical context of their messages.',
    'welcome.periodsTitle': 'Historical Periods',
    'welcome.periodsDesc': 'View major eras like the United Monarchy, Divided Kingdom, Exile, and Post-Exilic periods.',
    'welcome.howToUse': 'How to Use',
    'welcome.toggleTitle': 'Toggle Timelines',
    'welcome.toggleDesc': 'Use the buttons below to show or hide different timelines. You can display any combination you want!',
    'welcome.navigateTitle': 'Navigate Through Time',
    'welcome.navigateDesc': 'Scroll horizontally within each timeline to explore different time periods, or use the arrow buttons on the sides.',
    'welcome.detailsTitle': 'View Details',
    'welcome.detailsDesc': 'Click on any bar to see detailed information including dates, descriptions, and biblical references.',
    'welcome.cta': 'Select a timeline below to start exploring!',
    'welcome.ctaHint': 'Toggle Kings, Prophets, or Periods to begin your journey through biblical history.',
    
    // Footer
    'footer.text': 'Interactive Biblical Timeline • Data compiled from Scripture references',
    'footer.copyright': 'Fruitful Tools',
    
    // Instructions
    'instructions.text': 'Click on any bar to view details • Scroll horizontally to navigate through time',
    
    // Dialog
    'dialog.biblicalRef': 'Biblical Reference',
    
    // View toggle
    'view.scroll': 'Scroll View',
    'view.graph': 'Graph View',
    
    // Graph view
    'graph.filter': 'Filter',
    'graph.filterNodes': 'Nodes',
    'graph.filterEdges': 'Edges',
    'graph.books': 'Books',
    'graph.instructions': 'Drag to pan • Scroll to zoom • Hover for details',
    'graph.edgeFamily': 'Family',
    'graph.edgeAssociated': 'Associated',
    'graph.edgeOverlap': 'Overlap',
    'graph.edgeMentioned': 'Mentioned',
    'graph.legend.nodes': 'Node Types',
    'graph.legend.edges': 'Edge Types',
    'graph.legend.family': 'Father-Son',
    'graph.legend.grandfather': 'Grandfather',
    'graph.legend.uncle': 'Uncle',
    'graph.legend.associated': 'Prophet Association',
    'graph.legend.overlap': 'Time Overlap',
    'graph.legend.mentioned': 'Book Mention',
    'graph.hideIsolated': 'Hide Isolated',
    
    // Mobile menu
    'mobile.menu': 'Menu',
    'mobile.options': 'Options',
    'mobile.viewMode': 'View Mode',
    'mobile.language': 'Language',
    
    // Share
    'share.button': 'Share',
    'share.title': 'Biblical Timeline',
    'share.text': 'Explore the interactive Biblical Timeline - Kings, Prophets & Periods',
    'share.copyLink': 'Copy Link',
    'share.copied': 'Copied!',
    'share.twitter': 'Twitter / X',
    'share.threads': 'Threads',
    'share.facebook': 'Facebook',
    'share.linkedin': 'LinkedIn',
    'share.whatsapp': 'WhatsApp',
    'share.line': 'LINE',
  },
};
