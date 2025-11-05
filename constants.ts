
import { Question } from './types';

export const QUESTIONS: Question[] = [
  // E vs I
  {
    text: 'Sau một tuần làm việc, bạn thích:',
    options: [
      { text: 'Đi dự tiệc và gặp gỡ nhiều người', type: 'E' },
      { text: 'Ở nhà đọc sách hoặc xem phim một mình', type: 'I' },
    ],
  },
  {
    text: 'Khi ở trong một nhóm, bạn thường:',
    options: [
      { text: 'Là người bắt chuyện và nói nhiều', type: 'E' },
      { text: 'Lắng nghe nhiều hơn là nói', type: 'I' },
    ],
  },
  {
    text: 'Bạn cảm thấy tràn đầy năng lượng khi:',
    options: [
      { text: 'Tương tác với mọi người xung quanh', type: 'E' },
      { text: 'Có thời gian yên tĩnh cho riêng mình', type: 'I' },
    ],
  },
    {
    text: 'Trong các cuộc thảo luận, bạn có xu hướng:',
    options: [
      { text: 'Nghĩ ra ý tưởng khi đang nói', type: 'E' },
      { text: 'Suy nghĩ kỹ trước khi phát biểu', type: 'I' },
    ],
  },
   {
    text: 'Bạn bè sẽ mô tả bạn là người:',
    options: [
      { text: 'Cởi mở và dễ làm quen', type: 'E' },
      { text: 'Kín đáo và hơi khó tiếp cận', type: 'I' },
    ],
  },
  
  // S vs N
  {
    text: 'Khi tìm hiểu một vấn đề, bạn quan tâm hơn đến:',
    options: [
      { text: 'Các sự thật và chi tiết cụ thể', type: 'S' },
      { text: 'Các khả năng và ý nghĩa ẩn sau', type: 'N' },
    ],
  },
  {
    text: 'Bạn tin tưởng hơn vào:',
    options: [
      { text: 'Kinh nghiệm thực tế của bản thân', type: 'S' },
      { text: 'Linh cảm và trực giác', type: 'N' },
    ],
  },
   {
    text: 'Trong công việc, bạn thích:',
    options: [
      { text: 'Các công việc có quy trình rõ ràng, thực tế', type: 'S' },
      { text: 'Các công việc đòi hỏi sự sáng tạo, đổi mới', type: 'N' },
    ],
  },
  {
    text: 'Bạn mô tả mọi thứ theo cách:',
    options: [
      { text: 'Theo nghĩa đen và cụ thể', type: 'S' },
      { text: 'Sử dụng phép ẩn dụ và so sánh', type: 'N' },
    ],
  },
  {
    text: 'Bạn có xu hướng tập trung vào:',
    options: [
      { text: 'Hiện tại và những gì đang diễn ra', type: 'S' },
      { text: 'Tương lai và những gì có thể xảy ra', type: 'N' },
    ],
  },

  // T vs F
  {
    text: 'Khi đưa ra quyết định, điều quan trọng hơn với bạn là:',
    options: [
      { text: 'Sự logic và các nguyên tắc khách quan', type: 'T' },
      { text: 'Cảm xúc và ảnh hưởng đến người khác', type: 'F' },
    ],
  },
  {
    text: 'Bạn tự hào về việc mình là người:',
    options: [
      { text: 'Công bằng và lý trí', type: 'T' },
      { text: 'Thông cảm và giàu lòng trắc ẩn', type: 'F' },
    ],
  },
    {
    text: 'Khi tranh luận, bạn ưu tiên:',
    options: [
      { text: 'Tìm ra sự thật, dù nó có thể gây mất lòng', type: 'T' },
      { text: 'Duy trì sự hòa hợp và tránh xung đột', type: 'F' },
    ],
  },
  {
    text: 'Bạn cảm thấy dễ dàng hơn khi:',
    options: [
      { text: 'Phân tích một vấn đề một cách logic', type: 'T' },
      { text: 'Thấu cảm với cảm xúc của người khác', type: 'F' },
    ],
  },
   {
    text: 'Lời khen nào khiến bạn hài lòng hơn?',
    options: [
      { text: '"Bạn là một người rất thông minh."', type: 'T' },
      { text: '"Bạn là một người rất tốt bụng."', type: 'F' },
    ],
  },

  // J vs P
  {
    text: 'Bạn thích cuộc sống của mình:',
    options: [
      { text: 'Có kế hoạch và được sắp xếp ngăn nắp', type: 'J' },
      { text: 'Linh hoạt và cởi mở với các lựa chọn', type: 'P' },
    ],
  },
  {
    text: 'Khi đi du lịch, bạn thường:',
    options: [
      { text: 'Lên lịch trình chi tiết từ trước', type: 'J' },
      { text: 'Để mọi thứ diễn ra tự nhiên, không kế hoạch', type: 'P' },
    ],
  },
   {
    text: 'Bạn cảm thấy thoải mái hơn khi:',
    options: [
      { text: 'Các quyết định đã được đưa ra', type: 'J' },
      { text: 'Vẫn còn nhiều lựa chọn để cân nhắc', type: 'P' },
    ],
  },
  {
    text: 'Về deadline (hạn chót), bạn:',
    options: [
      { text: 'Cảm thấy căng thẳng và cố gắng hoàn thành sớm', type: 'J' },
      { text: 'Xem đó là một gợi ý và làm việc tốt nhất dưới áp lực', type: 'P' },
    ],
  },
  {
    text: 'Không gian làm việc của bạn thường:',
    options: [
      { text: 'Gọn gàng và có tổ chức', type: 'J' },
      { text: 'Hơi lộn xộn nhưng bạn biết mọi thứ ở đâu', type: 'P' },
    ],
  },
];

export const PERSONALITY_TYPES: { [key: string]: { title: string; } } = {
  'ISTJ': { title: 'Người Thanh Tra (The Inspector)' },
  'ISFJ': { title: 'Người Bảo Vệ (The Protector)' },
  'INFJ': { title: 'Người Cố Vấn (The Advocate)' },
  'INTJ': { title: 'Nhà Kiến Tạo (The Architect)' },
  'ISTP': { title: 'Nhà Kỹ Thuật (The Crafter)' },
  'ISFP': { title: 'Người Nghệ Sĩ (The Artist)' },
  'INFP': { title: 'Người Hòa Giải (The Mediator)' },
  'INTP': { title: 'Nhà Tư Tưởng (The Thinker)' },
  'ESTP': { title: 'Người Năng Nổ (The Persuader)' },
  'ESFP': { title: 'Người Trình Diễn (The Performer)' },
  'ENFP': { title: 'Người Truyền Cảm Hứng (The Champion)' },
  'ENTP': { title: 'Người Nhìn Xa (The Debater)' },
  'ESTJ': { title: 'Người Giám Sát (The Supervisor)' },
  'ESFJ': { title: 'Người Chăm Sóc (The Provider)' },
  'ENFJ': { title: 'Người Chỉ Dạy (The Giver)' },
  'ENTJ': { title: 'Người Chỉ Huy (The Commander)' },
};
