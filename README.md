# King Studio Analytics Dashboard

Dashboard phân tích dữ liệu marketing và hành vi người dùng cho King Studio, được xây dựng nhằm trực quan hóa dữ liệu từ Data Warehouse, hỗ trợ theo dõi hiệu quả quảng cáo, phân tích hành vi người chơi và đánh giá các chỉ số kinh doanh.

<p align="center">
  <a href="https://thaovy4505-svg.github.io/King-studio-dashbroad/">
    <img src="https://img.shields.io/badge/Live_Dashboard-Xem_Dashboard-7952D6?style=for-the-badge" alt="Live Dashboard">
  </a>
  <a href="https://github.com/thaovy4505-svg/King-studio-data-platform">
    <img src="https://img.shields.io/badge/Data_Platform-GitHub-181717?style=for-the-badge&logo=github" alt="Data Platform">
  </a>
</p>

---

## 1. Tổng quan dự án

King Studio Analytics Dashboard là dashboard trực quan hóa dữ liệu được phát triển như lớp phân tích và trình bày dữ liệu của King Studio Data Platform.

Dashboard sử dụng dữ liệu đã được xử lý và tổng hợp từ Gold Layer trên Google BigQuery, phục vụ các nhu cầu phân tích:

- Theo dõi hiệu quả hoạt động marketing.
- Đánh giá hiệu suất quảng cáo theo Campaign, Adset và Ad.
- Phân tích hành vi tương tác của người dùng.
- Theo dõi các chỉ số engagement và revenue.
- Phân tích tiến trình người chơi thông qua Level Funnel.
- Hỗ trợ phát hiện xu hướng và đánh giá hiệu quả hoạt động.

### Mục tiêu

- Chuyển đổi dữ liệu phân tích thành các biểu đồ và KPI trực quan.
- Xây dựng giao diện dashboard có cấu trúc rõ ràng, dễ theo dõi.
- Hỗ trợ phân tích dữ liệu marketing và user behavior trên cùng một hệ thống.
- Cung cấp các góc nhìn phù hợp cho việc đánh giá hiệu quả quảng cáo và hoạt động kinh doanh.
- Xây dựng một sản phẩm Data Analytics có thể truy cập trực tuyến phục vụ portfolio.

---

## 2. Live Dashboard

🌐 **Dashboard trực tuyến:**

[King Studio Analytics Dashboard](https://thaovy4505-svg.github.io/King-studio-dashbroad/)

💻 **Source Code:**

[King Studio Dashboard Repository](https://github.com/thaovy4505-svg/King-studio-dashbroad)

⚙️ **Data Platform:**

[King Studio Data Platform](https://github.com/thaovy4505-svg/king-studio-data-platform)

---

## 3. Dashboard Modules

Dashboard được tổ chức thành bốn trang phân tích chính.

### 3.1. Overview

Cung cấp góc nhìn tổng quan về hiệu quả marketing và hoạt động người dùng.

Các chỉ số chính:

- Total Spend
- Total Installs
- CPI
- ROAS
- Average DAU
- Total Sessions
- Sessions per DAU

Trang Overview giúp theo dõi các chỉ số quan trọng và đánh giá nhanh tình hình hoạt động của hệ thống.

### 3.2. User Behaviour

Phân tích hành vi người dùng Candy Crush Saga dựa trên dữ liệu sự kiện được thu thập từ Firebase Analytics / BigQuery.

Các nội dung phân tích:

- User Engagement
- Daily Active Users (DAU)
- Sessions
- Session Frequency
- User Revenue
- Level Funnel
- User Behaviour Trends
- Phân tích theo hệ điều hành

Trang này hỗ trợ đánh giá mức độ tương tác, hành vi chơi game và tiến trình của người dùng.

### 3.3. Marketing Performance

Phân tích hiệu quả quảng cáo theo ba cấp độ dữ liệu.

**Campaign Analysis**

Đánh giá hiệu quả chiến dịch marketing, ngân sách và khả năng chuyển đổi.

**Adset Analysis**

So sánh hiệu quả giữa các nhóm quảng cáo, hỗ trợ đánh giá hiệu suất và tối ưu phân bổ ngân sách.

**Ad Analysis**

Phân tích hiệu quả từng quảng cáo dựa trên các chỉ số:

- Spend
- Impressions
- Clicks
- Installs
- CTR
- CPI
- ROAS

Trang Marketing Performance hỗ trợ đánh giá hiệu quả acquisition và xác định các quảng cáo có hiệu suất tốt hoặc cần tối ưu.

### 3.4. Revenue Analysis

Theo dõi các chỉ số doanh thu và hiệu quả monetization dựa trên dữ liệu hiện có.

Các nội dung phân tích:

- User Revenue
- Revenue Trends
- Purchase Activity
- Revenue Performance

IAP Revenue và Ad Revenue không được cộng thành tổng doanh thu khi đơn vị đo lường của Ad Revenue chưa được xác minh.

---

## 4. Data Source

Dashboard sử dụng các tập dữ liệu CSV được export từ Gold Layer của King Studio Data Platform.

Các nhóm dữ liệu chính:

| Dataset | Nội dung |
|---|---|
| Marketing Ad Performance | Hiệu quả quảng cáo ở cấp Ad |
| Marketing Adset Daily | Hiệu quả quảng cáo ở cấp Adset |
| Marketing Campaign Daily | Hiệu quả quảng cáo ở cấp Campaign |
| User Engagement Daily | Chỉ số tương tác người dùng |
| User Revenue Daily | Chỉ số doanh thu người dùng |
| Level Funnel Daily | Phân tích funnel theo level |

Dữ liệu được xử lý bằng JavaScript để tính toán và hiển thị các chỉ số, biểu đồ và bảng phân tích trên dashboard.

---

## 5. Technology Stack

| Thành phần | Công nghệ |
|---|---|
| Frontend | HTML |
| Styling | CSS |
| Data Processing | JavaScript |
| Data Source | CSV |
| Data Warehouse | Google BigQuery |
| Data Pipeline | Apache Airflow |
| Hosting | GitHub Pages |
| Version Control | Git, GitHub |

---

## 6. Architecture

```text
Data Sources
     │
     ▼
Apache Airflow ETL
     │
     ▼
Google BigQuery
     │
     ▼
Gold Layer
     │
     ▼
CSV Data Export
     │
     ▼
JavaScript Data Processing
     │
     ▼
HTML / CSS Dashboard
     │
     ▼
GitHub Pages
     │
     ▼
Analytics Dashboard
