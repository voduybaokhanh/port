// Vietnamese strings. Key = the English innerHTML exactly as the browser serialises it (&amp; for "&").
// Anything without an entry (tech names, proper nouns) stays as-is in both languages.
window.I18N_VI = {
  meta: {
    title: "Võ Duy Bảo Khánh — Full-Stack & AI Automation Engineer",
    description:
      "Full-Stack Developer và AI Automation Engineer. 29 workflow n8n chạy production, khóa phân tán PostgreSQL, ETL không gián đoạn, chatbot đa tác tử trên Zalo OA.",
  },
  text: {
    Systems: "Hệ thống",
    Tools: "Công cụ",
    Experience: "Kinh nghiệm",
    Stack: "Công nghệ",
    "Say hello": "Liên hệ",
    "Full-Stack Developer &amp; AI Automation Engineer · Ho Chi Minh City":
      "Full-Stack Developer &amp; AI Automation Engineer · TP. Hồ Chí Minh",
    "I build automation that keeps working while everyone sleeps: 29 production workflows, multi-agent chatbots, and the plumbing that makes them safe to trust.":
      'Tôi xây hệ thống tự động vẫn chạy khi cả công ty đã ngủ: 29 workflow production, chatbot đa tác tử, và phần "đường ống" giúp mọi thứ đủ an toàn để tin tưởng.',
    Projects: "Dự án",
    "See projects": "Xem dự án",
    "See the systems": "Xem các hệ thống",
    "Sample run log · illustrative": "Log chạy mẫu · minh họa",
    "<strong>4+ years</strong> shipping production software":
      "<strong>4+ năm</strong> làm phần mềm chạy thật",
    "<strong>29</strong> active n8n workflows, 500+ nodes":
      "<strong>29</strong> workflow n8n đang chạy, 500+ node",
    "<strong>500+</strong> customer messages a day handled by AI agents":
      "<strong>500+</strong> tin nhắn khách mỗi ngày do AI agent xử lý",
    "<strong>~60%</strong> LLM token cost cut by debouncing":
      "<strong>~60%</strong> chi phí token LLM giảm nhờ debounce",
    "Systems that run on their own": "Hệ thống tự vận hành",
    "Five pieces of the Nava Store &amp; NavaTek automation stack. Pick one to see the problem, the mechanism, and what changed.":
      "Năm mảng trong hệ tự động hóa của Nava Store &amp; NavaTek. Chọn một mảng để xem vấn đề, cơ chế và kết quả.",
    "Zalo multi-agent chatbot": "Chatbot đa tác tử trên Zalo",
    "120 nodes · Gemini · LangChain": "120 node · Gemini · LangChain",
    "Omnichannel order pipeline": "Pipeline đơn hàng đa kênh",
    "81 nodes · Sapo · Lark": "81 node · Sapo · Lark",
    "Zero-downtime ETL": "ETL không gián đoạn",
    "24/7 job infrastructure": "Hạ tầng job chạy 24/7",
    "Permission-aware hybrid RAG": "RAG lai có phân quyền",
    "vector + full-text · ltree · reranker":
      "vector + full-text · ltree · reranker",
    "Customers type in bursts. The bot answers once.":
      "Khách nhắn dồn dập. Bot chỉ trả lời một lần.",
    "A three-stage multi-agent assistant on Zalo OA that quotes real prices from the database, routes VAT and warranty, and steps aside the moment a human joins.":
      "Trợ lý đa tác tử 3 chặng trên Zalo OA: báo giá thật từ database, định tuyến VAT và bảo hành, và tự nhường chỗ ngay khi nhân viên vào chat.",
    Problem: "Vấn đề",
    Mechanism: "Cơ chế",
    Outcome: "Kết quả",
    "Webhooks fire per message. Four short texts meant four parallel runs, four LLM bills, and answers that talked over each other.":
      "Webhook bắn theo từng tin nhắn. Bốn tin ngắn nghĩa là bốn lượt chạy song song, bốn lần tính tiền LLM, và các câu trả lời đè lên nhau.",
    "A PostgreSQL row is the distributed lock. Messages that arrive while it is held go into a JSONB buffer, merge after a quiet period, and reach the model once. Agent A finds the need, B quotes from live DB tools, C closes the order. A <code>[STAGE:x]</code> marker moves the conversation between them.":
      "Một dòng trong PostgreSQL đóng vai khóa phân tán. Tin đến lúc khóa đang giữ được đẩy vào buffer JSONB, gộp lại sau khoảng lặng rồi mới đưa cho model một lần. Agent A tìm nhu cầu, B báo giá từ tool DB thời gian thực, C chốt đơn. Marker <code>[STAGE:x]</code> chuyển cuộc hội thoại giữa các agent.",
    "About 60% fewer tokens, no overlapping replies, 500+ messages a day. Staff replies are detected and mute the bot instantly.":
      "Giảm khoảng 60% token, không còn trả lời chồng chéo, xử lý 500+ tin mỗi ngày. Khi nhân viên trả lời, bot được tắt ngay lập tức.",
    "One order, one alert. Even when the webhook fires three times.":
      "Một đơn, một thông báo. Dù webhook bắn ba lần.",
    "Orders from Shopee, TikTok Shop, Lazada and the web storefront land in one event-driven router that tells the warehouse what to pack and when.":
      "Đơn từ Shopee, TikTok Shop, Lazada và web bán hàng đổ về một bộ định tuyến theo sự kiện, báo cho kho biết cần đóng gì và khi nào.",
    "Sapo webhook": "Webhook Sapo",
    "08:00 digest": "Tổng hợp 08:00",
    "Providers retry webhooks, delete them without warning, and an order can turn into an express order after the first alert went out.":
      "Nhà cung cấp tự gửi lại webhook, xóa webhook không báo trước, và một đơn thường có thể thành đơn hỏa tốc sau khi đã báo lần đầu.",
    "<code>ON CONFLICT DO NOTHING RETURNING</code> makes alerts idempotent at the database. The Lark card id is stored, so a normal order that becomes express is edited in place into a red alert instead of spawning a second message. Every 6 hours the workflow audits Sapo webhooks and re-registers missing ones; every 10 minutes it reconciles web orders against the ERP.":
      "<code>ON CONFLICT DO NOTHING RETURNING</code> khiến thông báo idempotent ngay tại database. Id thẻ Lark được lưu lại, nên đơn thường chuyển thành hỏa tốc sẽ được sửa tại chỗ thành thẻ báo động đỏ thay vì gửi tin thứ hai. Mỗi 6 giờ workflow kiểm tra webhook Sapo và đăng ký lại cái bị mất; mỗi 10 phút đối soát đơn web với ERP.",
    "Zero duplicate notifications, orders that fail to reach the ERP are flagged within minutes, and night orders arrive as one 08:00 digest instead of waking anyone.":
      "Không còn thông báo trùng, đơn không vào được ERP bị cảnh báo trong vài phút, và đơn ban đêm gộp thành một bản tổng hợp 08:00 thay vì đánh thức ai.",
    "Lark cards": "Thẻ Lark",
    "The bot never sees an empty table.": "Bot không bao giờ thấy bảng rỗng.",
    "Sales edit prices in Google Sheets all day. The chatbot reads them from PostgreSQL. Between the two sits a Blue/Green swap.":
      "Đội kinh doanh sửa giá trên Google Sheets cả ngày. Chatbot đọc giá từ PostgreSQL. Giữa hai bên là một cơ chế hoán đổi Blue/Green.",
    "DELETE then INSERT on the live table leaves a window where a failed sheet read means an empty catalogue and a chatbot that lies.":
      "DELETE rồi INSERT trên bảng live tạo ra một khoảng hở: nếu đọc sheet lỗi thì danh mục trống và chatbot trả lời sai.",
    "Data loads into <code>products_stage</code> and <code>lap_may_stage</code>. An assertion raises an exception if a stage table is empty, which rolls the transaction back. Only then do the tables swap atomically.":
      "Dữ liệu nạp vào <code>products_stage</code> và <code>lap_may_stage</code>. Nếu bảng stage rỗng, assertion ném exception và transaction rollback. Chỉ khi hợp lệ mới hoán đổi bảng nguyên tử.",
    "8 catalogs sync every 2.5 hours with integrity checks, and the chatbot's data is never partial.":
      "8 danh mục đồng bộ mỗi 2,5 giờ kèm kiểm tra toàn vẹn, dữ liệu của chatbot không bao giờ bị thiếu một phần.",
    "A cron server that wakes itself up and catches up.":
      "Một máy chủ cron tự thức dậy và tự chạy bù.",
    "Four times a day a Dockerised chain moves data from Sapo to Google Sheets, Zalo and Shopee. If the machine slept or the clock drifted, it notices and runs what it missed.":
      "Bốn lần mỗi ngày, một chuỗi job Docker chuyển dữ liệu từ Sapo sang Google Sheets, Zalo và Shopee. Nếu máy ngủ hoặc đồng hồ trôi, hệ thống tự phát hiện và chạy bù phần bị lỡ.",
    "Cron in Docker only runs when Docker is up, and Docker only runs when someone is logged in. WSL clocks drift while a machine idles and jobs fire late.":
      "Cron trong Docker chỉ chạy khi Docker lên, mà Docker chỉ lên khi đã đăng nhập. Đồng hồ WSL trôi khi máy rảnh nên job bị bắn trễ.",
    "Auto-login, active hours and sleep schedules keep the host awake. A WSL time-sync task runs every 15 minutes. A catch-up script re-triggers missed jobs. A failed step stops the chain but still ships finished files. OliveTin gives staff a one-click dashboard; Cloudflare Tunnel exposes internal tools safely.":
      "Tự đăng nhập, khung giờ hoạt động và lịch ngủ giữ máy luôn thức. Một tác vụ đồng bộ giờ WSL chạy mỗi 15 phút. Script chạy bù kích hoạt lại job bị lỡ. Một bước lỗi sẽ dừng chuỗi nhưng vẫn đẩy các file đã xong. OliveTin cho nhân viên một dashboard bấm một nút; Cloudflare Tunnel mở các công cụ nội bộ ra ngoài một cách an toàn.",
    "A 4x/day chain that heals itself and that non-engineers can trigger from a browser.":
      "Chuỗi chạy 4 lần/ngày tự phục hồi, và người không biết code cũng kích hoạt được từ trình duyệt.",
    "An internal assistant that cannot leak what you may not read.":
      "Trợ lý nội bộ không thể lộ thứ bạn không được đọc.",
    "An Obsidian-style knowledge base with a RAG assistant. Answers cite their sources, and permissions are enforced before retrieval, not after.":
      "Kho tri thức kiểu Obsidian kèm trợ lý RAG. Câu trả lời có trích dẫn nguồn, và phân quyền được áp dụng trước khi truy xuất, không phải sau.",
    "Hybrid search finds the right document, including ones the asker must never see.":
      "Hybrid search tìm đúng tài liệu, kể cả những tài liệu người hỏi không được phép thấy.",
    "Folder RBAC and ACL on PostgreSQL <code>ltree</code> with inheritance, DENY-first, personal rules over department rules. Restricted documents vanish from the tree and from retrieval. Clicking a citation opens the source with the cited passage highlighted.":
      "RBAC và ACL theo thư mục trên PostgreSQL <code>ltree</code> có kế thừa, DENY thắng, quy tắc cá nhân ưu tiên hơn phòng ban. Tài liệu bị hạn chế biến mất khỏi cây thư mục lẫn kết quả truy xuất. Bấm vào trích dẫn sẽ mở nguồn và bôi vàng đúng đoạn được trích.",
    "One assistant for the whole company where access control is a property of the data, not of the prompt.":
      "Một trợ lý cho cả công ty, nơi quyền truy cập là thuộc tính của dữ liệu chứ không phải của prompt.",
    "Tools people use every day": "Công cụ dùng hằng ngày",
    "Internal full-stack apps that replaced spreadsheets, manual clicks and guesswork.":
      "Các app full-stack nội bộ thay thế bảng tính, thao tác tay và ước chừng.",
    "1024×1024 Shopee covers from a product photo. RMBG-1.4 background removal and LaMa inpainting in worker threads, warranty-badge template matching, Excel batch to ZIP.":
      "Ảnh bìa Shopee 1024×1024 từ ảnh sản phẩm. Tách nền RMBG-1.4 và xóa vùng bằng LaMa trong worker thread, nhận diện khiên bảo hành bằng template matching, xuất hàng loạt từ Excel ra ZIP.",
    "Batch image metadata scrubbing that never uploads a byte: 8-thread queue, EXIF/IPTC/XMP editing, export straight to a folder.":
      "Xử lý metadata ảnh hàng loạt mà không tải lên byte nào: hàng đợi 8 luồng, sửa EXIF/IPTC/XMP, ghi thẳng ra thư mục.",
    "Warehouse scan console": "Bảng điều khiển quét kho",
    "Barcode, DataMatrix and OCR label scanning, packing video capture, 50×20 mm QR labels, and stocktaking with atomic serial rollback.":
      "Quét barcode, DataMatrix và OCR nhãn, quay video đóng hàng, in tem QR 50×20 mm, và kiểm kê với rollback serial nguyên tử.",
    "Price watch &amp; pricing matrix": "Theo dõi giá &amp; ma trận giá",
    "Competitor price crawler with change alerts, plus a multi-channel pricing matrix that blocks sell prices under the floor.":
      "Cào giá đối thủ kèm cảnh báo biến động, cộng ma trận giá đa kênh chặn giá bán thấp hơn giá sàn.",
    "Rewrites marketplace product titles to a 110–120 character formula with Gemini, validates the result, and asks for a fix up to twice before flagging it for a human.":
      "Viết lại tên sản phẩm trên sàn theo công thức 110–120 ký tự bằng Gemini, kiểm tra kết quả, yêu cầu sửa tối đa hai lần rồi mới chuyển cho người.",
    "Theme Sync extension": "Tiện ích đồng bộ Theme",
    "Pushes local theme edits to the Sapo Web Admin API every 2 s, with conflict detection and a hard refusal to publish an empty file.":
      "Đẩy chỉnh sửa theme local lên Sapo Web Admin API mỗi 2 giây, có kiểm tra xung đột và tuyệt đối không đẩy file rỗng.",
    "Quote PDF daemon": "Daemon xuất PDF báo giá",
    "Polls Lark every 20 s, renders the quotation and handover PDFs, and attaches them back to the record.":
      "Poll Lark mỗi 20 giây, render PDF báo giá và biên bản bàn giao, rồi đính kèm ngược vào bản ghi.",
    "AI product search &amp; warranty lookup":
      "Tìm kiếm sản phẩm AI &amp; tra cứu bảo hành",
    "Gemini-powered storefront search and a rate-limited, data-masking warranty proxy for navatek.vn and navastore.vn.":
      "Tìm kiếm sản phẩm bằng Gemini và proxy tra cứu bảo hành có giới hạn tốc độ, che dữ liệu nhạy cảm cho navatek.vn và navastore.vn.",
    "Open-source projects": "Dự án mã nguồn mở",
    "Watch how each one works before you open the code. Pick a project, press play, then follow the link to the repository.":
      "Xem từng dự án hoạt động ra sao trước khi mở code. Chọn một dự án, bấm phát, rồi theo liên kết tới repository.",
    "All repositories →": "Tất cả repository →",
    "Where I have done it": "Tôi đã làm ở đâu",
    "Jan 2026 – Nov 2026": "T1/2026 – T11/2026",
    "Full-Stack &amp; AI Automation Engineer":
      "Full-Stack &amp; AI Automation Engineer",
    "Architected the whole automation ecosystem: 29 n8n workflows (500+ nodes) on self-hosted Docker, joining Sapo ERP, Zalo OA, Lark, Shopee, TikTok Shop and PostgreSQL. Managed OAuth2 token lifecycles with rotating refresh tokens and IP-whitelisted calls. Shipped internal apps across Node.js, Next.js, NestJS and Flask.":
      "Thiết kế toàn bộ hệ sinh thái tự động hóa: 29 workflow n8n (500+ node) trên Docker tự host, kết nối Sapo ERP, Zalo OA, Lark, Shopee, TikTok Shop và PostgreSQL. Quản lý vòng đời token OAuth2 với refresh token xoay vòng và gọi API qua IP whitelist. Làm các app nội bộ bằng Node.js, Next.js, NestJS và Flask.",
    "Aug – Dec 2025": "T8 – T12/2025",
    "Full-Stack Developer": "Full-Stack Developer",
    "Mobile and backend features for pickleball booking and F&amp;B warehouse systems in React Native, Flutter, NestJS and PostgreSQL. Cut query latency with schema work and Redis caching; refactored legacy Flutter state management.":
      "Phát triển tính năng mobile và backend cho hệ thống đặt sân pickleball và kho F&amp;B bằng React Native, Flutter, NestJS và PostgreSQL. Giảm độ trễ truy vấn nhờ tối ưu schema và cache Redis; refactor phần quản lý state Flutter cũ.",
    "Jan 2024 – Jan 2025": "T1/2024 – T1/2025",
    "Backend Developer": "Backend Developer",
    "Go and MySQL REST APIs integrated with Lark for time-tracking and HR automation. Rebuilt legacy endpoints with JWT and role-based access control.":
      "REST API bằng Go và MySQL tích hợp Lark cho chấm công và tự động hóa nhân sự. Làm lại các endpoint cũ với JWT và phân quyền theo vai trò.",
    "Jan 2022 – now": "T1/2022 – nay",
    Freelance: "Freelance",
    "Mobile &amp; Web Developer": "Mobile &amp; Web Developer",
    "Custom apps for small businesses in Go, Kotlin, ReactJS, PHP and MySQL, from architecture to Docker deployment, with ZaloPay, Firebase and Haravan integrations.":
      "App theo yêu cầu cho doanh nghiệp nhỏ bằng Go, Kotlin, ReactJS, PHP và MySQL, từ kiến trúc đến triển khai Docker, tích hợp ZaloPay, Firebase và Haravan.",
    Toolbox: "Bộ công cụ",
    Languages: "Ngôn ngữ",
    "Frameworks &amp; AI": "Framework &amp; AI",
    "Automation &amp; APIs": "Tự động hóa &amp; API",
    "Data &amp; DevOps": "Dữ liệu &amp; DevOps",
    "Have something that should run itself?": "Có việc nào nên tự chạy không?",
    "Ho Chi Minh City": "TP. Hồ Chí Minh",
    "Back to top ↑": "Lên đầu trang ↑",
    "Skip to projects": "Bỏ qua tới phần dự án",
  },
  aria: {
    Sections: "Các mục",
    "Case studies": "Case study",
    "Sample run log, illustrative": "Log chạy mẫu, minh họa",
    "At a glance": "Tóm tắt nhanh",
    "Vo Duy Bao Khanh, back to top": "Võ Duy Bảo Khánh, về đầu trang",
  },
};
