/* ===== CẤU HÌNH: sửa tên file / tên cột tại đây ===== */
const FILES = {
  ad: 'data1.csv', // giả định: dữ liệu cấp Ad
  adset: 'marketing_adset_data_daily.csv',
  campaign: 'data_campaign_daily.csv',
  eng: 'user_engagement_daily.csv',
  rev: 'user_revenue_daily.csv',
  level: 'data_level_funnel_daily.csv'
};
// Mỗi trường: danh sách tên cột chấp nhận được (không phân biệt hoa thường, dấu _ hay khoảng trắng)
const COLS = {
  date: ['date', 'event_date', 'report_date', 'day'],
  game: ['game', 'game_name', 'app_name'],
  os: ['os', 'operating_system', 'device_os'],
  platform: ['platform', 'ad_platform', 'media_source', 'network'],
  campaignId: ['campaign_id'], adsetId: ['adset_id'], adId: ['ad_id'],
  campaign: ['campaign_name', 'campaign'],
  adset: ['adset_name', 'ad_set_name', 'adset'],
  ad: ['ad_name', 'ad'],
  spend: ['total_spend_usd', 'spend', 'cost', 'amount_spent'],
  impressions: ['total_impressions', 'impressions'],
  clicks: ['total_clicks', 'clicks', 'link_clicks'],
  installs: ['total_installs', 'installs', 'app_installs'],
  purchases: ['total_purchases', 'purchases', 'purchase_count'],
  value: ['total_purchase_value_usd', 'purchase_value', 'conversion_value'],
  dau: ['dau', 'active_users'],
  sessions: ['session_start_count', 'total_sessions', 'sessions', 'session_count'],
  events: ['total_events', 'events', 'event_count'],
  firstOpen: ['first_open_users'],
  sessionStart: ['session_start_users'],
  country: ['country_code', 'country'],
  currency: ['currency', 'currency_code'],
  puser: ['purchasing_users', 'purchasing_user_count', 'paying_users'],
  iap: ['iap_revenue_raw', 'iap_revenue'],
  adrev: ['ad_revenue_raw', 'ad_revenue'],
  viewers: ['ad_viewers', 'ad_viewer_users', 'viewing_users'],
  levelStarts: ['level_starts', 'level_start_count'],
  levelEnds: ['level_ends', 'level_end_count'],
  startUsers: ['start_users', 'level_start_users'],
  endUsers: ['end_users', 'level_end_users']
};
// IAP: giữ đúng giá trị ETL, không quy đổi đơn vị.
const MIN_PURCHASES = 10; // ngưỡng heuristic để so sánh ROAS
const ICONS = {"home": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-house-door-fill\" viewBox=\"0 0 16 16\"><path d=\"M6.5 14.5v-3.505c0-.245.25-.495.5-.495h2c.25 0 .5.25.5.5v3.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5\"/></svg>", "mega": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-megaphone-fill\" viewBox=\"0 0 16 16\"><path d=\"M13 2.5a1.5 1.5 0 0 1 3 0v11a1.5 1.5 0 0 1-3 0zm-1 .724c-2.067.95-4.539 1.481-7 1.656v6.237a25 25 0 0 1 1.088.085c2.053.204 4.038.668 5.912 1.56zm-8 7.841V4.934c-.68.027-1.399.043-2.008.053A2.02 2.02 0 0 0 0 7v2c0 1.106.896 1.996 1.994 2.009l.496.008a64 64 0 0 1 1.51.048m1.39 1.081q.428.032.85.078l.253 1.69a1 1 0 0 1-.983 1.187h-.548a1 1 0 0 1-.916-.599l-1.314-2.48a66 66 0 0 1 1.692.064q.491.026.966.06\"/></svg>", "chart": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-bar-chart-fill\" viewBox=\"0 0 16 16\"><path d=\"M1 11a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1zm5-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1zm5-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z\"/></svg>", "people": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-people-fill\" viewBox=\"0 0 16 16\"><path d=\"M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5\"/></svg>", "db": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-database-fill\" viewBox=\"0 0 16 16\"><path d=\"M3.904 1.777C4.978 1.289 6.427 1 8 1s3.022.289 4.096.777C13.125 2.245 14 2.993 14 4s-.875 1.755-1.904 2.223C11.022 6.711 9.573 7 8 7s-3.022-.289-4.096-.777C2.875 5.755 2 5.007 2 4s.875-1.755 1.904-2.223\"/><path d=\"M2 6.161V7c0 1.007.875 1.755 1.904 2.223C4.978 9.71 6.427 10 8 10s3.022-.289 4.096-.777C13.125 8.755 14 8.007 14 7v-.839c-.457.432-1.004.751-1.49.972C11.278 7.693 9.682 8 8 8s-3.278-.307-4.51-.867c-.486-.22-1.033-.54-1.49-.972\"/><path d=\"M2 9.161V10c0 1.007.875 1.755 1.904 2.223C4.978 12.711 6.427 13 8 13s3.022-.289 4.096-.777C13.125 11.755 14 11.007 14 10v-.839c-.457.432-1.004.751-1.49.972-1.232.56-2.828.867-4.51.867s-3.278-.307-4.51-.867c-.486-.22-1.033-.54-1.49-.972\"/><path d=\"M2 12.161V13c0 1.007.875 1.755 1.904 2.223C4.978 15.711 6.427 16 8 16s3.022-.289 4.096-.777C13.125 14.755 14 14.007 14 13v-.839c-.457.432-1.004.751-1.49.972-1.232.56-2.828.867-4.51.867s-3.278-.307-4.51-.867c-.486-.22-1.033-.54-1.49-.972\"/></svg>", "gift": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-gift-fill\" viewBox=\"0 0 16 16\"><path d=\"M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A3 3 0 0 1 3 2.506zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43zM9 3h2.932l.023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9z\"/></svg>", "dollar": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-currency-dollar\" viewBox=\"0 0 16 16\"><path d=\"M4 10.781c.148 1.667 1.513 2.85 3.591 3.003V15h1.043v-1.216c2.27-.179 3.678-1.438 3.678-3.3 0-1.59-.947-2.51-2.956-3.028l-.722-.187V3.467c1.122.11 1.879.714 2.07 1.616h1.47c-.166-1.6-1.54-2.748-3.54-2.875V1H7.591v1.233c-1.939.23-3.27 1.472-3.27 3.156 0 1.454.966 2.483 2.661 2.917l.61.162v4.031c-1.149-.17-1.94-.8-2.131-1.718zm3.391-3.836c-1.043-.263-1.6-.825-1.6-1.616 0-.944.704-1.641 1.8-1.828v3.495l-.2-.05zm1.591 1.872c1.287.323 1.852.859 1.852 1.769 0 1.097-.826 1.828-2.2 1.939V8.73z\"/></svg>", "cursor": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-cursor-fill\" viewBox=\"0 0 16 16\"><path d=\"M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z\"/></svg>", "funnel": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-funnel-fill\" viewBox=\"0 0 16 16\"><path d=\"M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5z\"/></svg>", "person": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-person-fill\" viewBox=\"0 0 16 16\"><path d=\"M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6\"/></svg>", "monitor": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-display-fill\" viewBox=\"0 0 16 16\"><path d=\"M6 12q0 1-.25 1.5H5a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1h-.75Q10 13 10 12h4c2 0 2-2 2-2V4c0-2-2-2-2-2H2C0 2 0 4 0 4v6c0 2 2 2 2 2z\"/></svg>", "trend": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-graph-up-arrow\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M0 0h1v15h15v1H0zm10 3.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0V4.9l-3.613 4.417a.5.5 0 0 1-.74.037L7.06 6.767l-3.656 5.027a.5.5 0 0 1-.808-.588l4-5.5a.5.5 0 0 1 .758-.06l2.609 2.61L13.445 4H10.5a.5.5 0 0 1-.5-.5\"/></svg>", "bulb": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-lightbulb-fill\" viewBox=\"0 0 16 16\"><path d=\"M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13h-5a.5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m3 8.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1-.5-.5\"/></svg>", "trophy": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-trophy-fill\" viewBox=\"0 0 16 16\"><path d=\"M2.5.5A.5.5 0 0 1 3 0h10a.5.5 0 0 1 .5.5q0 .807-.034 1.536a3 3 0 1 1-1.133 5.89c-.79 1.865-1.878 2.777-2.833 3.011v2.173l1.425.356c.194.048.377.135.537.255L13.3 15.1a.5.5 0 0 1-.3.9H3a.5.5 0 0 1-.3-.9l1.838-1.379c.16-.12.343-.207.537-.255L6.5 13.11v-2.173c-.955-.234-2.043-1.146-2.833-3.012a3 3 0 1 1-1.132-5.89A33 33 0 0 1 2.5.5m.099 2.54a2 2 0 0 0 .72 3.935c-.333-1.05-.588-2.346-.72-3.935m10.083 3.935a2 2 0 0 0 .72-3.935c-.133 1.59-.388 2.885-.72 3.935\"/></svg>", "mouse": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-mouse2-fill\" viewBox=\"0 0 16 16\"><path d=\"M7.5.026C4.958.286 3 2.515 3 5.188V5.5h4.5zm1 0V5.5H13v-.312C13 2.515 11.042.286 8.5.026M13 6.5H3v4.313C3 13.658 5.22 16 8 16s5-2.342 5-5.188z\"/></svg>", "cart": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-cart-fill\" viewBox=\"0 0 16 16\"><path d=\"M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2\"/></svg>", "table": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-table\" viewBox=\"0 0 16 16\"><path d=\"M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm15 2h-4v3h4zm0 4h-4v3h4zm0 4h-4v3h3a1 1 0 0 0 1-1zm-5 3v-3H6v3zm-5 0v-3H1v2a1 1 0 0 0 1 1zm-4-4h4V8H1zm0-4h4V4H1zm5-3v3h4V4zm4 4H6v3h4z\"/></svg>", "cal": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-calendar3\" viewBox=\"0 0 16 16\"><path d=\"M14 0H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2M1 3.857C1 3.384 1.448 3 2 3h12c.552 0 1 .384 1 .857v10.286c0 .473-.448.857-1 .857H2c-.552 0-1-.384-1-.857z\"/><path d=\"M6.5 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-9 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-9 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"/></svg>", "star": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-star-fill\" viewBox=\"0 0 16 16\"><path d=\"M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z\"/></svg>", "game": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-controller\" viewBox=\"0 0 16 16\"><path d=\"M11.5 6.027a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0m-1.5 1.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1m2.5-.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0m-1.5 1.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1m-6.5-3h1v1h1v1h-1v1h-1v-1h-1v-1h1z\"/><path d=\"M3.051 3.26a.5.5 0 0 1 .354-.613l1.932-.518a.5.5 0 0 1 .62.39c.655-.079 1.35-.117 2.043-.117.72 0 1.443.041 2.12.126a.5.5 0 0 1 .622-.399l1.932.518a.5.5 0 0 1 .306.729q.211.136.373.297c.408.408.78 1.05 1.095 1.772.32.733.599 1.591.805 2.466s.34 1.78.364 2.606c.024.816-.059 1.602-.328 2.21a1.42 1.42 0 0 1-1.445.83c-.636-.067-1.115-.394-1.513-.773-.245-.232-.496-.526-.739-.808-.126-.148-.25-.292-.368-.423-.728-.804-1.597-1.527-3.224-1.527s-2.496.723-3.224 1.527c-.119.131-.242.275-.368.423-.243.282-.494.575-.739.808-.398.38-.877.706-1.513.773a1.42 1.42 0 0 1-1.445-.83c-.27-.608-.352-1.395-.329-2.21.024-.826.16-1.73.365-2.606.206-.875.486-1.733.805-2.466.315-.722.687-1.364 1.094-1.772a2.3 2.3 0 0 1 .433-.335l-.028-.079zm2.036.412c-.877.185-1.469.443-1.733.708-.276.276-.587.783-.885 1.465a14 14 0 0 0-.748 2.295 12.4 12.4 0 0 0-.339 2.406c-.022.755.062 1.368.243 1.776a.42.42 0 0 0 .426.24c.327-.034.61-.199.929-.502.212-.202.4-.423.615-.674.133-.156.276-.323.44-.504C4.861 9.969 5.978 9.027 8 9.027s3.139.942 3.965 1.855c.164.181.307.348.44.504.214.251.403.472.615.674.318.303.601.468.929.503a.42.42 0 0 0 .426-.241c.18-.408.265-1.02.243-1.776a12.4 12.4 0 0 0-.339-2.406 14 14 0 0 0-.748-2.295c-.298-.682-.61-1.19-.885-1.465-.264-.265-.856-.523-1.733-.708-.85-.179-1.877-.27-2.913-.27s-2.063.091-2.913.27\"/></svg>", "phone": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-phone\" viewBox=\"0 0 16 16\"><path d=\"M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z\"/><path d=\"M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"/></svg>", "stack": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-stack\" viewBox=\"0 0 16 16\"><path d=\"m14.12 10.163 1.715.858c.22.11.22.424 0 .534L8.267 15.34a.6.6 0 0 1-.534 0L.165 11.555a.299.299 0 0 1 0-.534l1.716-.858 5.317 2.659c.505.252 1.1.252 1.604 0l5.317-2.66zM7.733.063a.6.6 0 0 1 .534 0l7.568 3.784a.3.3 0 0 1 0 .535L8.267 8.165a.6.6 0 0 1-.534 0L.165 4.382a.299.299 0 0 1 0-.535z\"/><path d=\"m14.12 6.576 1.715.858c.22.11.22.424 0 .534l-7.568 3.784a.6.6 0 0 1-.534 0L.165 7.968a.299.299 0 0 1 0-.534l1.716-.858 5.317 2.659c.505.252 1.1.252 1.604 0z\"/></svg>", "grid": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-grid-fill\" viewBox=\"0 0 16 16\"><path d=\"M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zm8 0A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm-8 8A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm8 0A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5z\"/></svg>", "pie": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-pie-chart-fill\" viewBox=\"0 0 16 16\"><path d=\"M15.985 8.5H8.207l-5.5 5.5a8 8 0 0 0 13.277-5.5zM2 13.292A8 8 0 0 1 7.5.015v7.778zM8.5.015V7.5h7.485A8 8 0 0 0 8.5.015\"/></svg>", "check": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-check-circle-fill\" viewBox=\"0 0 16 16\"><path d=\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z\"/></svg>", "warn": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-exclamation-triangle-fill\" viewBox=\"0 0 16 16\"><path d=\"M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2\"/></svg>", "play": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-play-fill\" viewBox=\"0 0 16 16\"><path d=\"m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393\"/></svg>", "os": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" fill=\"currentColor\" class=\"bi bi-diamond-fill\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M6.95.435c.58-.58 1.52-.58 2.1 0l6.515 6.516c.58.58.58 1.519 0 2.098L9.05 15.565c-.58.58-1.519.58-2.098 0L.435 9.05a1.48 1.48 0 0 1 0-2.098z\"/></svg>"};
const I = n => ICONS[n] || '';

