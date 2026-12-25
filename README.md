# Portfolio — Vo Duy Bao Khanh

Static one-page site (HTML + CSS + vanilla JS, no build). Content comes from the CV and the Nava Store automation notes.

## Cấu trúc trang

```mermaid
flowchart TD
  A[Khách vào trang] --> B[Hero: đồ thị workflow đang chạy]
  B --> C[Dải số liệu nhanh]
  C --> P[Dự án mã nguồn mở: chọn dự án, xem luồng chạy bằng animation]
  P --> G[Nút View on GitHub tới repo]
  P --> D[Hệ thống production: 5 case study dạng tab]
  D --> E[Công cụ nội bộ]
  E --> F[Kinh nghiệm]
  F --> H[Toolbox]
  H --> I[Liên hệ qua email]
```

## Animation luồng dự án

```mermaid
flowchart LR
  A[projects-data.js: node, bước, chú thích EN/VI] --> B[flow.js: vẽ SVG]
  B --> C{Người xem}
  C -- Tự chạy khi thấy trang --> D[Gói tin chạy từng cạnh, node sáng theo bước]
  C -- Bấm Prev / Next / chấm bước --> E[Dừng tự chạy, nhảy tới bước đó]
  C -- Bật giảm chuyển động --> F[Không tự chạy, không tween]
```

Mỗi bước trong `projects-data.js` lấy từ sơ đồ trong README của chính repo đó, chỉ vẽ cái repo thật sự làm.

Cùng engine này vẽ luôn 5 tab "Systems": mỗi `<div data-sys="chat|orders|etl|infra|rag">` trong `index.html` lấy dữ liệu từ `PROJECTS_DATA.systems[<key>]`, chữ trong đó chỉ nhắc lại nội dung panel case study cùng tab.

Nội dung gốc (tiếng Anh) nằm trong `index.html`; `assets/vi.js` giữ bản dịch tiếng Việt, khóa là đúng `innerHTML` tiếng Anh của phần tử. Riêng khu Dự án tự dịch trong `projects-data.js` (vùng `data-i18n-own`). `assets/main.js` lo hành vi: đồ thị canvas, log mẫu, tab, hiệu ứng cuộn, nút đổi ngôn ngữ EN/VI (phát sự kiện `langchange` để `flow.js` vẽ lại).

## Chạy local

```bash
python -m http.server 8765   # rồi mở http://localhost:8765
```

## Sửa nội dung

- Case study / công cụ / kinh nghiệm: sửa trong `index.html`, rồi sửa khóa tương ứng trong `assets/vi.js` (riêng luồng animation của case study nằm ở `PROJECTS_DATA.systems`) (đổi chữ tiếng Anh mà không đổi khóa thì bản VI mất dịch, console cảnh báo `i18n: no Vietnamese entry`).
- Màu, font, khoảng cách: biến CSS ở đầu `assets/styles.css`.
- Node và cạnh của đồ thị hero: hằng `NODES`, `EDGES` đầu `assets/main.js`.
- Run-log ở hero là dữ liệu minh hoạ (có ghi chú "illustrative" trên trang), không phải log thật.
- Thêm dự án: thêm 1 object vào `PROJECTS_DATA.projects` trong `assets/projects-data.js` (node `x` 70..730, nhãn ≤ 16 ký tự, `kind`: client/svc/db/queue/cloud; bước có `from === to` thì node đó nháy thay vì gói tin chạy). Điền cả `en` và `vi`.
- Chỉ ghi điều repo thật sự có; hạn chế đã biết (ví dụ chỉ chạy trên emulator) phải nói ra trong `lede`/`notice`.

## Deploy

Bất kỳ host tĩnh nào (GitHub Pages, Cloudflare Pages). Thư mục gốc là `/`.
Ảnh chia sẻ là `assets/og.png` (1200×630, chụp từ hero). Thẻ `og:image` dùng URL tuyệt đối `https://khanhvo908.xyz/assets/og.png`; đổi domain thì phải sửa thẻ này và file `CNAME` (GitHub Pages đọc domain từ file đó).
