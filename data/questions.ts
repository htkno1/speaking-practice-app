export type Difficulty = "Easy" | "Medium" | "Hard";

export type Question = {
  id: number;
  category: string;
  difficulty: Difficulty;
  text: string;
  hint: string;
};

export const questions: Question[] = [
  { id: 1, category: "Getting to know you", difficulty: "Easy", text: "Tell me about yourself.", hint: "Nói tên, nghề nghiệp hoặc đang học, sở thích và lý do bạn đang luyện tiếng Anh." },
  { id: 2, category: "Work & Career", difficulty: "Medium", text: "What is your dream job and why?", hint: "Mô tả công việc, kỹ năng cần có và điều khiến công việc đó phù hợp với bạn." },
  { id: 3, category: "Daily Life", difficulty: "Easy", text: "Describe a typical day in your life.", hint: "Bắt đầu từ buổi sáng, kể đến công việc hoặc học tập rồi kết thúc bằng buổi tối." },
  { id: 4, category: "Travel", difficulty: "Medium", text: "Describe the best holiday you have ever had.", hint: "Nói về địa điểm, khoảng thời gian, hoạt động đáng nhớ và lý do bạn thích chuyến đi." },
  { id: 5, category: "Technology", difficulty: "Hard", text: "How has technology changed the way people communicate?", hint: "So sánh trước và sau; đề cập cả l��i ích lẫn bất lợi để câu trả lời có chiều sâu." },
  { id: 6, category: "Environment", difficulty: "Hard", text: "What can individuals do to help protect the environment?", hint: "Liệt kê 2–3 thói quen cụ thể và giải thích tác động của mỗi thói quen." },
  { id: 7, category: "Education", difficulty: "Medium", text: "What subject did you enjoy most at school?", hint: "Đặt tên môn học, nêu ví dụ bài học yêu thích và lý do nó hấp dẫn bạn." },
  { id: 8, category: "Entertainment", difficulty: "Easy", text: "What kind of music do you enjoy listening to?", hint: "Nêu thể loại, nghệ sĩ yêu thích, hoàn cảnh nghe nhạc và cảm xúc của bạn." }
];