const DATA = {}, F = { currency: '', days: '30', from: '', to: '', open: false, game: '', platform: '', os: '', fplat: '' };
let page = 0, grain = 'campaign', topN = 5, sortKey = 'spend', sortDir = -1, charts = [], failed = [];
const PAGES = [['Executive<br>Overview', I('home')], ['Marketing<br>Performance', I('chart')], ['User Behavior', I('people')], ['Revenue &<br>Monetization', I('db')]];
const P = '#6952d7', L = '#c9bff5', P2 = '#8d7af0';

/* ===== ĐỌC CSV ===== */
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '').replace(/^sumof/, '');
const TEXT = ['date', 'game', 'os', 'platform', 'campaign', 'adset', 'ad', 'country', 'currency', 'campaignId', 'adsetId', 'adId'];
// Kiểm tra: ngày không hợp lệ (loại), số sai (null), thiếu cột, dòng trùng khóa (chỉ cảnh báo)
const BAD = {}, QA = {};
const NEED = { campaign: ['date', 'spend', 'impressions', 'clicks', 'installs', 'purchases', 'value'], eng: ['date', 'dau', 'sessions', 'events'], rev: ['date', 'currency', 'iap', 'adrev', 'viewers', 'purchases', 'puser'], level: ['date', 'levelStarts', 'levelEnds'] };
NEED.adset = NEED.ad = NEED.campaign;
function validate(key, head, map, rows) {
  const has = map.map(m => m[0]), good = rows.filter(v => /^\d{4}-\d{2}-\d{2}$/.test(v.date) && !isNaN(Date.parse(v.date)));
  const keys = good.map(v => ['date', 'os', 'platform', 'campaignId', 'adsetId', 'adId', 'country', 'currency'].map(k => v[k]).join('|'));
  const q = [['missing columns', NEED[key].filter(k => !has.includes(k)).join('/')], ['invalid-date rows removed', rows.length - good.length], ['bad numbers set to empty', BAD[key]], ['repeated keys', keys.length - new Set(keys).size]].filter(v => v[1]);
  QA[key] = q.map(v => `${v[0]}: ${v[1]}`).join(', ');
  return good;
}
function load(key, file) {
  return new Promise(done => Papa.parse(file || 'data/' + FILES[key], {
    download: !file, header: true, skipEmptyLines: true,
    complete: r => {
      const head = r.meta.fields || [];
      const map = Object.entries(COLS).map(([k, a]) => [k, head.find(h => a.map(norm).includes(norm(h)))]).filter(x => x[1]);
      DATA[key] = validate(key, head, map, r.data.map(row => Object.fromEntries(map.map(([k, h]) => {
        let v = String(row[h] ?? '').trim();
        if (k === 'date') v = /^\d{8}$/.test(v) ? v.replace(/(....)(..)(..)/, '$1-$2-$3') : v.slice(0, 10);
        else if (!TEXT.includes(k)) v = v === '' ? null : Number(v.replace(/,/g, ''));
        else if (k === 'currency') v = v.toUpperCase();
        else if (k === 'os') v = /^ios$/i.test(v) ? 'iOS' : /^android$/i.test(v) ? 'Android' : v;
        if (k === 'currency' && !v) v = 'Unknown';
        if (!TEXT.includes(k) && v != null && !Number.isFinite(v)) { v = null; BAD[key] = (BAD[key] || 0) + 1; }
        return [k, v];
      }))));
      done();
    },
    error: () => { DATA[key] = []; failed.push(FILES[key]); done(); }
  }));
}

