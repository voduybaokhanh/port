// Project flows for the Projects section. Every step is taken from the repo's own README diagrams: draw only what the code does.
// Node coordinates are in an 800-wide canvas (box 120x44), keep x in 70..730; the height is cropped to the nodes used.
// kind: client | svc | db | queue | cloud. A step whose from === to pulses that node instead of moving a packet.
window.PROJECTS_DATA = {
  ui: {
    en: { play: 'Play', pause: 'Pause', prev: 'Previous step', next: 'Next step', step: 'Step', github: 'View on GitHub', notice: 'What to notice', pick: 'Choose a project' },
    vi: { play: 'Phát', pause: 'Tạm dừng', prev: 'Bước trước', next: 'Bước sau', step: 'Bước', github: 'Xem trên GitHub', notice: 'Điểm đáng chú ý', pick: 'Chọn dự án' },
  },
  projects: [
    {
      repo: 'order-payment-kafka',
      name: 'order-payment-kafka',
      title: { en: 'Orders and payments over Kafka', vi: 'Đơn hàng và thanh toán qua Kafka' },
      lede: {
        en: 'Two Spring Boot services talk only through Kafka. A React board shows each order flip from PENDING to PAID or PAYMENT_FAILED without a reload.',
        vi: 'Hai service Spring Boot chỉ giao tiếp qua Kafka. Bảng React hiển thị từng đơn chuyển từ PENDING sang PAID hoặc PAYMENT_FAILED mà không cần tải lại trang.',
      },
      alt: { en: 'Flow diagram: browser, order service, order database, Kafka, payment service, dead-letter topic', vi: 'Sơ đồ luồng: trình duyệt, order service, CSDL đơn hàng, Kafka, payment service, dead-letter topic' },
      stack: ['Java 21', 'Spring Boot 3', 'Kafka', 'React', 'Docker Compose'],
      nodes: [
        { id: 'browser', label: 'Browser', kind: 'client', x: 70, y: 175 },
        { id: 'order', label: 'Order service', kind: 'svc', x: 250, y: 175 },
        { id: 'odb', label: 'Order DB+outbox', kind: 'db', x: 250, y: 285 },
        { id: 'kafka', label: 'Kafka', kind: 'queue', x: 450, y: 175 },
        { id: 'pay', label: 'Payment service', kind: 'svc', x: 650, y: 175 },
        { id: 'dlt', label: 'Dead-letter', kind: 'queue', x: 650, y: 285 },
      ],
      steps: [
        { from: 'browser', to: 'order', en: 'The customer places an order. The order service receives it.', vi: 'Khách đặt đơn. Order service nhận yêu cầu.' },
        { from: 'order', to: 'odb', en: 'One transaction saves the order (PENDING) and an outbox row. No dual write to the DB and Kafka.', vi: 'Một transaction lưu đơn (PENDING) và một dòng outbox. Không ghi kép vào DB rồi Kafka.' },
        { from: 'order', to: 'browser', en: '201 comes back at once: the order is pending. The customer does not wait for payment.', vi: 'Trả 201 ngay: đơn đang chờ. Khách không phải đợi thanh toán xong.' },
        { from: 'odb', to: 'kafka', en: 'A relay publishes "order created" and marks the outbox row sent only after the broker acknowledges it.', vi: 'Relay đẩy sự kiện "order created" và chỉ đánh dấu dòng outbox đã gửi sau khi broker xác nhận.' },
        { from: 'kafka', to: 'pay', en: 'The payment service consumes the event and finds or creates the payment for that order.', vi: 'Payment service nhận sự kiện, tìm hoặc tạo khoản thanh toán của đơn đó.' },
        { from: 'pay', to: 'kafka', en: 'It publishes the result: paid, or failed when the amount is above 10000.', vi: 'Nó đẩy kết quả: thành công, hoặc thất bại khi số tiền trên 10000.' },
        { from: 'kafka', to: 'order', en: 'The order service consumes the result and marks the order PAID or PAYMENT_FAILED.', vi: 'Order service nhận kết quả và đổi trạng thái đơn thành PAID hoặc PAYMENT_FAILED.' },
        { from: 'pay', to: 'dlt', en: 'A message that cannot be read, or fails 3 retries with growing waits, goes to the dead-letter topic.', vi: 'Tin nhắn không đọc được, hoặc lỗi sau 3 lần thử lại với thời gian chờ tăng dần, được chuyển sang dead-letter topic.' },
        { from: 'browser', to: 'order', en: 'Meanwhile the board polls every 2 seconds, so the status flips on screen without a reload.', vi: 'Trong lúc đó bảng điều khiển hỏi lại mỗi 2 giây nên trạng thái tự đổi trên màn hình, không cần tải lại.' },
      ],
      notice: {
        en: 'The outbox makes "save the order" and "announce the order" succeed or fail together. The relay marks a row sent only after the broker ack, so delivery is at-least-once, which is why the payment step is find-or-create.',
        vi: 'Outbox khiến việc "lưu đơn" và "báo đơn" cùng thành công hoặc cùng thất bại. Relay chỉ đánh dấu đã gửi sau khi broker xác nhận, nên tin có thể đến nhiều hơn một lần, vì vậy bước thanh toán là "tìm hoặc tạo".',
      },
    },
    /* PROJECTS:END */
  ],
};
