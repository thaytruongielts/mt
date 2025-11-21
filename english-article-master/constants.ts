import { Section } from './types';

export const EXERCISE_SECTIONS: Section[] = [
  {
    id: 'part1',
    title: 'Phần 1: Phân biệt "A" và "AN"',
    subtitle: 'Dựa trên phiên âm',
    instruction: 'Điền "a" hoặc "an" vào chỗ trống.',
    questions: [
      {
        id: 1,
        segments: ["It is ", " honor to meet you."],
        answers: ["an"],
        explanations: ["Honor bắt đầu bằng âm câm 'H', đọc là /ɒnər/ -> nguyên âm."]
      },
      {
        id: 2,
        segments: ["My father is ", " university teacher."],
        answers: ["a"],
        explanations: ["University bắt đầu bằng /j/ -> phụ âm."]
      },
      {
        id: 3,
        segments: ["She wears ", " uniform to school."],
        answers: ["a"],
        explanations: ["Uniform bắt đầu bằng /j/ -> phụ âm."]
      },
      {
        id: 4,
        segments: ["We have ", " hour to finish the test."],
        answers: ["an"],
        explanations: ["Hour âm 'H' câm -> nguyên âm."]
      },
      {
        id: 5,
        segments: ["He is ", " honest man."],
        answers: ["an"],
        explanations: ["Honest âm 'H' câm -> nguyên âm."]
      },
      {
        id: 6,
        segments: ["It is ", " one-way street."],
        answers: ["a"],
        explanations: ["One bắt đầu bằng /w/ -> phụ âm."]
      },
      {
        id: 7,
        segments: ["I saw ", " eagle flying in the sky."],
        answers: ["an"],
        explanations: ["Eagle bắt đầu bằng nguyên âm /i:/."]
      },
      {
        id: 8,
        segments: ["She wants to buy ", " umbrella."],
        answers: ["an"],
        explanations: ["Umbrella bắt đầu bằng nguyên âm /ʌ/."]
      },
      {
        id: 9,
        segments: ["That is ", " useful book."],
        answers: ["a"],
        explanations: ["Useful bắt đầu bằng /j/ -> phụ âm."]
      },
      {
        id: 10,
        segments: ["He is ", " MC (Master of Ceremonies)."],
        answers: ["an"],
        explanations: ["MC đọc là /em si:/, bắt đầu bằng âm 'e' -> nguyên âm."]
      }
    ]
  },
  {
    id: 'part2',
    title: 'Phần 2: "A/AN" hay Không dùng mạo từ (Ø)?',
    instruction: 'Điền "a", "an" hoặc "x" (nếu không cần điền).',
    questions: [
      {
        id: 11,
        segments: ["I need ", " money to buy a car."],
        answers: ["x"],
        explanations: ["Money là danh từ không đếm được."]
      },
      {
        id: 12,
        segments: ["She is drinking ", " cup of tea."],
        answers: ["a"],
        explanations: ["Cup đếm được."]
      },
      {
        id: 13,
        segments: ["Can you give me ", " information about the trip?"],
        answers: ["x"],
        explanations: ["Information là danh từ không đếm được."]
      },
      {
        id: 14,
        segments: ["There are ", " cats on the roof."],
        answers: ["x"],
        explanations: ["Cats là số nhiều."]
      },
      {
        id: 15,
        segments: ["My mother likes listening to ", " music."],
        answers: ["x"],
        explanations: ["Music không đếm được."]
      },
      {
        id: 16,
        segments: ["He has ", " big eyes."],
        answers: ["x"],
        explanations: ["Eyes là số nhiều."]
      },
      {
        id: 17,
        segments: ["I want to eat ", " apple."],
        answers: ["an"],
        explanations: ["Apple đếm được, số ít, nguyên âm."]
      },
      {
        id: 18,
        segments: ["We need ", " water to survive."],
        answers: ["x"],
        explanations: ["Water không đếm được."]
      },
      {
        id: 19,
        segments: ["She is holding ", " glass of water."],
        answers: ["a"],
        explanations: ["Glass đếm được - đơn vị đo lường."]
      },
      {
        id: 20,
        segments: ["", " Sugar is sweet."],
        answers: ["x"],
        explanations: ["Sugar không đếm được."]
      }
    ]
  },
  {
    id: 'part3',
    title: 'Phần 3: Phân biệt "A/AN" và "THE"',
    instruction: 'Điền "a", "an" hoặc "the" vào chỗ trống.',
    questions: [
      {
        id: 21,
        segments: ["I bought ", " new shirt yesterday. ", " shirt is blue."],
        answers: ["a", "the"],
        explanations: ["Lần đầu nhắc tới dùng 'a'.", "Lần sau đã xác định dùng 'the'."]
      },
      {
        id: 22,
        segments: ["Look at ", " moon! It is so bright tonight."],
        answers: ["the"],
        explanations: ["Moon là duy nhất."]
      },
      {
        id: 23,
        segments: ["Can you close ", " door, please? (Cả 2 đều biết cửa nào)."],
        answers: ["the"],
        explanations: ["Người nói và nghe đều ngầm hiểu là cái cửa đang mở."]
      },
      {
        id: 24,
        segments: ["There is ", " pen on the table. Give me ", " pen, please."],
        answers: ["a", "the"],
        explanations: ["Giới thiệu lần đầu dùng 'a'.", "Lần sau xác định cái bút đó dùng 'the'."]
      },
      {
        id: 25,
        segments: ["", " sun rises in the East."],
        answers: ["the"],
        explanations: ["Sun là duy nhất."]
      },
      {
        id: 26,
        segments: ["I saw ", " accident this morning. ", " car crashed into a tree."],
        answers: ["an", "the"],
        explanations: ["Accident nhắc lần đầu.", "Car liên quan đến vụ tai nạn đó đã xác định."]
      },
      {
        id: 27,
        segments: ["My dad goes to work in ", " morning."],
        answers: ["the"],
        explanations: ["Cụm cố định: in the morning."]
      },
      {
        id: 28,
        segments: ["Can I ask you ", " question?"],
        answers: ["a"],
        explanations: ["Một câu hỏi bất kỳ."]
      },
      {
        id: 29,
        segments: ["Where is ", " teacher? – He is in the classroom."],
        answers: ["the"],
        explanations: ["Ngầm hiểu là giáo viên của lớp học đó."]
      },
      {
        id: 30,
        segments: ["Hanoi is ", " capital of Vietnam."],
        answers: ["the"],
        explanations: ["Thủ đô là duy nhất của một quốc gia."]
      }
    ]
  },
  {
    id: 'part4',
    title: 'Phần 4: Bài tập Tổng hợp (Nâng cao)',
    instruction: 'Điền "a", "an", "the" hoặc "x" (không điền).',
    questions: [
      {
        id: 31,
        segments: ["", " Earth moves around ", " Sun."],
        answers: ["the", "the"],
        explanations: ["Trái đất là duy nhất.", "Mặt trời là duy nhất."]
      },
      {
        id: 32,
        segments: ["I usually have ", " breakfast at 7 AM."],
        answers: ["x"],
        explanations: ["Bữa ăn: breakfast, lunch, dinner không dùng mạo từ."]
      },
      {
        id: 33,
        segments: ["He plays ", " piano very well. (Nhạc cụ dùng The)"],
        answers: ["the"],
        explanations: ["Chơi nhạc cụ dùng 'the'."]
      },
      {
        id: 34,
        segments: ["She plays ", " football every Sunday. (Thể thao không dùng mạo từ)"],
        answers: ["x"],
        explanations: ["Chơi thể thao không dùng mạo từ."]
      },
      {
        id: 35,
        segments: ["Look at ", " apples on that tree!"],
        answers: ["the"],
        explanations: ["Apples này đã xác định là 'on that tree' - trên cái cây kia."]
      },
      {
        id: 36,
        segments: ["I have ", " uncle who lives in ", " USA."],
        answers: ["an", "the"],
        explanations: ["Uncle là nguyên âm.", "USA là tên nước viết tắt/tập hợp bang thì dùng The."]
      },
      {
        id: 37,
        segments: ["", " rich should help ", " poor. (The + tính từ = nhóm người)"],
        answers: ["the", "the"],
        explanations: ["The + adj = nhóm người (Người giàu).", "The + adj = nhóm người (Người nghèo)."]
      },
      {
        id: 38,
        segments: ["There is ", " milk in the fridge."],
        answers: ["x"],
        explanations: ["Milk không đếm được."]
      },
      {
        id: 39,
        segments: ["'Where is soup?' – 'It's on ", " stove.'"],
        answers: ["the"],
        explanations: ["Cái bếp lò đã xác định trong nhà bếp."]
      },
      {
        id: 40,
        segments: ["He is ", " best student in my class. (So sánh nhất dùng The)"],
        answers: ["the"],
        explanations: ["So sánh nhất luôn dùng The."]
      }
    ]
  },
  {
    id: 'part5',
    title: 'Phần 5: Đoạn văn ngắn',
    instruction: 'Điền mạo từ thích hợp vào đoạn văn sau.',
    isParagraph: true,
    questions: [
      {
        id: 41,
        segments: [
          "(41) ", " man and (42) ", " woman were sitting across from me. (43) ",
          " man was reading (44) ", " newspaper. (45) ", " woman was looking out of (46) ",
          " window. Suddenly, (47) ", " man dropped his newspaper and looked at (48) ",
          " woman. 'Is this (49) ", " interesting story?' she asked. 'No, it's (50) ", " boring news,' he replied."
        ],
        answers: [
          "a", "a", "the", "a", "the", "the", "the", "the", "an", "x"
        ],
        explanations: [
          "Giới thiệu lần đầu.",
          "Giới thiệu lần đầu.",
          "Người đàn ông đã nhắc ở câu 41.",
          "Một tờ báo bất kỳ, lần đầu nhắc.",
          "Người phụ nữ đã nhắc ở câu 42.",
          "Cửa sổ của chiếc xe/phòng đó - ngầm hiểu.",
          "Nhắc lại.",
          "Nhắc lại.",
          "Interesting bắt đầu bằng nguyên âm.",
          "News là danh từ không đếm được."
        ]
      }
    ]
  }
];