/* ===== TÍNH TOÁN ===== */
const sum = (rows, k) => { const v = rows.map(r => r[k]).filter(Number.isFinite); return v.length ? v.reduce((a, b) => a + b, 0) : null; };
const div = (a, b) => a == null || !b ? null : a / b;
const group = (rows, k) => rows.reduce((m, r) => (r[k] != null && r[k] !== '' && (m[r[k]] ||= []).push(r), m), {});
const dates = rows => Object.keys(group(rows, 'date')).sort();
const addDays = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
const maxDate = key => (key ? DATA[key] || [] : Object.values(DATA).flat()).reduce((m, r) => r.date > m ? r.date : m, '');
const allDates = () => [...new Set(Object.values(DATA).flatMap(dates))].sort();
function setRange() {
  const d = allDates();
  if (!d.length || F.days === 'custom') return;
  F.to = d[d.length - 1];
  F.from = F.days === 'all' ? d[0] : d.find(v => v >= addDays(F.to, 1 - F.days));
}
// prev=true: kỳ liền trước cùng độ dài, chỉ khi có đủ dữ liệu
function get(key, prev, plat = F.platform) {
  const have = dates(DATA[key] || []);
  let lo = F.from, hi = F.to;
  if (prev) {
    const end = have[have.length - 1] < hi ? have[have.length - 1] : hi, n = (Date.parse(end) - Date.parse(lo)) / 864e5 + 1;
    hi = addDays(lo || '2000-01-01', -1); lo = addDays(lo || '2000-01-01', -n || 0);
    if (!(n > 0 && have[0] <= lo) || have.filter(d => d >= lo && d <= hi).length !== have.filter(d => d >= F.from && d <= end).length) return [];
  }
  const same = (r, k, v) => !v || r[k] === undefined || r[k] === v;
  return (DATA[key] || []).filter(r => r.date >= lo && r.date <= hi && same(r, 'os', F.os) && same(r, 'platform', plat) && (page === 0 || same(r, 'game', F.game)));
}
function mk(r) {
  const s = k => sum(r, k);
  return { spend: s('spend'), impressions: s('impressions'), clicks: s('clicks'), installs: s('installs'), purchases: s('purchases'), value: s('value'),
    ctr: div(s('clicks'), s('impressions')), cpi: div(s('spend'), s('installs')), cpc: div(s('spend'), s('clicks')), roas: div(s('value'), s('spend')), cpp: div(s('spend'), s('purchases')) };
}
function eng(r) {
  const n = dates(r).length, s = sum(r, 'sessions');
  return { dau: div(sum(r, 'dau'), n), sessions: s, events: sum(r, 'events'), spd: div(s, sum(r, 'dau')) };
}
function rv(r) {
  const c = group(r, 'currency'), per = f => Object.fromEntries(Object.entries(c).map(([k, x]) => [k, f(x)]));
  return { count: sum(r, 'purchases'), pud: sum(r, 'puser'), freq: div(sum(r, 'purchases'), sum(r, 'puser')),
    iap: per(x => sum(x, 'iap')), adrev: per(x => sum(x, 'adrev')), arpv: per(x => div(sum(x, 'adrev'), sum(x, 'viewers'))) };
}

/* ===== ĐỊNH DẠNG & THÀNH PHẦN ===== */
const fmt = (v, d = 0) => v == null ? '—' : v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const short = v => v == null ? '—' : Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(v);
const money = v => v == null ? '—' : '$' + fmt(v, 2);
const pct = (v, d = 1) => v == null ? '—' : fmt(v * 100, d) + '%';
const x = v => v == null ? '—' : fmt(v, 2) + 'x';
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
function delta(a, b, mode, lowerGood) {
  if (a == null || b == null || (!mode && !b)) return '<span>—</span>';
  const d = mode ? a - b : a / b - 1;
  const txt = mode === 'pp' ? fmt(Math.abs(d * 100), 2) + ' pp' : mode === 'abs' ? fmt(Math.abs(d), 2) : pct(Math.abs(d));
  return `<span class="${(d >= 0) !== !!lowerGood ? 'up' : 'down'}">${d >= 0 ? '↑ +' : '↓ -'}${txt}</span>`;
}
const box = (l, t, w, h, html, cls = '') => `<div class="card ${cls}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px">${html}</div>`;
const title = (icon, text) => `<h3><i>${icon}</i>${text}</h3>`;
const canvas = (id, h) => `<div class="cv" style="height:${h}px"><canvas id="${id}"></canvas></div>`;
const DEF = { 'ARPDAU': 'Daily ad revenue (USD) / daily DAU, same date and OS scope. DAU is summed across OS, so a user on both counts twice. Period line = total ad revenue / total DAU. IAP excluded.', 'CPI': 'SUM(Spend) / SUM(Installs)', 'Avg. CPI': 'SUM(Spend) / SUM(Installs)', 'CPC': 'SUM(Spend) / SUM(Clicks)', 'Avg. CPC': 'SUM(Spend) / SUM(Clicks)', 'ROAS': 'SUM(Purchase Value) / SUM(Spend). Attribution window not verified.', 'Weighted CTR': 'SUM(Clicks) / SUM(Impressions)', 'Cost / Purchase': 'SUM(Spend) / SUM(Purchases)', 'Average DAU': 'Daily sum of OS-level DAU, averaged over days. A user on both OS may be counted twice.', 'Sessions / DAU': 'Aggregate activity ratio: SUM(sessions) / SUM(daily OS-level DAU)', 'Purchasing User Days': 'SUM of daily purchasing users (user-days, not unique users)', 'Ad Revenue / Viewer Day': 'SUM(ad revenue) / SUM(daily ad viewers), selected currency. Not ARPDAU.', 'IAP Revenue (Raw)': 'Source value; unit not verified', 'Ad Revenue (Raw)': 'Source value in the selected currency' };
const info = n => DEF[n] ? ` <span class="info" title="${DEF[n]}">ⓘ</span>` : '';
const kpi = (pos, icon, name, value, dlt, id, two) => box(...pos, `<i>${icon}</i><div><p>${name}${info(name)}</p><strong class="${two ? 'two' : ''}">${value}</strong>${dlt}</div><div class="spark"><canvas id="${id}"></canvas></div>`, 'kpi');
const ins = (icon, text) => `<div class="ins"><i>${icon}</i><div>${text}</div></div>`;
const table = (heads, rows) => `<div class="scroll"><table><tr>${heads.map(h => `<th data-s="${h[1] || ''}">${h[0]}</th>`).join('')}</tr>${rows.length ? rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${heads.length}">—</td></tr>`}</table></div>`;
const funnel = (steps, scale) => steps.map(([n, v, p]) => `<div class="frow"><label>${n}</label><div class="track">${v == null ? '' : `<div class="bar" style="width:${scale ? Math.pow(v / (steps[0][1] || 1), .2) * 100 : Math.max(30, v / (steps[0][1] || v || 1) * 100)}%"></div>`}</div><b>${short(v)}${p === undefined ? '' : ` (${pct(p)})`}</b></div>`).join('');
const dm = d => d ? d.slice(8) + '/' + d.slice(5, 7) : '—';
function datePicker() {
  const d = allDates(), pick = k => `<select data-f="${k}">${d.map(v => `<option value="${v}" ${F[k] === v ? 'selected' : ''}>${dm(v)}/${v.slice(0, 4)}</option>`).join('')}</select>`;
  const P = [['7', 'Last 7 Days'], ['30', 'Last 30 Days'], ['all', 'All Available Dates']];
  const label = P.find(p => p[0] === F.days)?.[1] || (F.from === F.to ? dm(F.from) : `${dm(F.from)} – ${dm(F.to)}`);
  return `<div class="dp"><button class="pill" data-dp="1">${I('cal')} ${label} ▾</button>${F.open ? `<div class="pop">${P.map(p => `<button data-p="${p[0]}" class="${F.days === p[0] ? 'on' : ''}">${p[1]}</button>`).join('')}<label>From ${pick('from')}</label><label>To ${pick('to')}</label></div>` : ''}</div>`;
}
const currencies = () => [...new Set((DATA.rev || []).map(r => r.currency))].filter(Boolean).sort();
const SRC = [[['campaign', 'Marketing'], ['eng', 'Engagement']], [['campaign', 'Campaign'], ['adset', 'Adset'], ['ad', 'Ad']], [['eng', 'Engagement'], ['level', 'Level']], [['rev', 'Revenue']]];
function coverage() {
  const notes = [], tips = [];
  for (const [k, n] of SRC[page]) {
    const d = dates(DATA[k] || []);
    if (!d.length) { notes.push(`${n}: no data`); continue; }
    const last = d[d.length - 1], gaps = (Date.parse(last) - Date.parse(d[0])) / 864e5 + 1 - d.length, inSel = d.filter(v => v >= F.from && v <= F.to).length;
    notes.push(`${n} ${dm(d[0])}–${dm(last)}${gaps ? `, ${gaps} missing days` : ''}${!inSel ? ' (NO DATA in selection)' : F.to > last ? ` (ends ${dm(last)})` : ''}`);
    const nulls = Object.keys(DATA[k][0]).map(c => [c, DATA[k].filter(r => r[c] == null || r[c] === '' || r[c] === 'Unknown').length]).filter(v => v[1]);
    if (QA[k]) notes.push(`⚠ ${n}: ${QA[k]}`);
    tips.push(`${n}: ${d.length} days; empty values: ${nulls.map(v => v.join(' ')).join(', ') || 'none'}`);
  }
  if (page === 0 && F.platform) notes.push('Platform filter applies to marketing only');
  if (page === 3) notes.push(`${(DATA.rev || []).filter(r => r.currency === 'Unknown').length} rows lack currency; counts include all currencies`);
  if (page === 1 && grain === 'ad' && (DATA.ad || []).some(r => r.country && r.country.length > 2)) notes.push('Some country codes are not ISO');
  return `<div class="cov" title="${tips.join(' | ')}">Coverage: ${notes.join(' · ')} ⓘ</div>`;
}
const sel = (id, label, values, cur, cls = '') => `<select data-f="${id}" class="${cls}"><option value="">${label}</option>${values.map(v => `<option ${v === cur ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>`;
const uniq = k => [...new Set(Object.values(DATA).flat().map(r => r[k]).filter(Boolean))].sort();
const series = (rows, fn) => { const g = group(rows, 'date'); return Object.keys(g).sort().map(d => ({ d, v: fn(g[d]) })); };

function chart(id, type, labels, sets, opt = {}, plugins = []) {
  const el = document.getElementById(id);
  if (el) charts.push(new Chart(el, { type, data: { labels, datasets: sets }, plugins,
    options: { responsive: true, maintainAspectRatio: false, animation: false, devicePixelRatio: 2, plugins: { legend: { display: false } }, ...opt } }));
}
const spark = (id, s) => chart(id, 'line', s.map(p => p.d), [{ data: s.map(p => p.v), borderColor: P2, backgroundColor: '#8d7af033', fill: true, tension: .4, pointRadius: 0, borderWidth: 2 }], { scales: { x: { display: false }, y: { display: false } } });
const line = (id, s, name, extra = []) => chart(id, 'line', s.map(p => p.d.slice(5)), [{ label: name, data: s.map(p => p.v), borderColor: P, backgroundColor: '#8d7af022', fill: true, tension: .3, borderWidth: 2 }, ...extra], { scales: { y: { beginAtZero: true, ticks: { callback: short } }, x: { grid: { display: false } } } });
const donut = (id, labels, data, extra = {}) => chart(id, 'doughnut', labels, [{ data, backgroundColor: [P, L, P2], borderWidth: 0 }], { cutout: '70%', ...extra });
const bars = (id, labels, sets, opt = {}) => chart(id, 'bar', labels, sets.map((s, i) => ({ label: s[0], data: s[1], backgroundColor: [P, L, P2][i] })), { scales: { y: { beginAtZero: true, ticks: { callback: short } }, x: { grid: { display: false } } }, plugins: { legend: { align: 'end', labels: { boxWidth: 9, usePointStyle: true } } }, ...opt });
function shareDonut(id, rows, key, l, t, w, h, name) {
  const g = group(rows, 'os'), keys = Object.keys(g).sort(), v = keys.map(k => sum(g[k], key)), tot = v.reduce((a, b) => a + b, 0);
  const top = v.indexOf(Math.max(...v)), size = h - 55;
  return { html: box(l, t, w, h, title(I('os'), name) + `<div style="width:${size}px">${canvas(id, size)}</div><div class="center" style="left:${16 + size / 2}px;top:${40 + size / 2}px"><b>${tot ? pct(v[top] / tot) : '—'}</b>${tot ? keys[top] : ''}</div><div style="position:absolute;right:18px;top:${h / 2 - 20}px" class="legend">${keys.map((k, i) => `<p style="color:${i ? P2 : P}">● ${esc(k)}<br>${pct(div(v[i], tot))}</p>`).join('')}</div>`),
    draw: () => donut(id, keys, v) };
}
function header(name, sub, icon, filters, right = 1365) {
  const opts = { days: datePicker(),
    game: sel('game', 'All Games', uniq('game'), F.game), platform: sel('platform', 'All Platforms', uniq('platform'), F.platform), os: sel('os', 'All OS', uniq('os'), F.os) };
  const keys = [['campaign'], ['campaign'], ['eng'], ['rev']][page];
  filters.filter(f => f !== 'days' && !keys.some(k => DATA[k]?.[0]?.[f] !== undefined)).forEach(f => opts[f] = opts[f].replace('<select', '<select disabled title="Dữ liệu trang này không có cột tương ứng"'));
  const cur = page === 3 ? `<span class="fi">${I('dollar')}<select data-f="currency">${currencies().map(c => `<option ${c === F.currency ? 'selected' : ''}>${c}</option>`).join('')}</select></span>` : '';
  return coverage() + `<div class="hicon">${icon}</div><h1>${name}</h1><div class="sub">${sub}</div><div class="filters" style="right:${1456 - right}px">${filters.map(f => f === 'days' ? opts[f] : `<span class="fi">${I({ game: 'game', platform: 'stack', os: 'phone' }[f])}${opts[f]}</span>`).join('')}${cur}</div><div class="avatar">KS</div>`;
}

const nameOf = (row, g = grain) => g === 'campaign' ? row.campaign : `${row[g]} · ${row.campaign}`;

/* ===== INSIGHTS (rule-based) ===== */
// so trung bình nửa đầu và nửa sau của khoảng ngày đang chọn
function halves(rows, fn) {
  const d = dates(rows), h = Math.floor(d.length / 2);
  return h < 2 ? null : [d.slice(0, h), d.slice(-h)].map(s => fn(rows.filter(r => s.includes(r.date)), h));
}
const rel = (a, b) => a == null || b == null || !a ? null : b / a - 1;
const sg = v => v == null ? 'n/a' : (v >= 0 ? '+' : '') + pct(v);
const chg = (rows, k) => { const h = halves(rows, (r, n) => div(sum(r, k), n)); return h && rel(...h); };
function odd(rows, fn, name, f) {
  const s = series(rows, fn).filter(p => p.v != null);
  if (s.length < 5) return 'Fewer than 5 days with data: no unusual-day check.';
  const m = s.reduce((a, p) => a + p.v, 0) / s.length, sd = Math.sqrt(s.reduce((a, p) => a + (p.v - m) ** 2, 0) / s.length);
  const p = s.reduce((a, q) => Math.abs(q.v - m) > Math.abs(a.v - m) ? q : a);
  return `${dm(p.d)}: ${name} <b>${f(p.v)}</b>, ${sg(rel(m, p.v))} vs daily average (${Math.abs(p.v - m) >= 2 * sd ? 'unusual' : 'largest gap, within normal range'}).`;
}
const rank = (rows, key, metric) => Object.entries(group(rows, key)).map(([n, r]) => [n, mk(r)[metric]]).filter(v => v[1] != null).sort((a, b) => b[1] - a[1]);
const few = 'Select at least 4 days to compare trends.';
const list = (items, icons = ['trend', 'funnel', 'chart', 'warn']) => items.map((t, i) => ins(I(icons[i % 4]), t)).join('');

const share = (items, k, i) => div(i[k], sum(items, k));
const mean = a => a.reduce((p, q) => p + q, 0) / a.length;
function gap(items) { // entity có tỷ trọng value thấp hơn spend nhiều nhất
  const t = { s: sum(items, 'spend'), v: sum(items, 'value') };
  return t.s && t.v ? items.map(i => ({ ...i, ss: i.spend / t.s, vs: i.value / t.v })).sort((a, b) => (a.vs - a.ss) - (b.vs - b.ss))[0] : null;
}
const byKey = (rows, k) => Object.entries(group(rows, k)).map(([name, r]) => ({ name, ...mk(r) }));
function overviewInsights(rows, a) {
  if (!rows.length) return list(['No marketing data in this selection.']);
  const h = halves(rows, mk), os = byKey(rows, 'os').sort((p, q) => q.installs - p.installs), g = gap(byKey(rows, 'platform')), dau = chg(get('eng'), 'dau'), sp = chg(rows, 'spend');
  return list([h ? `2nd half vs 1st: ROAS <b>${x(h[0].roas)} → ${x(h[1].roas)}</b>, CPI ${money(h[0].cpi)} → ${money(h[1].cpi)}.` : few,
    os.length > 1 ? `<b>${esc(os[0].name)}</b> brings most installs; CPI ${money(os[0].cpi)} vs ${money(os[1].cpi)} on ${esc(os[1].name)}.` : 'Only one OS in this selection.',
    g ? `${esc(g.name)}: <b>${pct(g.ss)}</b> of spend, ${pct(g.vs)} of purchase value (largest platform gap).` : '—',
    sp != null && dau != null ? `Spend ${sg(sp)} and DAU ${sg(dau)} over the same halves. Timing only; no attribution data.` : few]);
}
function marketingInsights(rows, items, a) {
  if (!items.length) return list(['No data in this selection.']);
  const sorted = [...items].sort((p, q) => q.spend - p.spend);
  let acc = 0, n = 0; while (n < sorted.length && acc < .8 * a.spend) acc += sorted[n++].spend;
  const ok = items.filter(i => i.purchases >= MIN_PURCHASES), g = gap(ok), low = items.filter(i => i.roas < a.roas);
  const byCpi = ok.filter(i => i.cpi != null).sort((p, q) => p.cpi - q.cpi);
  const med = [...ok].sort((p, q) => p.cpi - q.cpi)[Math.floor(ok.length / 2)]?.cpi, high = ok.filter(i => i.cpi > 1.5 * med);
  const c = grain === 'ad' ? byKey(rows, 'country').filter(i => i.purchases >= MIN_PURCHASES).sort((p, q) => q.roas - p.roas) : byKey(rows, 'platform').sort((p, q) => q.roas - p.roas);
  return list([`Concentration: <b>${n} of ${items.length}</b> ${grain}s take 80% of spend.`,
    g ? `${esc(g.name)}: <b>${pct(g.ss)}</b> of spend vs ${pct(g.vs)} of value (ROAS ${x(g.roas)}).` : `No ${grain} reaches ${MIN_PURCHASES} purchases.`,
    `${low.length} ${grain}s are below overall ROAS ${x(a.roas)}, with ${pct(div(sum(low, 'spend'), a.spend))} of spend. ${high.length} have CPI above 1.5× median.`,
    `Not ranked: ${items.length - ok.length} with under ${MIN_PURCHASES} purchases (too little volume to rank).`,
    byCpi.length ? `CPI extremes: ${esc(byCpi[0].name)} ${money(byCpi[0].cpi)}, ${esc(byCpi[byCpi.length - 1].name)} ${money(byCpi[byCpi.length - 1].cpi)}.` : '—',
    c.length > 1 ? `${grain === 'ad' ? 'Country' : 'Platform'} ROAS: ${esc(c[0].name)} ${x(c[0].roas)} vs ${esc(c[c.length - 1].name)} ${x(c[c.length - 1].roas)}.` : '—'], ['chart', 'warn', 'trend', 'bulb']);
}
function behaviorInsights(rows) {
  if (!rows.length) return list(['No engagement data in this selection.']);
  const eps = r => div(sum(r, 'events'), sum(r, 'sessions')), h = halves(rows, r => [eng(r).spd, eps(r)]), d = series(rows, r => sum(r, 'dau')).map(p => p.v), m = mean(d);
  const os = Object.entries(group(rows, 'os')).map(([n, r]) => [n, eng(r).spd, eps(r)]);
  return list([`DAU volatility (std dev / mean): <b>${pct(Math.sqrt(mean(d.map(v => (v - m) ** 2))) / m)}</b>.`,
    h ? `2nd half vs 1st: sessions/DAU ${fmt(h[0][0], 2)} → ${fmt(h[1][0], 2)}, events/session ${fmt(h[0][1], 1)} → <b>${fmt(h[1][1], 1)}</b>.` : few,
    os.length > 1 ? `OS gap: ${os.map(o => `${esc(o[0])} ${fmt(o[1], 2)} sessions/DAU, ${fmt(o[2], 1)} events/session`).join('; ')}.` : 'Only one OS in this selection.'], ['chart', 'trend', 'phone']);
}
function revenueInsights(rows, c) {
  const one = rows.filter(r => r.currency === c);
  if (!one.length) return list([`No ${c || 'revenue'} data in this selection.`]);
  const os = Object.entries(group(one, 'os')).map(([n, r]) => [n, sum(r, 'iap') ?? 0]).sort((a, b) => b[1] - a[1]), tot = os.reduce((p, o) => p + o[1], 0);
  return list([`${c} only, 2nd half vs 1st: IAP ${sg(chg(one, 'iap'))}, ad revenue ${sg(chg(one, 'adrev'))}.`,
    chg(rows, 'purchases') == null ? few : `Purchases (all currencies) ${sg(chg(rows, 'purchases'))} over the same split.`,
    tot ? `<b>${esc(os[0][0])}</b> holds ${pct(os[0][1] / tot)} of ${c} IAP.` : `No ${c} IAP in this selection.`,
    (h => h ? `Purchases per purchasing user-day: ${fmt(h[0], 2)} → ${fmt(h[1], 2)}.` : few)(halves(rows, v => div(sum(v, 'purchases'), sum(v, 'puser')))),
    odd(one, r => sum(r, 'iap'), c + ' IAP (raw)', v => fmt(v))], ['trend', 'cart', 'phone', 'cart']);
}

/* ===== 4 TRANG ===== */
// ARPDAU theo ngày = Ad Revenue (USD) / DAU, cùng ngày và cùng tập OS. Thiếu một phía của bất kỳ OS nào thì để trống.
function arpdauByDay(rev, engagement) {
  const usd = group(rev.filter(v => v.currency === 'USD'), 'date'), act = group(engagement, 'date');
  return allDates().filter(d => d >= F.from && d <= F.to).map(date => {
    const a = usd[date] || [], e = act[date] || [];
    const ok = e.length && e.every(v => v.dau != null && a.some(u => u.os === v.os && u.adrev != null)) && a.every(u => u.adrev == null || e.some(v => v.os === u.os));
    const ad = ok ? sum(a, 'adrev') : null, dau = ok ? sum(e, 'dau') : null;
    return { date, ad, dau, v: div(ad, dau) };
  });
}

const VIEWS = [
function overview() {
  const rows = get('campaign'), a = mk(rows), b = mk(get('campaign', 1)), e = get('eng'), u = eng(e), up = eng(get('eng', 1)), f = mk(get('campaign'));
  const daily = series(rows, mk), sp = k => daily.map(p => ({ d: p.d, v: p.v[k] }));
  const os = shareDonut('os', e, 'dau', 138, 568, 312, 212, 'OS Share');
  const plats = Object.entries(group(rows, 'platform')), share = k => plats.map(([, r]) => (div(sum(r, k), a[k]) ?? 0) * 100);
  const lead = plats.map(([n, r]) => [n, sum(r, 'spend')]).sort((p, q) => q[1] - p[1])[0];
  const K = [[I('mega'), 'Total Spend', 'spend', money, 138, 254], [I('gift'), 'Total Purchase Value', 'value', money, 400, 254], [I('dollar'), 'CPI', 'cpi', money, 662, 254, 1], [I('cursor'), 'CPC', 'cpc', money, 923, 255, 1], [I('chart'), 'ROAS', 'roas', x, 1186, 257]];
  const html = header('Executive Overview', 'Key performance highlights across marketing, user behavior and monetization', I('grid'), ['days', 'os', 'platform'])
    + K.map(([i, n, k, fn, l, w, low]) => kpi([l, 107, w, 118], i, n, fn(a[k]), delta(a[k], b[k], '', low), 's' + k)).join('')
    + box(138, 236, 664, 319, title(I('funnel'), 'Aggregate Acquisition Ratios' + '<span class="info" title="CTR = Clicks/Impressions; Install rate = Installs/Clicks; Purchase rate = Purchases/Installs. Aggregate totals, not one user cohort. Bar widths are compressed, not to scale."> ⓘ</span>') + sel('platform', 'All Platforms', uniq('platform'), F.platform, 'mini') + '<div style="margin-top:14px">' + funnel([['Impressions', f.impressions], ['Clicks', f.clicks, f.ctr], ['Installs', f.installs, div(f.installs, f.clicks)], ['Purchases', f.purchases, div(f.purchases, f.installs)]], true) + '</div>')
    + box(811, 236, 632, 319, title(I('people'), 'User Behavior Overview') + `<div class="tiles">${[['Average DAU', fmt(u.dau), 'dau', 'person'], ['Total Sessions', short(u.sessions), 'sessions', 'db'], ['Sessions / DAU', fmt(u.spd, 1), 'spd', 'monitor']].map(([n, v, k, ic]) => `<div><em>${I(ic)}</em>${n}${info(n)}<strong>${v}</strong>${delta(u[k], up[k])}</div>`).join('')}</div><h3><i>${I('trend')}</i>DAU Trend</h3>` + canvas('dau', 145))
    + os.html
    + box(458, 568, 537, 212, title(I('chart'), 'Ad Platform Performance') + canvas('plat', 162))
    + box(1003, 568, 440, 212, title(I('bulb'), 'Key Insights') + '<span class="link" data-go="1">View Details →</span>'
      + overviewInsights(rows, a));
  return [html, () => { K.forEach(k => spark('s' + k[2], sp(k[2]))); line('dau', series(e, r => sum(r, 'dau')), 'DAU'); os.draw(); bars('plat', plats.map(p => p[0]), [['Spend', share('spend')], ['Purchases', share('purchases')]], { scales: { y: { beginAtZero: true, ticks: { callback: v => v + '%' } } } }); }];
},
function marketing() {
  const rows = get(grain), a = mk(rows), b = mk(get(grain, 1)), label = { campaign: 'Campaign', adset: 'Adset', ad: 'Ad' }[grain];
  const items = Object.values(group(rows, grain + 'Id')).map(r => ({ name: nameOf(r[0]), ...mk(r) }));
  const top = items.filter(i => i.roas != null).sort((p, q) => q.roas - p.roas).slice(0, topN);
  const sorted = [...items].sort((p, q) => sortKey === 'name' ? sortDir * p.name.localeCompare(q.name) : sortDir * ((p[sortKey] ?? -1) - (q[sortKey] ?? -1)));
  const daily = series(rows, mk), worst = items.filter(i => i.cpi != null).sort((p, q) => q.cpi - p.cpi)[0];
  const K = [[I('cursor'), 'Weighted CTR', 'ctr', v => pct(v, 2), 138, 252, 'pp'], [I('db'), 'Avg. CPI', 'cpi', money, 398, 246, 'abs', 1], [I('mouse'), 'Avg. CPC', 'cpc', money, 652, 252, 'abs', 1], [I('chart'), 'ROAS', 'roas', x, 912, 256, 'abs'], [I('cart'), 'Cost / Purchase', 'cpp', money, 1176, 261, 'abs', 1]];
  const html = header('Marketing Performance', 'Analyze advertising performance across Campaigns, Adsets and Ads', I('mega'), ['days', 'game', 'platform', 'os'], 1349)
    + `<div class="tabs">${['campaign', 'adset', 'ad'].map(g => `<button data-g="${g}" class="${g === grain ? 'on' : ''}">${g[0].toUpperCase() + g.slice(1)}</button>`).join('')}</div>`
    + K.map(([i, n, k, fn, l, w, m, low]) => kpi([l, 154, w, 103], i, n, fn(a[k]), delta(a[k], b[k], m, low), 's' + k)).join('')
    + box(138, 271, 578, 281, title(I('trophy'), `Top ${label}s by ROAS`) + `<select data-f="top" class="mini">${[5, 10].map(n => `<option value="${n}" ${n === topN ? 'selected' : ''}>Top ${n}</option>`).join('')}</select>` + canvas('top', 228))
    + box(724, 271, 713, 281, title(I('trend'), 'Spend vs ROAS — Efficiency Distribution') + '<div class="note">High efficiency<br>(ROAS > 0.5x)</div>' + canvas('scatter', 232))
    + box(138, 565, 891, 212, title(I('table'), `${label} Performance Details`) + table([[label + ' Name', 'name'], ['Spend (USD)', 'spend'], ['CTR', 'ctr'], ['CPI (USD)', 'cpi'], ['ROAS', 'roas'], ['Purchases', 'purchases']], sorted.map(i => [esc(i.name), money(i.spend), pct(i.ctr, 2), money(i.cpi), x(i.roas), fmt(i.purchases)])))
    + box(1036, 565, 401, 212, title(I('bulb'), 'Insights') + '<span class="link" data-go="0">View Details →</span>'
      + marketingInsights(rows, items, a));
  return [html, () => {
    K.forEach(k => spark('s' + k[2], daily.map(p => ({ d: p.d, v: p.v[k[2]] }))));
    bars('top', top.map(i => i.name.length > 38 ? i.name.slice(0, 37) + '…' : i.name), [['ROAS', top.map(i => i.roas)]], { indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true } } });
    const sets = [grain].map((g, n) => ({ label: g[0].toUpperCase() + g.slice(1), backgroundColor: P + '88', hoverRadius: 2,
      data: Object.values(group(get(g), g + 'Id')).map(r => { const m = mk(r); return { x: m.spend, y: m.roas, name: nameOf(r[0], g), r: 3 }; }).filter(p => p.x != null && p.y != null) }));
    const max = Math.max(1, ...sets.flatMap(s => s.data.map(p => p.x)));
    sets.forEach(s => s.data.forEach(p => p.r = 3));
    chart('scatter', 'bubble', [], sets, { plugins: { legend: { align: 'end', labels: { usePointStyle: true, boxWidth: 8 } }, tooltip: { callbacks: { label: c => `${c.raw.name}: ${money(c.raw.x)}, ${x(c.raw.y)}` } } }, scales: { x: { min: 0, title: { display: true, text: 'Spend (USD)' }, ticks: { callback: short } }, y: { min: 0, suggestedMax: 1.5, title: { display: true, text: 'ROAS' } } } },
      [{ id: 'guides', afterDraw: c => { const g = c.ctx, A = c.chartArea, y = c.scales.y.getPixelForValue(.5), mid = (A.left + A.right) / 2; g.save(); g.setLineDash([4, 4]); g.strokeStyle = '#8d7af0'; g.beginPath(); g.moveTo(A.left, y); g.lineTo(A.right, y); g.moveTo(mid, A.top); g.lineTo(mid, A.bottom); g.stroke(); g.restore(); } }]);
  }];
},
function behavior() {
  const rows = get('eng'), a = eng(rows), b = eng(get('eng', 1)), daily = series(rows, eng), lv = get('level'), lp = get('level', 1);
  const d = series(rows, r => sum(r, 'dau')), ma = d.map((_, i) => div(sum(d.slice(Math.max(0, i - 6), i + 1), 'v'), Math.min(i + 1, 7)));
  const os = Object.entries(group(rows, 'os')), share = shareDonut('os', rows, 'dau', 1131, 197, 309, 224, 'OS Share');
  // X = ngày, Y = thứ. Thang màu min–max trên các ngày đang chọn để thấy được khác biệt.
  const span = allDates().filter(v => v >= F.from && v <= F.to), vals = d.map(p => p.v).filter(v => v != null);
  const lo = Math.min(...vals), hi = Math.max(...vals), wk = v => (new Date(v).getUTCDay() + 6) % 7;
  const tone = v => .1 + .9 * (hi > lo ? (v - lo) / (hi - lo) : .5);
  const cell = (day, row) => {
    if (wk(day) !== row) return '<i></i>';
    const v = d.find(p => p.d === day)?.v;
    if (v == null) return `<span class="nodata" title="${dm(day)}: no data"></span>`;
    return `<span title="${day}: DAU ${fmt(v)}" style="background:rgba(105,82,215,${tone(v)});color:${tone(v) > .5 ? '#fff' : 'var(--ink)'}">${span.length <= 16 ? fmt(v) : ''}</span>`;
  };
  const step = Math.ceil(span.length / 16) || 1;
  const heat = vals.length ? `<div class="heatx" style="--n:${span.length}">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((n, row) => `<b>${n}</b>` + span.map(day => cell(day, row)).join('')).join('')}<b></b>${span.map((day, k) => `<em>${k % step ? '' : day.slice(8)}</em>`).join('')}</div><div class="scale">DAU ${fmt(lo)} <u></u> ${fmt(hi)} · ${dm(span[0])}–${dm(span[span.length - 1])}</div>` : '<p class="nomix">No engagement data in this selection.</p>';
  const steps = ['levelStarts', 'levelEnds', 'startUsers', 'endUsers'].map((k, i) => [['Level Starts', 'Level Ends', 'Start Users', 'End Users'][i], sum(lv, k)]);
  const K = [[I('people'), 'Average DAU', 'dau', fmt, 133, 309], [I('cal'), 'Total Sessions', 'sessions', short, 448, 306], [I('star'), 'Total Events', 'events', short, 760, 328], [I('game'), 'Sessions / DAU', 'spd', v => fmt(v, 1), 1095, 345]];
  const top = os.map(([n, r]) => [n, eng(r).spd]).filter(v => v[1] != null).sort((p, q) => q[1] - p[1])[0];
  const lsChange = delta(steps[0][1], sum(lp, 'levelStarts'));
  const table5 = Object.entries(group(rows, 'date')).sort().reverse().map(([day, r]) => { const m = eng(r); return [day, fmt(m.dau), fmt(m.sessions), fmt(m.events), fmt(m.spd, 1), fmt(sum(r, 'firstOpen')), fmt(sum(r, 'sessionStart'))]; });
  const html = header('User Behavior', 'Analyze player behavior and engagement metrics in King Studio games', I('people'), ['days', 'game', 'os'])
    + K.map(([i, n, k, fn, l, w]) => kpi([l, 85, w, 105], i, n, fn(a[k]), delta(a[k], b[k]), 's' + k)).join('')
    + box(133, 197, 593, 224, title(I('trend'), 'DAU Trend') + canvas('dau', 175))
    + box(733, 197, 391, 224, title(I('chart'), 'Sessions & DAU by OS') + canvas('byos', 175))
    + share.html
    + box(133, 429, 402, 182, title(I('cal'), 'Daily Activity Heatmap') + heat)
    + box(543, 429, 371, 182, title(I('funnel'), 'Level Activity Summary') + `<div class="small">${funnel(steps.map(v => v), false)}</div>`)
    + box(921, 429, 519, 182, title(I('bulb'), 'Product Usage Insights')
      + behaviorInsights(rows))
    + box(133, 619, 836, 162, title(I('table'), 'Daily Behavior Metrics') + table(['Date', 'DAU', 'Total Sessions', 'Total Events', 'Sessions / DAU', 'First Open Users', 'Session Start Users'].map(h => [h]), table5))
    + box(976, 619, 464, 162, title(I('chart'), 'Key Takeaways')
      + list([(d => d.length ? `Events peaked ${dm(d[0].d)} (${short(d[0].v)}), lowest ${dm(d[d.length - 1].d)} (${short(d[d.length - 1].v)}).` : 'No data.')(series(rows, r => sum(r, 'events')).sort((p, q) => q.v - p.v)), `First-open users ${sg(chg(rows, 'firstOpen'))}, session-start users ${sg(chg(rows, 'sessionStart'))} (2nd half vs 1st).`,
        `Level starts ${sg(chg(lv, 'levelStarts'))}, level ends ${sg(chg(lv, 'levelEnds'))} over the same split.`,
        'These are statistical observations, not proof of cause.'], ['check', 'check', 'check', 'check']));
  return [html, () => {
    K.forEach(k => spark('s' + k[2], daily.map(p => ({ d: p.d, v: p.v[k[2]] }))));
    line('dau', d, 'DAU', [{ label: '7D MA', data: ma, borderColor: L, pointRadius: 0, tension: .3 }]);
    const names = os.map(o => o[0]), per = names.map((n, i) => { const m = eng(os[i][1]); return [n, [m.sessions, m.dau]]; });
    bars('byos', ['Sessions', 'DAU'], per); share.draw();
  }];
},
function revenue() {
  const rows = get('rev'), a = rv(rows), b = rv(get('rev', 1)), days = Object.keys(group(rows, 'date')).sort();
  const curs = currencies();
  if (!curs.includes(F.currency)) F.currency = [...curs].sort((p, q) => (DATA.rev || []).filter(r => r.currency === q).length - (DATA.rev || []).filter(r => r.currency === p).length)[0] || '';
  const main = F.currency, one = rows.filter(r => r.currency === main);
  const money1 = k => fmt(sum(one, k), 2), arpv = r => div(sum(r, 'adrev'), sum(r, 'viewers'));
  const os = shareDonut('os', rows, 'purchases', 652, 208, 294, 218, 'Purchase Share by OS');
  const byos = Object.entries(group(one, 'os'));
  const arp = arpdauByDay(rows, get('eng')), valid = arp.filter(p => p.v != null), period = div(sum(valid, 'ad'), sum(valid, 'dau'));
  const hiV = Math.max(...valid.map(p => p.v)), loV = Math.min(...valid.map(p => p.v));
  const mark = (p, a, b, c) => hiV === loV ? c : p.v === hiV ? a : p.v === loV ? b : c;
  const K = [[I('cart'), 'Purchase Count', fmt(a.count), delta(a.count, b.count), 135, 227], [I('people'), 'Purchasing User Days', fmt(a.pud), delta(a.pud, b.pud), 370, 214],
    [I('dollar'), 'IAP Revenue (Raw)', `${main} ${money1('iap')}`, delta(sum(one, 'iap'), sum(get('rev', 1).filter(r => r.currency === main), 'iap')), 592, 279, 1], [I('play'), 'Ad Revenue (Raw)', `${main} ${money1('adrev')}`, delta(sum(one, 'adrev'), sum(get('rev', 1).filter(r => r.currency === main), 'adrev')), 879, 297, 1], [I('star'), 'Ad Revenue / Viewer Day', `${main} ${fmt(arpv(one), 4)}`, delta(arpv(one), arpv(get('rev', 1).filter(r => r.currency === main))), 1184, 256, 1]];
  const html = header('Revenue & Monetization', 'Track in-app purchase and ad monetization performance', I('db'), ['days', 'game', 'platform', 'os'])
    + K.map(([i, n, v, dl, l, w, two], j) => kpi([l, 89, w, 111], i, n, v, dl, 'r' + j, two)).join('')
    + box(135, 208, 509, 218, title(I('chart'), `IAP Revenue Trend (${main}, raw)`) + canvas('trend', 170))
    + os.html
    + box(954, 208, 486, 218, title(I('trend'), 'Purchase Count Trend') + canvas('count', 170))
    + box(135, 434, 372, 174, title(I('chart'), `IAP Revenue by OS (${main}, raw)`) + canvas('byos', 126))
    + box(515, 434, 321, 174, title(I('cart'), 'Purchases per Purchasing User Day') + canvas('gauge', 110) + `<div class="center" style="left:160px;top:125px"><b>${fmt(a.freq, 2)}</b>${delta(a.freq, b.freq)}</div>`)
    + box(844, 434, 290, 174, `<h3 class="wrap">Ad Revenue per Daily Active User (ARPDAU)${info('ARPDAU')}</h3>` + (main !== 'USD' ? '<p class="nomix">ARPDAU is shown in USD only. No currency conversion is applied.</p>' : !valid.length ? '<p class="nomix">Not enough matching ad revenue and DAU data.</p>' : canvas('arpdau', 102) + `<div class="scale">USD per DAU · DAU summed by OS · - - period ${fmt(period, 4)}</div>`))
    + box(1143, 434, 297, 344, title(I('bulb'), 'Insights') + '<span class="link" data-go="0">View Details →</span>'
      + revenueInsights(rows, main))
    + box(135, 616, 999, 162, title(I('table'), 'Revenue Details') + table(['Date', 'OS', 'Currency', 'Purchases', 'Purchasing Users', 'IAP Revenue Raw', 'Ad Revenue Raw'].map(h => [h]),
      [...one].sort((p, q) => q.date.localeCompare(p.date)).slice(0, 200).map(r => [r.date, esc(r.os || '—'), esc(r.currency || '—'), fmt(r.purchases), fmt(r.puser), fmt(r.iap, 2), fmt(r.adrev, 2)])));
  const day = fn => days.map(d => fn(rows.filter(r => r.date === d)));
  return [html, () => {
    [r => sum(r, 'purchases'), r => sum(r, 'puser'), r => sum(r.filter(v => v.currency === main), 'iap'), r => sum(r.filter(v => v.currency === main), 'adrev'), r => arpv(r.filter(v => v.currency === main))]
      .forEach((fn, i) => spark('r' + i, series(rows, fn)));
    bars('trend', days.map(d => d.slice(5)), [main].map(c => [c, day(r => sum(r.filter(v => v.currency === c), 'iap'))]));
    os.draw(); line('count', series(rows, r => sum(r, 'purchases')), 'Purchases');
    bars('byos', byos.map(o => o[0]), [['IAP', byos.map(o => sum(o[1], 'iap'))]], { indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, ticks: { callback: short } } } });
    if (a.freq != null) donut('gauge', [], [a.freq, Math.max(2, Math.ceil(a.freq)) - a.freq], { rotation: -90, circumference: 180 });
    chart('arpdau', 'line', arp.map(p => dm(p.date)), [
      { data: arp.map(p => p.v), borderColor: P, backgroundColor: '#8d7af02e', fill: true, tension: .25, borderWidth: 2, spanGaps: false,
        pointRadius: arp.map(p => mark(p, 4, 4, valid.length > 20 ? 0 : 2)), pointBackgroundColor: arp.map(p => mark(p, '#16a679', '#d4536a', P)), pointBorderColor: arp.map(p => mark(p, '#16a679', '#d4536a', P)) },
      { data: arp.map(() => period), borderColor: '#748097', borderDash: [4, 4], borderWidth: 1, pointRadius: 0, pointHoverRadius: 0 }],
      { interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false }, tooltip: { filter: c => c.datasetIndex === 0, callbacks: { title: c => c.length ? arp[c[0].dataIndex].date : '', label: c => { const p = arp[c.dataIndex]; return [`Ad Revenue: USD ${fmt(p.ad, 2)}`, `DAU: ${fmt(p.dau)}`, `ARPDAU: USD ${fmt(p.v, 4)}`]; } } } },
        scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 6, maxRotation: 0, font: { size: 9 } } }, y: { beginAtZero: true, ticks: { maxTicksLimit: 4, callback: v => '$' + v.toFixed(2), font: { size: 9 } } } } });
  }];
}];

/* ===== RENDER & SỰ KIỆN ===== */
function render() {
  charts.forEach(c => c.destroy()); charts = [];
  document.querySelector('nav').innerHTML = PAGES.map((p, i) => `<button data-go="${i}" class="${i === page ? 'on' : ''}"><i>${p[1]}</i><span>${p[0]}</span></button>`).join('');
  document.getElementById('updated').textContent = maxDate() || '—';
  setRange();
  const [html, draw] = VIEWS[page]();
  document.getElementById('page').innerHTML = html;
  draw();
  if (failed.length) document.getElementById('page').insertAdjacentHTML('beforeend', `<div class="warnbar">Chưa đọc được CSV: ${failed.join(', ')}. Đặt file vào thư mục data/ và chạy bằng local server.</div>`);
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-dp]')) { F.open = !F.open; return render(); }
  const p = e.target.closest('[data-p]');
  if (p) { F.days = p.dataset.p; F.open = false; return render(); }
  if (F.open && !e.target.closest('.dp') && e.target.isConnected) { F.open = false; render(); }
  const t = e.target.closest('[data-go],[data-g],[data-s]');
  if (!t) return;
  const { go, g, s } = t.dataset;
  if (go) page = +go;
  else if (g) grain = g;
  else if (s) { sortDir = sortKey === s ? -sortDir : -1; sortKey = s; }
  else return;
  render();
});
document.addEventListener('change', e => {
  const k = e.target.dataset.f;
  if (!k) return;
  if (k === 'top') topN = +e.target.value;
  else F[k] = e.target.value;
  if (k === 'from' || k === 'to') { F.days = 'custom'; if (F.from > F.to) F[k === 'from' ? 'to' : 'from'] = F[k]; }
  render();
});
function fit() {
  const s = Math.max(.65, Math.min(innerWidth / 1456, innerHeight / 819)), st = document.getElementById('stage');
  document.getElementById('app').style.transform = `scale(${s})`;
  st.style.width = 1456 * s + 'px'; st.style.height = 819 * s + 'px';
}
addEventListener('resize', fit);
fit();
Chart.defaults.font.size = 10;
render();
Promise.all(Object.keys(FILES).map(k => load(k))).then(render);
// preview.html: chọn CSV trực tiếp từ máy
document.getElementById('csv')?.addEventListener('change', async e => {
  for (const f of e.target.files) {
    const key = Object.keys(FILES).find(k => FILES[k] === f.name);
    if (key) { failed = failed.filter(n => n !== f.name); await load(key, f); }
  }
  render();
});
