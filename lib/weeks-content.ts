export interface WeekOutcome {
  name: string;
  detail: string;
  steps: string[];
  example: string;
}

export interface WeekModes {
  min: string;
  normal: string;
  deep: string;
}

export interface WeekContent {
  title: string;
  subtitle: string;
  objective: string;
  why: string;
  outcomes: WeekOutcome[];
  mistakes: string[];
  modes: WeekModes;
  success: string[];
  prompt: string;
}

/**
 * Static 52-week program content, extracted from
 * docs/global_engineer_os_52_weeks_complete.html. Index 0 = week 1.
 */
export const weeksContent: WeekContent[] = [
  {
    "title": "Baseline แบบไม่กดดัน",
    "subtitle": "เก็บจุดเริ่มต้นจริงก่อนพยายามพัฒนา",
    "objective": "เห็นระดับปัจจุบันของ AWS การพูด และการฟัง โดยไม่ตัดสินตัวเอง",
    "why": "Baseline ช่วยให้คุณเห็นพัฒนาการจริงในอนาคต สัปดาห์นี้ไม่ใช่การพิสูจน์ว่าคุณเก่งแค่ไหน แต่เป็นการเก็บข้อมูลตั้งต้น",
    "outcomes": [
      {
        "name": "ทำ AWS Practice Test 1 ชุด",
        "detail": "ทำครั้งเดียวและเก็บคะแนนแยกหัวข้อ",
        "steps": [
          "เลือกข้อสอบเต็มชุด",
          "ทำภายใต้เวลาจริง",
          "บันทึกคะแนนและหัวข้อผิด",
          "แยก Concept Gap / Careless / Keyword Trap"
        ],
        "example": "Networking 62% — สับสน PrivateLink กับ Transit Gateway"
      },
      {
        "name": "อัด Self-introduction 2 นาที",
        "detail": "เก็บ baseline ไม่ต้องสมบูรณ์",
        "steps": [
          "เขียน keyword 5–7 คำ",
          "อัดไม่เกิน 3 เทค",
          "เลือกเทคสุดท้าย",
          "จด 3 จุดที่อยากพัฒนา"
        ],
        "example": "Hi, I’m Wachirawit. I’m a full-stack engineer with experience across backend, frontend, cloud, and CI/CD."
      },
      {
        "name": "ฟัง Technical Interview รวม 30 นาที",
        "detail": "แบ่งเป็น 10 นาที 3 วันได้",
        "steps": [
          "ฟังรอบแรกไม่เปิด subtitle",
          "จด keyword",
          "เปิด subtitle เฉพาะจุดไม่เข้าใจ",
          "พูดสรุป 30–60 วินาที"
        ],
        "example": "Main idea: The interviewer asked why the candidate chose a queue."
      }
    ],
    "mistakes": [
      "พยายามทำคะแนนให้ดีตั้งแต่ baseline",
      "อัดคลิปซ้ำจนหมดแรง",
      "แปลทุกคำ",
      "ใช้ baseline ตัดสินตัวเอง"
    ],
    "modes": {
      "min": "ฟัง 10 นาทีและจด keyword 3 คำ",
      "normal": "ฟัง 10 นาที + อัด self-introduction",
      "deep": "ทำ AWS Practice Test เต็มชุด"
    },
    "success": [
      "มีคะแนน AWS baseline",
      "มีคลิป self-introduction",
      "ฟังครบ 30 นาที"
    ],
    "prompt": "ช่วยทำ Week 1 baseline review กับผม ถามคะแนน AWS สิ่งที่ผมพูดได้ และสิ่งที่ฟังออก แล้วสรุปจุดเริ่มต้นโดยไม่ตัดสิน"
  },
  {
    "title": "ปิดช่องโหว่ AWS",
    "subtitle": "รีวิวจากข้อผิดจริง ไม่ย้อนเรียนทุกบท",
    "objective": "เปลี่ยน Practice Test ให้เป็นแผนแก้จุดอ่อน",
    "why": "คุณเรียนเนื้อหาเกือบครบแล้ว การย้อนเรียนทั้งหมดให้ผลตอบแทนต่ำกว่าแก้ข้อผิดที่เกิดซ้ำ",
    "outcomes": [
      {
        "name": "จัดกลุ่ม AWS Error Log",
        "detail": "หาเหตุผลว่าทำไมผิด",
        "steps": [
          "รวมข้อผิด Week 1",
          "ติดป้าย Concept Gap / Trap / Careless",
          "เลือก 2 หัวข้อที่ผิดซ้ำ",
          "ทบทวนเฉพาะจุด"
        ],
        "example": "Beyond one tunnel throughput → Transit Gateway + ECMP"
      },
      {
        "name": "Shadowing 3 รอบ",
        "detail": "รอบละ 10 นาที",
        "steps": [
          "เลือกคลิปพูดชัด",
          "ฟังช่วงสั้น",
          "หยุดและพูดตาม",
          "เน้น stress และ rhythm"
        ],
        "example": "I chose ECS because our team wanted lower operational overhead."
      },
      {
        "name": "พูด Work Update 3 ครั้ง",
        "detail": "ครั้งละ 3–5 นาที",
        "steps": [
          "Yesterday",
          "Today",
          "Blocker",
          "Next step"
        ],
        "example": "Yesterday, I reviewed the auth flow. Today, I’m fixing token validation."
      }
    ],
    "mistakes": [
      "อ่านโน้ตหลายชั่วโมงแต่ไม่ดูข้อผิด",
      "Shadowing แบบอ่านแทนฟัง",
      "หยุดอัดทุกครั้งที่ผิด",
      "ใช้ศัพท์ยากเกินจำเป็น"
    ],
    "modes": {
      "min": "พูด work update 3 นาที",
      "normal": "Shadowing 10 นาที + work update",
      "deep": "ทบทวน AWS จุดอ่อน 2 หัวข้อ"
    },
    "success": [
      "รู้สาเหตุข้อผิดส่วนใหญ่",
      "Shadowing ครบ 3 รอบ",
      "พูด update ได้โดยไม่อ่าน script"
    ],
    "prompt": "ช่วยตรวจ AWS Error Log และฝึก Daily Work English กับผม แก้เฉพาะประโยคที่ทำให้ความหมายไม่ชัด"
  },
  {
    "title": "AWS Practice รอบ 2",
    "subtitle": "วัดว่าการแก้จุดอ่อนมีผลจริงหรือไม่",
    "objective": "ยืนยันความพร้อมสอบและเริ่มอธิบาย architecture จากประสบการณ์",
    "why": "คะแนนรอบสองใช้ดูว่าคุณแก้ปัญหาถูกจุดหรือไม่ พร้อมเปลี่ยนความรู้ AWS ให้เป็นภาษาสัมภาษณ์",
    "outcomes": [
      {
        "name": "ทำ Practice Test ชุดที่ 2",
        "detail": "เป้าหมาย 75–80%",
        "steps": [
          "ทำเต็มชุด",
          "เทียบหัวข้อผิด Week 1",
          "วงข้อผิดซ้ำ",
          "ทบทวนด้วย diagram"
        ],
        "example": "Networking: 58% → 76%"
      },
      {
        "name": "ฟัง Technical Content 45 นาที",
        "detail": "แบ่ง 15 นาที 3 รอบ",
        "steps": [
          "จดคำเชื่อม",
          "ฟังโครงสร้างคำตอบ",
          "พูดสรุป 1 นาที",
          "ไม่จำทุก detail"
        ],
        "example": "Decision → Constraint → Alternatives → Result"
      },
      {
        "name": "อธิบาย Architecture 5 นาที",
        "detail": "เลือกระบบเดียว",
        "steps": [
          "เริ่มจาก user flow",
          "อธิบาย components",
          "บอก constraint",
          "บอก trade-off"
        ],
        "example": "I chose EC2 and Docker Compose because the team was small and Kubernetes overhead was not justified."
      }
    ],
    "mistakes": [
      "ดูแต่คะแนนรวม",
      "ลิสต์ชื่อ service โดยไม่มีเหตุผล",
      "ลง implementation ก่อนภาพรวม",
      "ใช้ศัพท์ยากจนพูดไม่ลื่น"
    ],
    "modes": {
      "min": "ฟัง 10 นาทีและสรุป 30 วินาที",
      "normal": "ฟัง 15 นาที + พูด 5 นาที",
      "deep": "ทำ Practice Test เต็มชุด"
    },
    "success": [
      "คะแนนดีขึ้นหรือรู้ gap ชัด",
      "พูด architecture 5 นาที",
      "ใช้ because / trade-off / constraint ได้"
    ],
    "prompt": "ช่วยเป็น interviewer ถาม architecture ของระบบผมจากภาพรวมไปหารายละเอียด และถาม Why did you choose this approach?"
  },
  {
    "title": "AWS Final & Exam",
    "subtitle": "ปิด certification เพื่อคืนเวลาให้ภาษา",
    "objective": "เข้าสอบหรือจองวันสอบที่เลื่อนไม่ได้",
    "why": "Certification มีประโยชน์เมื่อปิดได้ การเรียนต่อแบบไม่มีวันสอบจะกินเวลาจากการสื่อสารและตลาดงาน",
    "outcomes": [
      {
        "name": "ทำ Final Practice",
        "detail": "เป้าหมาย 80%+",
        "steps": [
          "ทำเต็มชุด",
          "ดูข้อผิดและข้อเดา",
          "ทบทวน trigger keyword",
          "พักก่อนสอบ 1 วัน"
        ],
        "example": "Final score stable above 80%"
      },
      {
        "name": "สอบหรือจองวันสอบ",
        "detail": "ลงปฏิทินจริง",
        "steps": [
          "เลือกวัน",
          "จอง",
          "เตรียมสถานที่",
          "ทำ retrospective หลังสอบ"
        ],
        "example": "Saturday 10:00 — Friday light review only"
      },
      {
        "name": "ตอบ Why AWS? 5 นาที",
        "detail": "ตอบจากการใช้งานจริง",
        "steps": [
          "เล่าระบบที่ใช้ AWS",
          "ยก cost decision",
          "ยก reliability decision",
          "สรุปสิ่งที่ certification เติม"
        ],
        "example": "I avoided NAT Gateway in dev because recurring cost did not justify the workload."
      }
    ],
    "mistakes": [
      "รอพร้อม 100%",
      "อ่านหนักคืนก่อนสอบ",
      "ตอบด้วยรายชื่อ service",
      "มองการสอบไม่ผ่านเป็นความล้มเหลว"
    ],
    "modes": {
      "min": "ทบทวน Error Log 15 นาที",
      "normal": "ทบทวน trigger keyword + พูด Why AWS",
      "deep": "Final Practice + เตรียมวันสอบ"
    },
    "success": [
      "สอบหรือมีวันสอบชัด",
      "มี retrospective",
      "อธิบาย AWS จากประสบการณ์ได้"
    ],
    "prompt": "ช่วยซ้อม Why AWS certification? และ How have you used AWS in production? ถามต่อเรื่อง cost reliability และ trade-offs"
  },
  {
    "title": "Listening Habit",
    "subtitle": "ฟังเพื่อจับความหมาย ไม่ใช่แปลทุกคำ",
    "objective": "จับ main idea ของ technical conversation ได้แม้ฟังไม่ครบทุกคำ",
    "why": "สัมภาษณ์จริงต้องจับ intent ว่าถาม decision challenge scale หรือ trade-off มากกว่าฟังทุกคำ",
    "outcomes": [
      {
        "name": "ฟังคลิปเทค 3 คลิป",
        "detail": "คลิปละ 10 นาที",
        "steps": [
          "ฟังไม่เปิด subtitle",
          "จด Who / Problem / Decision / Result",
          "เปิด transcript ตรวจ",
          "สรุปสั้น"
        ],
        "example": "Problem: API latency. Decision: Add Redis cache."
      },
      {
        "name": "พูดสรุปคลิปละ 1 นาที",
        "detail": "ใช้คำง่าย",
        "steps": [
          "ปิดคลิป",
          "บอกหัวข้อ",
          "บอก decision",
          "บอก lesson"
        ],
        "example": "They discussed API performance and reduced database load with caching."
      },
      {
        "name": "สร้าง Vocabulary List",
        "detail": "10–15 คำที่ใช้จริง",
        "steps": [
          "เลือกคำที่เกิดซ้ำ",
          "เขียนบริบท",
          "แต่งประโยคจากงาน",
          "พูดออกเสียง"
        ],
        "example": "trade-off — The main trade-off was higher operational complexity."
      }
    ],
    "mistakes": [
      "เลือกคลิปยากเกินไป",
      "เปิด subtitle ทันที",
      "เก็บศัพท์แต่ไม่ใช้",
      "คาดหวังฟังครบทุกคำ"
    ],
    "modes": {
      "min": "ฟัง 10 นาที",
      "normal": "ฟัง 10 นาที + สรุป 1 นาที",
      "deep": "ทำครบ 3 คลิปและ vocabulary list"
    },
    "success": [
      "จับ main idea 2/3 คลิป",
      "พูดสรุปไม่อ่าน",
      "มีศัพท์ใช้จริง 10 คำ"
    ],
    "prompt": "ผมจะส่งสรุปจากคลิป technical ให้ ช่วยตรวจ main idea แล้วถามต่อ 3 ข้อเหมือน interviewer"
  },
  {
    "title": "Daily Work English",
    "subtitle": "ใช้สิ่งที่ทำงานอยู่แล้วเป็นเนื้อหาฝึก",
    "objective": "พูดเรื่องงานประจำวันได้โดยไม่ต้องแปลทุกประโยค",
    "why": "สัมภาษณ์เริ่มจากสิ่งที่คุณทำอยู่ หากเล่า bug feature และ decision ได้ การพูดประสบการณ์จะง่ายขึ้น",
    "outcomes": [
      {
        "name": "พูด Standup 3 วัน",
        "detail": "ครั้งละ 3–5 นาที",
        "steps": [
          "Yesterday",
          "Today",
          "Blocker",
          "Next step"
        ],
        "example": "Yesterday, I reviewed the authentication flow. Today, I’m fixing token validation."
      },
      {
        "name": "ฟัง Engineering Update 45 นาที",
        "detail": "เก็บภาษารายงานสถานะ",
        "steps": [
          "จด progress phrases",
          "จด uncertainty phrases",
          "นำมาใช้กับงาน",
          "พูดตาม"
        ],
        "example": "I’m currently investigating... The main risk is..."
      },
      {
        "name": "อธิบาย Feature 1 เรื่อง",
        "detail": "ไม่เกิน 150 คำ",
        "steps": [
          "บอก problem",
          "บอก flow",
          "บอก responsibility",
          "บอก result"
        ],
        "example": "The feature allows employees to enroll in a benefit plan."
      }
    ],
    "mistakes": [
      "พูดศัพท์เทคล้วนไม่มีบริบท",
      "อ่าน script ทุกคำ",
      "เล่า action ไม่มีเหตุผล",
      "รอเรื่องใหญ่ก่อนฝึก"
    ],
    "modes": {
      "min": "พูด standup 3 นาที",
      "normal": "Standup + ฟัง 10 นาที",
      "deep": "เขียน feature explanation และอัดคลิป"
    },
    "success": [
      "Standup 3 รอบ",
      "ใช้ประโยค uncertainty ได้",
      "อธิบาย feature ครบ problem/action/result"
    ],
    "prompt": "ช่วยเป็นเพื่อนร่วมทีมใน daily standup ถาม Yesterday Today Blocker Next step ทีละข้อ"
  },
  {
    "title": "Clarifying Questions",
    "subtitle": "ฝึกเอาตัวรอดเมื่อฟังไม่ทัน",
    "objective": "กล้าหยุด ถามย้ำ และยืนยันความเข้าใจก่อนตอบ",
    "why": "การถามย้ำอย่างมืออาชีพดีกว่าตอบผิดประเด็น และเป็น communication skill ที่ interviewer ให้คุณค่า",
    "outcomes": [
      {
        "name": "ฝึก Clarification 10 ประโยค",
        "detail": "เลือกประโยคที่เป็นธรรมชาติ",
        "steps": [
          "แบ่ง repeat / detail / confirm",
          "อ่านออกเสียง",
          "แทนสถานการณ์จริง",
          "ใช้ 3 ประโยคใน role-play"
        ],
        "example": "When you say scale, do you mean traffic volume or team size?"
      },
      {
        "name": "Pause-and-Respond 10 รอบ",
        "detail": "ฝึกไม่รีบตอบ",
        "steps": [
          "ฟังคำถาม",
          "หยุด",
          "ทวนคำถาม",
          "ตอบ 30–60 วินาที"
        ],
        "example": "So the question is about how I handled a production incident."
      },
      {
        "name": "Role-play Requirement 15 นาที",
        "detail": "ถามก่อนเสนอ solution",
        "steps": [
          "ถาม user",
          "ถาม scale",
          "ถาม deadline",
          "ถาม constraints",
          "สรุปกลับ"
        ],
        "example": "Before suggesting the architecture, I’d like to clarify the expected traffic."
      }
    ],
    "mistakes": [
      "พูด Sorry? อย่างเดียว",
      "แกล้งเข้าใจ",
      "ถามหลายคำถามพร้อมกัน",
      "เสนอ solution ก่อนรู้ requirement"
    ],
    "modes": {
      "min": "ฝึก 3 clarification phrases",
      "normal": "Pause-and-Respond 3 รอบ",
      "deep": "Role-play 15 นาที"
    },
    "success": [
      "มี phrases ใช้จริง 5 ประโยค",
      "ทวนคำถามก่อนตอบ",
      "ถาม requirement ได้ 4 มิติ"
    ],
    "prompt": "ช่วย role-play เป็น Product Owner ที่ให้ requirement ไม่ครบ ผมต้องถาม clarification ก่อนออกแบบ solution"
  },
  {
    "title": "Month 2 Checkpoint",
    "subtitle": "เปรียบเทียบกับตัวเองใน Week 1",
    "objective": "เห็นหลักฐานว่าฟังและพูดดีขึ้น และเลือก bottleneck เพียง 3 เรื่อง",
    "why": "Checkpoint ป้องกันความรู้สึกว่าไม่เก่งขึ้น และช่วยไม่ให้เพิ่มกิจกรรมใหม่เกินจำเป็น",
    "outcomes": [
      {
        "name": "อัด Self-introduction ใหม่ 3 นาที",
        "detail": "หัวข้อเดียวกับ Week 1",
        "steps": [
          "ใช้ keyword เดิม",
          "อัดเทคเดียว",
          "เทียบ pauses / clarity",
          "จดดีขึ้น 3 ข้อ"
        ],
        "example": "Improved: fewer pauses. Gap: answers still too long."
      },
      {
        "name": "ฟัง Mock Interview 20 นาที",
        "detail": "สรุป 3 นาที",
        "steps": [
          "ฟังไม่เปิด transcript",
          "จดคำถามหลัก",
          "พูดสรุป",
          "ตรวจ transcript"
        ],
        "example": "The interviewer focused on ownership, incidents, and trade-offs."
      },
      {
        "name": "เลือก Bottleneck 3 เรื่อง",
        "detail": "กำหนด drill",
        "steps": [
          "ดู recordings",
          "จัดหมวด",
          "เลือก 3 เรื่องที่เกิดซ้ำ",
          "กำหนด drill เล็ก"
        ],
        "example": "Long questions → note keywords. Filler words → pause 2 seconds."
      }
    ],
    "mistakes": [
      "เทียบกับ native speaker",
      "มองแต่ข้อผิด",
      "แก้ 10 เรื่องพร้อมกัน",
      "เปลี่ยนแอปแทนฝึกซ้ำ"
    ],
    "modes": {
      "min": "อัด self-introduction 3 นาที",
      "normal": "อัดและเทียบ Week 1",
      "deep": "ทำครบและวาง bottleneck plan"
    },
    "success": [
      "มี before/after",
      "สรุป mock ได้",
      "มี bottleneck 3 เรื่อง"
    ],
    "prompt": "ช่วยทำ Month 2 Review เปรียบเทียบ Week 1 กับ Week 8 แล้วเลือก bottleneck เพียง 3 เรื่อง"
  },
  {
    "title": "Career Positioning",
    "subtitle": "กำหนดว่าตลาดควรจำคุณว่าเป็นใคร",
    "objective": "เลือก target role 2 แบบและสร้าง positioning statement",
    "why": "ถ้าโปรไฟล์พยายามเป็นทุกอย่าง Recruiter จะจำไม่ได้ คุณต้องมีแกนหลักและหลักฐานรองรับ",
    "outcomes": [
      {
        "name": "วิเคราะห์ JD 10 ตำแหน่ง",
        "detail": "หา keyword และ recurring requirements",
        "steps": [
          "เลือก role ใกล้เคียงกัน",
          "ไฮไลต์คำซ้ำ",
          "แบ่ง Must / Nice",
          "ดู gap จริง"
        ],
        "example": "Recurring: TypeScript, Node.js, AWS, system design, ownership"
      },
      {
        "name": "เลือก Target Role 2 แบบ",
        "detail": "มี primary และ secondary",
        "steps": [
          "Primary role",
          "Secondary role",
          "เขียนเหตุผล",
          "ตัด role ที่ห่างเกิน"
        ],
        "example": "Primary: Full-Stack Engineer. Secondary: Backend Engineer with Cloud ownership."
      },
      {
        "name": "เขียน Positioning Statement",
        "detail": "ไม่เกิน 3 บรรทัด",
        "steps": [
          "ใครคือคุณ",
          "แก้ปัญหาอะไร",
          "หลักฐานอะไร",
          "เป้าหมาย role"
        ],
        "example": "Full-stack engineer who owns systems end to end, with strong backend, AWS, and delivery experience."
      }
    ],
    "mistakes": [
      "เลือก role 5 แบบ",
      "คัดลอก keyword โดยไม่เข้าใจ",
      "ใช้ title เกินประสบการณ์",
      "เขียน statement กว้างเกินไป"
    ],
    "modes": {
      "min": "อ่าน JD 2 ตำแหน่ง",
      "normal": "วิเคราะห์ 5 JD",
      "deep": "ทำครบ 10 JD และ positioning"
    },
    "success": [
      "มี target role 2 แบบ",
      "มี keyword list",
      "มี positioning statement"
    ],
    "prompt": "ช่วยวิเคราะห์ positioning ของผมจากประสบการณ์จริง และท้าทายว่าข้อความไหนยังไม่มีหลักฐาน"
  },
  {
    "title": "Resume Impact Rewrite",
    "subtitle": "เปลี่ยนหน้าที่ให้เป็นผลลัพธ์",
    "objective": "ทำ Resume V1 ที่เน้น ownership scale และ impact",
    "why": "Recruiter อ่านเร็วมาก Bullet ต้องบอกสิ่งที่ทำ ขอบเขต และผลลัพธ์ ไม่ใช่หน้าที่ทั่วไป",
    "outcomes": [
      {
        "name": "แก้ Experience 1–2 ตำแหน่ง",
        "detail": "Action + Scope + Impact",
        "steps": [
          "เลือก bullet สำคัญ",
          "ขึ้นต้น action verb",
          "ใส่ scale",
          "ใส่ผลลัพธ์"
        ],
        "example": "Resolved ORM memory pressure by replacing critical joins with raw SQL, reducing peak memory usage."
      },
      {
        "name": "หา Metric หรือ Proxy 8 จุด",
        "detail": "ไม่แต่งตัวเลข",
        "steps": [
          "ค้น log/notes",
          "ใช้ users/rows/services",
          "ใช้ before-after ถ้ามี",
          "ใช้ qualitative proxy หากไม่มี"
        ],
        "example": "Served 40 users; migrated 200GB; handled 675M-row scale estimate."
      },
      {
        "name": "ตรวจ ATS Structure",
        "detail": "เรียบง่ายและอ่านง่าย",
        "steps": [
          "ใช้ heading มาตรฐาน",
          "ตัด icon/table ซับซ้อน",
          "ใช้ keyword ตามจริง",
          "ตรวจ timeline"
        ],
        "example": "Summary / Experience / Skills / Education"
      }
    ],
    "mistakes": [
      "แต่ง metric",
      "ใช้ bullet ยาวเกิน 3 บรรทัด",
      "ใส่ทุกเทคโนโลยี",
      "เขียนหน้าที่แทน impact"
    ],
    "modes": {
      "min": "แก้ bullet 2 ข้อ",
      "normal": "แก้หนึ่งตำแหน่งงาน",
      "deep": "ทำ Resume V1 ทั้งฉบับ"
    },
    "success": [
      "Resume V1 ไม่เกิน 2 หน้า",
      "มี impact bullets",
      "timeline สอดคล้อง"
    ],
    "prompt": "ช่วยรีวิว Resume bullet โดยถามหลักฐานก่อนเติม metric และตัดคำที่กว้างเกินจริง"
  },
  {
    "title": "Scale & Performance Story",
    "subtitle": "สร้างเรื่องเด่นจาก migration และ ORM",
    "objective": "เล่า performance problem เป็นเรื่องที่มี measurement และ decision",
    "why": "เรื่องนี้แสดงว่าคุณไม่ได้แค่เขียนโค้ด แต่ diagnose bottleneck และเลือก trade-off ได้",
    "outcomes": [
      {
        "name": "เขียน Case Study Migration",
        "detail": "Context / Constraint / Decision / Result",
        "steps": [
          "บอก scale",
          "บอก risk",
          "บอก POC",
          "บอก decision"
        ],
        "example": "45k items/store × 15k stores required careful partitioning and memory control."
      },
      {
        "name": "เขียน ORM Memory Story",
        "detail": "เน้นวิธีวัด",
        "steps": [
          "อธิบาย symptom",
          "วัด memory/query",
          "เปรียบเทียบ alternatives",
          "สรุป result"
        ],
        "example": "Heavy ORM joins loaded ~38MB; raw SQL reduced memory pressure for critical paths."
      },
      {
        "name": "อัดคลิป 5 นาที",
        "detail": "พูดแบบ interviewer",
        "steps": [
          "เปิดภาพรวม",
          "เล่า challenge",
          "อธิบาย why",
          "ปิดด้วย lesson"
        ],
        "example": "I did not remove ORM everywhere; I used raw SQL only on performance-critical paths."
      }
    ],
    "mistakes": [
      "พูดว่า ORM แย่ทั้งหมด",
      "ไม่มี measurement",
      "เล่ารายละเอียดก่อน context",
      "ไม่พูด trade-off"
    ],
    "modes": {
      "min": "เขียน outline 5 bullet",
      "normal": "อัดคลิป 3 นาที",
      "deep": "case study + diagram + video"
    },
    "success": [
      "มี case study 1 เรื่อง",
      "อธิบาย trade-off ได้",
      "มี recording"
    ],
    "prompt": "ช่วยสัมภาษณ์ผมเรื่อง ORM memory issue ถาม measurement alternatives และ why raw SQL"
  },
  {
    "title": "Solo Ownership Story",
    "subtitle": "เปลี่ยนประสบการณ์ end-to-end เป็นหลักฐาน",
    "objective": "เล่า ownership โดยไม่ฟังเหมือนทำทุกอย่างคนเดียวแบบไร้ทีม",
    "why": "Global teamsให้ค่าคนที่รับผิดชอบตั้งแต่ requirement ถึง production แต่ยังสื่อสารและตัดสินใจอย่างเป็นระบบ",
    "outcomes": [
      {
        "name": "เขียน Survey Hub Case Study",
        "detail": "Requirement ถึง deployment",
        "steps": [
          "business context",
          "architecture",
          "delivery",
          "maintenance"
        ],
        "example": "I owned requirement clarification, schema design, APIs, frontend, CI/CD, and AWS deployment."
      },
      {
        "name": "วาด Architecture Diagram",
        "detail": "เห็น flow และ boundary",
        "steps": [
          "users",
          "edge/network",
          "services",
          "data/storage",
          "CI/CD"
        ],
        "example": "Cloudflare → Nginx → Docker services → DB/S3"
      },
      {
        "name": "ตอบ Why this architecture?",
        "detail": "5 นาที",
        "steps": [
          "constraint",
          "alternatives",
          "decision",
          "future path"
        ],
        "example": "Kubernetes was unnecessary for a small team and limited workload."
      }
    ],
    "mistakes": [
      "โอ้อวดว่าทำคนเดียวทุกอย่าง",
      "ไม่พูด stakeholder",
      "diagram รายละเอียดเกิน",
      "ไม่มีข้อจำกัด"
    ],
    "modes": {
      "min": "วาด high-level diagram",
      "normal": "พูด 5 นาที",
      "deep": "case study เต็ม"
    },
    "success": [
      "มี diagram",
      "มี ownership story",
      "อธิบายทางเลือกได้"
    ],
    "prompt": "ช่วยเป็น senior engineer ถาม architecture ของ Survey Hub และท้าทาย trade-offs"
  },
  {
    "title": "Security Leadership Story",
    "subtitle": "เล่า SAST และ bug bounty อย่างมืออาชีพ",
    "objective": "แสดง security ownership และการนำทีม",
    "why": "Security story ทำให้คุณต่างจาก full-stack ทั่วไป เพราะแสดง risk thinking การสื่อสาร และ remediation",
    "outcomes": [
      {
        "name": "เขียน STAR 2 เรื่อง",
        "detail": "SAST และ Bug Bounty",
        "steps": [
          "situation",
          "task",
          "action",
          "result"
        ],
        "example": "I defined remediation scope, test scenarios, and root-cause explanations for junior engineers."
      },
      {
        "name": "สร้าง Secure SDLC Checklist",
        "detail": "ใช้กับงานจริง",
        "steps": [
          "secrets",
          "dependencies",
          "SAST",
          "auth",
          "logging"
        ],
        "example": "No secrets in repo; dependency scanning; authorization tests."
      },
      {
        "name": "Mock Security Q&A",
        "detail": "20 นาที",
        "steps": [
          "API security",
          "token validation",
          "least privilege",
          "incident response"
        ],
        "example": "I separate authentication from authorization and default to deny when config is missing."
      }
    ],
    "mistakes": [
      "พูดช่องโหว่ละเอียดจนเสี่ยง",
      "อ้าง leadership แต่ไม่มี action",
      "ใช้ buzzword",
      "ไม่พูด verification"
    ],
    "modes": {
      "min": "เขียน STAR 1 เรื่อง",
      "normal": "ตอบ security 5 ข้อ",
      "deep": "2 stories + checklist + mock"
    },
    "success": [
      "มี STAR 2 เรื่อง",
      "มี checklist",
      "ตอบ security ได้เป็นระบบ"
    ],
    "prompt": "ช่วย mock security interview จากประสบการณ์ SAST bug bounty และ auth library ของผม"
  },
  {
    "title": "Behavioral Story Bank I",
    "subtitle": "เตรียมคำตอบที่ไม่กว้าง",
    "objective": "สร้าง STAR stories 4 เรื่องแรก",
    "why": "Behavioral interview วัดวิธีทำงาน ไม่ใช่ภาษาเพียงอย่างเดียว การมีเรื่องจริงช่วยลด cognitive load",
    "outcomes": [
      {
        "name": "เตรียม Challenge Story",
        "detail": "ปัญหายากที่แก้",
        "steps": [
          "context",
          "difficulty",
          "action",
          "result"
        ],
        "example": "Production incident or memory issue"
      },
      {
        "name": "เตรียม Failure Story",
        "detail": "มี ownership และ lesson",
        "steps": [
          "เลือก failure จริง",
          "ยอมรับส่วนของตัวเอง",
          "บอก correction",
          "บอก prevention"
        ],
        "example": "A deployment issue led me to improve rollback and validation."
      },
      {
        "name": "เตรียม Conflict Story",
        "detail": "ไม่ทำให้อีกฝ่ายดูแย่",
        "steps": [
          "describe disagreement",
          "listen",
          "data",
          "decision"
        ],
        "example": "I aligned QA and engineering using reproducible test cases."
      }
    ],
    "mistakes": [
      "เลือกเรื่องที่ไม่มี failure จริง",
      "โทษคนอื่น",
      "คำตอบยาว 10 นาที",
      "ไม่มี lesson"
    ],
    "modes": {
      "min": "outline 1 story",
      "normal": "เขียน 2 STAR",
      "deep": "เขียน 4 และอัด mock"
    },
    "success": [
      "มี STAR อย่างน้อย 4",
      "แต่ละเรื่อง 2–3 นาที",
      "มี lesson ชัด"
    ],
    "prompt": "ช่วยถาม behavioral interview และหยุดผมหากคำตอบยาวหรือไม่มีผลลัพธ์"
  },
  {
    "title": "Behavioral Story Bank II",
    "subtitle": "เติม leadership ambiguity และ priority",
    "objective": "สร้าง stories ที่ใช้กับ senior-level signal",
    "why": "แม้ title ไม่ใช่ manager คุณแสดง leadership ผ่าน scope decision mentoring และ stakeholder alignment ได้",
    "outcomes": [
      {
        "name": "Leadership Story",
        "detail": "นำโดยไม่มี authority",
        "steps": [
          "scope",
          "people",
          "decision",
          "result"
        ],
        "example": "Bug bounty remediation leadership"
      },
      {
        "name": "Ambiguity Story",
        "detail": "requirement ไม่ชัด",
        "steps": [
          "unknowns",
          "questions",
          "POC",
          "decision"
        ],
        "example": "Claim Wise POC and API contracts"
      },
      {
        "name": "Priority Story",
        "detail": "หลายงานพร้อมกัน",
        "steps": [
          "criteria",
          "trade-off",
          "communication",
          "result"
        ],
        "example": "Production fix vs feature delivery"
      }
    ],
    "mistakes": [
      "ใช้ leadership = สั่งคน",
      "ไม่พูด stakeholder",
      "priority แบบทำทุกอย่าง",
      "ไม่มีหลักฐาน"
    ],
    "modes": {
      "min": "outline 1 story",
      "normal": "อัด 2 stories",
      "deep": "ทำครบ 3 และ mock"
    },
    "success": [
      "มี stories 3 หมวด",
      "อธิบาย decision criteria",
      "คำตอบกระชับ"
    ],
    "prompt": "ช่วย mock leadership ambiguity prioritization โดยถาม follow-up แบบ recruiter"
  },
  {
    "title": "Month 4 Checkpoint",
    "subtitle": "ล็อก Resume V1 และ Story Bank",
    "objective": "ตรวจว่าคุณสามารถเล่าตัวเองได้สอดคล้องทุกช่องทาง",
    "why": "ก่อนเริ่ม coding และ system design ควรมี narrative ที่มั่นคง ไม่เช่นนั้นความพร้อมจะกระจาย",
    "outcomes": [
      {
        "name": "Review Resume V1",
        "detail": "ตรวจ impact และ truthfulness",
        "steps": [
          "อ่านทุก bullet",
          "ถามหลักฐาน",
          "ตัดซ้ำ",
          "ตรวจ keyword"
        ],
        "example": "Every bullet must survive interviewer follow-up."
      },
      {
        "name": "อัด 30-minute Mock",
        "detail": "intro + technical + behavioral",
        "steps": [
          "record",
          "timestamp จุดติด",
          "ให้คะแนน clarity",
          "เลือก 3 gaps"
        ],
        "example": "Intro 3 min, story 10 min, architecture 10 min, review 7 min"
      },
      {
        "name": "วาง Skill Gap Matrix",
        "detail": "Ready / Needs Work / Missing",
        "steps": [
          "English",
          "coding",
          "system design",
          "resume",
          "market"
        ],
        "example": "Coding: missing baseline; English: improving; Resume: V1 ready"
      }
    ],
    "mistakes": [
      "แก้ Resume ไม่จบ",
      "เพิ่ม story ใหม่เรื่อยๆ",
      "ให้คะแนนตามความรู้สึก",
      "แก้ทุก gap พร้อมกัน"
    ],
    "modes": {
      "min": "review Resume 20 นาที",
      "normal": "mock 20 นาที",
      "deep": "full checkpoint"
    },
    "success": [
      "Resume V1 พร้อม",
      "มี mock recording",
      "มี gap matrix"
    ],
    "prompt": "ช่วยทำ Month 4 checkpoint และเลือก gap ที่ควรโฟกัสเดือนถัดไปเพียง 2 เรื่อง"
  },
  {
    "title": "Coding Baseline",
    "subtitle": "เริ่ม LeetCode แบบไม่ grind",
    "objective": "วัด algorithm basics และการคิดออกเสียง",
    "why": "เป้าหมายไม่ใช่แก้โจทย์จำนวนมาก แต่ฝึก pattern และ communication",
    "outcomes": [
      {
        "name": "Easy 3 ข้อ Array/Hash Map",
        "detail": "โฟกัส pattern: Array/Hash Map",
        "steps": [
          "เลือกโจทย์ตาม pattern",
          "คิดเอง 20–25 นาที",
          "พูด approach ก่อน code",
          "ดูเฉลยหลังพยายาม",
          "เขียนใหม่โดยไม่เปิด"
        ],
        "example": "I would start with a brute-force approach, then optimize with a hash map."
      },
      {
        "name": "อธิบาย Big O 5 นาที",
        "detail": "โฟกัส pattern: Array/Hash Map",
        "steps": [
          "เขียน trigger",
          "เขียน invariant",
          "เขียน complexity",
          "ใส่ตัวอย่างจากโจทย์"
        ],
        "example": "I would start with a brute-force approach, then optimize with a hash map."
      },
      {
        "name": "ดู Mock Coding 30 นาที",
        "detail": "โฟกัส pattern: Array/Hash Map",
        "steps": [
          "ตั้งเวลา",
          "ถาม clarification",
          "คิดออกเสียง",
          "ทดสอบ edge cases",
          "สรุป complexity"
        ],
        "example": "I would start with a brute-force approach, then optimize with a hash map."
      }
    ],
    "mistakes": [
      "รีบดูเฉลย",
      "จำ code โดยไม่เข้าใจ",
      "เงียบระหว่าง coding",
      "ไม่ทดสอบ edge case"
    ],
    "modes": {
      "min": "อ่านโจทย์และพูด approach 10 นาที",
      "normal": "ทำ 1 ข้อพร้อมอธิบาย",
      "deep": "ทำ 2 ข้อ + mock + pattern note"
    },
    "success": [
      "อธิบาย Array/Hash Map ได้",
      "ทำโจทย์เป้าหมาย",
      "พูด complexity และ edge cases"
    ],
    "prompt": "ช่วยเป็น coding interviewer เรื่อง Array/Hash Map ให้โจทย์ทีละข้อ อย่าเฉลยทันที ถาม clarification และบังคับให้ผมคิดออกเสียง"
  },
  {
    "title": "Array & Hash Map",
    "subtitle": "สร้าง pattern ที่พบบ่อยที่สุด",
    "objective": "รู้ว่าเมื่อไรควรใช้ frequency map หรือ lookup",
    "why": "หลาย coding rounds เริ่มจาก data lookup และ duplicate detection",
    "outcomes": [
      {
        "name": "ทำ 4 ข้อ",
        "detail": "โฟกัส pattern: Hash Map",
        "steps": [
          "เลือกโจทย์ตาม pattern",
          "คิดเอง 20–25 นาที",
          "พูด approach ก่อน code",
          "ดูเฉลยหลังพยายาม",
          "เขียนใหม่โดยไม่เปิด"
        ],
        "example": "We can trade O(n) space for O(n) time."
      },
      {
        "name": "เขียน pattern note 1 หน้า",
        "detail": "โฟกัส pattern: Hash Map",
        "steps": [
          "เขียน trigger",
          "เขียน invariant",
          "เขียน complexity",
          "ใส่ตัวอย่างจากโจทย์"
        ],
        "example": "We can trade O(n) space for O(n) time."
      },
      {
        "name": "พูด solution ทุกข้อ",
        "detail": "โฟกัส pattern: Hash Map",
        "steps": [
          "ตั้งเวลา",
          "ถาม clarification",
          "คิดออกเสียง",
          "ทดสอบ edge cases",
          "สรุป complexity"
        ],
        "example": "We can trade O(n) space for O(n) time."
      }
    ],
    "mistakes": [
      "รีบดูเฉลย",
      "จำ code โดยไม่เข้าใจ",
      "เงียบระหว่าง coding",
      "ไม่ทดสอบ edge case"
    ],
    "modes": {
      "min": "อ่านโจทย์และพูด approach 10 นาที",
      "normal": "ทำ 1 ข้อพร้อมอธิบาย",
      "deep": "ทำ 2 ข้อ + mock + pattern note"
    },
    "success": [
      "อธิบาย Hash Map ได้",
      "ทำโจทย์เป้าหมาย",
      "พูด complexity และ edge cases"
    ],
    "prompt": "ช่วยเป็น coding interviewer เรื่อง Hash Map ให้โจทย์ทีละข้อ อย่าเฉลยทันที ถาม clarification และบังคับให้ผมคิดออกเสียง"
  },
  {
    "title": "Two Pointers",
    "subtitle": "ลด nested loops ด้วยตำแหน่งซ้ายขวา",
    "objective": "มองเห็น sorted-array pattern",
    "why": "Two pointers เป็น pattern พื้นฐานและช่วยให้คุณอธิบาย invariant",
    "outcomes": [
      {
        "name": "ทำ 4 ข้อ",
        "detail": "โฟกัส pattern: Two Pointers",
        "steps": [
          "เลือกโจทย์ตาม pattern",
          "คิดเอง 20–25 นาที",
          "พูด approach ก่อน code",
          "ดูเฉลยหลังพยายาม",
          "เขียนใหม่โดยไม่เปิด"
        ],
        "example": "Because the array is sorted, moving the left pointer increases the sum."
      },
      {
        "name": "อธิบาย invariant",
        "detail": "โฟกัส pattern: Two Pointers",
        "steps": [
          "เขียน trigger",
          "เขียน invariant",
          "เขียน complexity",
          "ใส่ตัวอย่างจากโจทย์"
        ],
        "example": "Because the array is sorted, moving the left pointer increases the sum."
      },
      {
        "name": "Mock 1 ข้อ 30 นาที",
        "detail": "โฟกัส pattern: Two Pointers",
        "steps": [
          "ตั้งเวลา",
          "ถาม clarification",
          "คิดออกเสียง",
          "ทดสอบ edge cases",
          "สรุป complexity"
        ],
        "example": "Because the array is sorted, moving the left pointer increases the sum."
      }
    ],
    "mistakes": [
      "รีบดูเฉลย",
      "จำ code โดยไม่เข้าใจ",
      "เงียบระหว่าง coding",
      "ไม่ทดสอบ edge case"
    ],
    "modes": {
      "min": "อ่านโจทย์และพูด approach 10 นาที",
      "normal": "ทำ 1 ข้อพร้อมอธิบาย",
      "deep": "ทำ 2 ข้อ + mock + pattern note"
    },
    "success": [
      "อธิบาย Two Pointers ได้",
      "ทำโจทย์เป้าหมาย",
      "พูด complexity และ edge cases"
    ],
    "prompt": "ช่วยเป็น coding interviewer เรื่อง Two Pointers ให้โจทย์ทีละข้อ อย่าเฉลยทันที ถาม clarification และบังคับให้ผมคิดออกเสียง"
  },
  {
    "title": "Sliding Window",
    "subtitle": "จัดการ subarray/substring",
    "objective": "รู้ว่าเมื่อไร window ขยายหรือหด",
    "why": "Pattern นี้วัดการคิดเป็น state และ condition",
    "outcomes": [
      {
        "name": "ทำ 4 ข้อ",
        "detail": "โฟกัส pattern: Sliding Window",
        "steps": [
          "เลือกโจทย์ตาม pattern",
          "คิดเอง 20–25 นาที",
          "พูด approach ก่อน code",
          "ดูเฉลยหลังพยายาม",
          "เขียนใหม่โดยไม่เปิด"
        ],
        "example": "I expand the right pointer and shrink from the left when the constraint is violated."
      },
      {
        "name": "วาด window movement",
        "detail": "โฟกัส pattern: Sliding Window",
        "steps": [
          "เขียน trigger",
          "เขียน invariant",
          "เขียน complexity",
          "ใส่ตัวอย่างจากโจทย์"
        ],
        "example": "I expand the right pointer and shrink from the left when the constraint is violated."
      },
      {
        "name": "อธิบาย brute force vs optimized",
        "detail": "โฟกัส pattern: Sliding Window",
        "steps": [
          "ตั้งเวลา",
          "ถาม clarification",
          "คิดออกเสียง",
          "ทดสอบ edge cases",
          "สรุป complexity"
        ],
        "example": "I expand the right pointer and shrink from the left when the constraint is violated."
      }
    ],
    "mistakes": [
      "รีบดูเฉลย",
      "จำ code โดยไม่เข้าใจ",
      "เงียบระหว่าง coding",
      "ไม่ทดสอบ edge case"
    ],
    "modes": {
      "min": "อ่านโจทย์และพูด approach 10 นาที",
      "normal": "ทำ 1 ข้อพร้อมอธิบาย",
      "deep": "ทำ 2 ข้อ + mock + pattern note"
    },
    "success": [
      "อธิบาย Sliding Window ได้",
      "ทำโจทย์เป้าหมาย",
      "พูด complexity และ edge cases"
    ],
    "prompt": "ช่วยเป็น coding interviewer เรื่อง Sliding Window ให้โจทย์ทีละข้อ อย่าเฉลยทันที ถาม clarification และบังคับให้ผมคิดออกเสียง"
  },
  {
    "title": "Stack & Queue",
    "subtitle": "ฝึก LIFO/FIFO reasoning",
    "objective": "แก้โจทย์ parsing และ traversal",
    "why": "Stack/queue เชื่อมไป BFS DFS และ production queues",
    "outcomes": [
      {
        "name": "ทำ 4 ข้อ",
        "detail": "โฟกัส pattern: Stack/Queue",
        "steps": [
          "เลือกโจทย์ตาม pattern",
          "คิดเอง 20–25 นาที",
          "พูด approach ก่อน code",
          "ดูเฉลยหลังพยายาม",
          "เขียนใหม่โดยไม่เปิด"
        ],
        "example": "The stack stores unresolved opening brackets."
      },
      {
        "name": "เขียน template",
        "detail": "โฟกัส pattern: Stack/Queue",
        "steps": [
          "เขียน trigger",
          "เขียน invariant",
          "เขียน complexity",
          "ใส่ตัวอย่างจากโจทย์"
        ],
        "example": "The stack stores unresolved opening brackets."
      },
      {
        "name": "พูด edge cases",
        "detail": "โฟกัส pattern: Stack/Queue",
        "steps": [
          "ตั้งเวลา",
          "ถาม clarification",
          "คิดออกเสียง",
          "ทดสอบ edge cases",
          "สรุป complexity"
        ],
        "example": "The stack stores unresolved opening brackets."
      }
    ],
    "mistakes": [
      "รีบดูเฉลย",
      "จำ code โดยไม่เข้าใจ",
      "เงียบระหว่าง coding",
      "ไม่ทดสอบ edge case"
    ],
    "modes": {
      "min": "อ่านโจทย์และพูด approach 10 นาที",
      "normal": "ทำ 1 ข้อพร้อมอธิบาย",
      "deep": "ทำ 2 ข้อ + mock + pattern note"
    },
    "success": [
      "อธิบาย Stack/Queue ได้",
      "ทำโจทย์เป้าหมาย",
      "พูด complexity และ edge cases"
    ],
    "prompt": "ช่วยเป็น coding interviewer เรื่อง Stack/Queue ให้โจทย์ทีละข้อ อย่าเฉลยทันที ถาม clarification และบังคับให้ผมคิดออกเสียง"
  },
  {
    "title": "Binary Search",
    "subtitle": "ฝึก boundary และ monotonic condition",
    "objective": "ลด search space อย่างถูกต้อง",
    "why": "Binary search มักผิดเพราะ boundary ไม่ใช่ concept",
    "outcomes": [
      {
        "name": "ทำ 4 ข้อ",
        "detail": "โฟกัส pattern: Binary Search",
        "steps": [
          "เลือกโจทย์ตาม pattern",
          "คิดเอง 20–25 นาที",
          "พูด approach ก่อน code",
          "ดูเฉลยหลังพยายาม",
          "เขียนใหม่โดยไม่เปิด"
        ],
        "example": "The answer space is monotonic, so binary search is applicable."
      },
      {
        "name": "เขียน invariant",
        "detail": "โฟกัส pattern: Binary Search",
        "steps": [
          "เขียน trigger",
          "เขียน invariant",
          "เขียน complexity",
          "ใส่ตัวอย่างจากโจทย์"
        ],
        "example": "The answer space is monotonic, so binary search is applicable."
      },
      {
        "name": "Mock timed 1 ข้อ",
        "detail": "โฟกัส pattern: Binary Search",
        "steps": [
          "ตั้งเวลา",
          "ถาม clarification",
          "คิดออกเสียง",
          "ทดสอบ edge cases",
          "สรุป complexity"
        ],
        "example": "The answer space is monotonic, so binary search is applicable."
      }
    ],
    "mistakes": [
      "รีบดูเฉลย",
      "จำ code โดยไม่เข้าใจ",
      "เงียบระหว่าง coding",
      "ไม่ทดสอบ edge case"
    ],
    "modes": {
      "min": "อ่านโจทย์และพูด approach 10 นาที",
      "normal": "ทำ 1 ข้อพร้อมอธิบาย",
      "deep": "ทำ 2 ข้อ + mock + pattern note"
    },
    "success": [
      "อธิบาย Binary Search ได้",
      "ทำโจทย์เป้าหมาย",
      "พูด complexity และ edge cases"
    ],
    "prompt": "ช่วยเป็น coding interviewer เรื่อง Binary Search ให้โจทย์ทีละข้อ อย่าเฉลยทันที ถาม clarification และบังคับให้ผมคิดออกเสียง"
  },
  {
    "title": "Linked List",
    "subtitle": "ฝึก pointer manipulation",
    "objective": "สื่อสาร pointer movement ก่อน code",
    "why": "โจทย์นี้ดูการจัดการ state และ edge case",
    "outcomes": [
      {
        "name": "ทำ 3 ข้อ",
        "detail": "โฟกัส pattern: Linked List",
        "steps": [
          "เลือกโจทย์ตาม pattern",
          "คิดเอง 20–25 นาที",
          "พูด approach ก่อน code",
          "ดูเฉลยหลังพยายาม",
          "เขียนใหม่โดยไม่เปิด"
        ],
        "example": "Slow moves one step while fast moves two steps."
      },
      {
        "name": "วาด pointer",
        "detail": "โฟกัส pattern: Linked List",
        "steps": [
          "เขียน trigger",
          "เขียน invariant",
          "เขียน complexity",
          "ใส่ตัวอย่างจากโจทย์"
        ],
        "example": "Slow moves one step while fast moves two steps."
      },
      {
        "name": "อธิบาย cycle detection",
        "detail": "โฟกัส pattern: Linked List",
        "steps": [
          "ตั้งเวลา",
          "ถาม clarification",
          "คิดออกเสียง",
          "ทดสอบ edge cases",
          "สรุป complexity"
        ],
        "example": "Slow moves one step while fast moves two steps."
      }
    ],
    "mistakes": [
      "รีบดูเฉลย",
      "จำ code โดยไม่เข้าใจ",
      "เงียบระหว่าง coding",
      "ไม่ทดสอบ edge case"
    ],
    "modes": {
      "min": "อ่านโจทย์และพูด approach 10 นาที",
      "normal": "ทำ 1 ข้อพร้อมอธิบาย",
      "deep": "ทำ 2 ข้อ + mock + pattern note"
    },
    "success": [
      "อธิบาย Linked List ได้",
      "ทำโจทย์เป้าหมาย",
      "พูด complexity และ edge cases"
    ],
    "prompt": "ช่วยเป็น coding interviewer เรื่อง Linked List ให้โจทย์ทีละข้อ อย่าเฉลยทันที ถาม clarification และบังคับให้ผมคิดออกเสียง"
  },
  {
    "title": "Trees BFS/DFS",
    "subtitle": "เตรียม traversal และ recursion",
    "objective": "เข้าใจ tree search ทั้ง recursive และ iterative",
    "why": "Trees เป็นพื้นฐาน system interview และ coding medium",
    "outcomes": [
      {
        "name": "ทำ 4 ข้อ",
        "detail": "โฟกัส pattern: Trees",
        "steps": [
          "เลือกโจทย์ตาม pattern",
          "คิดเอง 20–25 นาที",
          "พูด approach ก่อน code",
          "ดูเฉลยหลังพยายาม",
          "เขียนใหม่โดยไม่เปิด"
        ],
        "example": "DFS explores depth first; BFS is useful for level-order traversal."
      },
      {
        "name": "เขียน BFS/DFS template",
        "detail": "โฟกัส pattern: Trees",
        "steps": [
          "เขียน trigger",
          "เขียน invariant",
          "เขียน complexity",
          "ใส่ตัวอย่างจากโจทย์"
        ],
        "example": "DFS explores depth first; BFS is useful for level-order traversal."
      },
      {
        "name": "Mock 1 ข้อ",
        "detail": "โฟกัส pattern: Trees",
        "steps": [
          "ตั้งเวลา",
          "ถาม clarification",
          "คิดออกเสียง",
          "ทดสอบ edge cases",
          "สรุป complexity"
        ],
        "example": "DFS explores depth first; BFS is useful for level-order traversal."
      }
    ],
    "mistakes": [
      "รีบดูเฉลย",
      "จำ code โดยไม่เข้าใจ",
      "เงียบระหว่าง coding",
      "ไม่ทดสอบ edge case"
    ],
    "modes": {
      "min": "อ่านโจทย์และพูด approach 10 นาที",
      "normal": "ทำ 1 ข้อพร้อมอธิบาย",
      "deep": "ทำ 2 ข้อ + mock + pattern note"
    },
    "success": [
      "อธิบาย Trees ได้",
      "ทำโจทย์เป้าหมาย",
      "พูด complexity และ edge cases"
    ],
    "prompt": "ช่วยเป็น coding interviewer เรื่อง Trees ให้โจทย์ทีละข้อ อย่าเฉลยทันที ถาม clarification และบังคับให้ผมคิดออกเสียง"
  },
  {
    "title": "System Design Framework",
    "subtitle": "มีโครงตอบที่ใช้ซ้ำได้",
    "objective": "สร้าง template ตั้งแต่ requirement ถึง trade-off",
    "why": "Framework ลดความกังวลและช่วยไม่กระโดดเข้า solution เร็วเกินไป",
    "outcomes": [
      {
        "name": "สร้าง Design Template",
        "detail": "Requirement/Estimate/API/Data/Architecture",
        "steps": [
          "functional",
          "non-functional",
          "estimate",
          "API/data",
          "components",
          "failure"
        ],
        "example": "Clarify scale and availability before choosing services."
      },
      {
        "name": "ออกแบบ URL Shortener",
        "detail": "45–60 นาที",
        "steps": [
          "clarify",
          "estimate",
          "API",
          "storage",
          "cache",
          "scale"
        ],
        "example": "Read-heavy workload suggests caching hot URLs."
      },
      {
        "name": "ฟัง System Design 45 นาที",
        "detail": "จับ transition phrases",
        "steps": [
          "จดคำถาม",
          "จด transitions",
          "สรุป trade-off",
          "เทียบ framework"
        ],
        "example": "Let’s start with the requirements before discussing components."
      }
    ],
    "mistakes": [
      "เริ่มวาดทันที",
      "ไม่มี estimate",
      "พูด service list",
      "ไม่สรุป trade-off"
    ],
    "modes": {
      "min": "ทบทวน template 15 นาที",
      "normal": "ออกแบบ 30 นาที",
      "deep": "full mock 60 นาที"
    },
    "success": [
      "มี template",
      "ออกแบบ 1 ระบบ",
      "อธิบาย flow ชัด"
    ],
    "prompt": "ช่วยเป็น system design interviewer ให้ผมออกแบบ URL shortener และอย่าให้ requirement ครบจนกว่าผมจะถาม"
  },
  {
    "title": "File Processing Design",
    "subtitle": "ใช้ประสบการณ์ PDF/S3 เป็น case",
    "objective": "ออกแบบระบบ processing ที่มี queue retry และ observability",
    "why": "ระบบนี้ใกล้กับประสบการณ์คุณ ทำให้ตอบได้ลึกและเชื่อถือได้",
    "outcomes": [
      {
        "name": "ออกแบบ Upload & Processing Flow",
        "detail": "private upload ถึง output",
        "steps": [
          "presigned upload",
          "event",
          "queue",
          "worker",
          "result"
        ],
        "example": "Client uploads to S3 using presigned URL, then an event triggers processing."
      },
      {
        "name": "ออกแบบ Retry/DLQ",
        "detail": "รับมือ failure",
        "steps": [
          "idempotency",
          "retry",
          "DLQ",
          "manual replay"
        ],
        "example": "Use job id as idempotency key."
      },
      {
        "name": "Mock Design 45 นาที",
        "detail": "พูด failure scenarios",
        "steps": [
          "clarify SLA",
          "draw flow",
          "failure",
          "cost",
          "trade-off"
        ],
        "example": "At 400 templates in one month, throughput and human review are constraints."
      }
    ],
    "mistakes": [
      "ลืม idempotency",
      "ไม่มี status tracking",
      "retry ไม่จำกัด",
      "ไม่พูด cost"
    ],
    "modes": {
      "min": "วาด flow",
      "normal": "อธิบาย 20 นาที",
      "deep": "mock เต็ม"
    },
    "success": [
      "มี diagram",
      "มี retry strategy",
      "ตอบ failure ได้"
    ],
    "prompt": "ช่วยสัมภาษณ์ system design ระบบ document processing จาก PDF ไป template และถามเรื่อง retry scale cost"
  },
  {
    "title": "Catalog Sync Design",
    "subtitle": "ใช้ประสบการณ์ข้อมูลมหาศาล",
    "objective": "อธิบาย partitioning backpressure และ consistency",
    "why": "นี่เป็น case ที่แสดง scale reasoning และ trade-off ระหว่าง relational กับ distributed systems",
    "outcomes": [
      {
        "name": "ออกแบบ Ingestion Pipeline",
        "detail": "legacy ถึง modern",
        "steps": [
          "source",
          "batch/stream",
          "queue",
          "consumer",
          "storage"
        ],
        "example": "Use partition key by store to preserve locality."
      },
      {
        "name": "อธิบาย Partitioning",
        "detail": "เลือก key และ hotspot",
        "steps": [
          "access pattern",
          "cardinality",
          "skew",
          "rebalancing"
        ],
        "example": "Hash partition by storeId for even distribution."
      },
      {
        "name": "Mock Scale Q&A",
        "detail": "30 นาที",
        "steps": [
          "throughput",
          "backpressure",
          "replay",
          "consistency"
        ],
        "example": "At-least-once delivery requires idempotent consumers."
      }
    ],
    "mistakes": [
      "ใช้ตัวเลขโดยไม่อธิบาย",
      "เลือก partition key ตาม intuition",
      "ไม่พูด replay",
      "ลืม operational cost"
    ],
    "modes": {
      "min": "อธิบาย access pattern",
      "normal": "วาด pipeline",
      "deep": "full design + mock"
    },
    "success": [
      "มี design",
      "อธิบาย key choice",
      "ตอบ consistency ได้"
    ],
    "prompt": "ช่วยสัมภาษณ์ผมเรื่อง large-scale catalog sync และถาม partitioning backpressure idempotency"
  },
  {
    "title": "Resume & LinkedIn Freeze",
    "subtitle": "ล็อก package พร้อมส่ง",
    "objective": "ทำทุกช่องทางให้เล่า narrative เดียวกัน",
    "why": "การแก้ไม่จบทำให้ไม่เริ่มตลาด คุณต้องมี version พร้อมใช้แล้วปรับจาก feedback จริง",
    "outcomes": [
      {
        "name": "Resume Final Candidate",
        "detail": "ตรวจ ATS/grammar/truth",
        "steps": [
          "final review",
          "proofread",
          "links",
          "PDF"
        ],
        "example": "File name: Wachirawit_Sihawong_FullStack_Engineer.pdf"
      },
      {
        "name": "LinkedIn Alignment",
        "detail": "headline/about/experience",
        "steps": [
          "headline",
          "about",
          "keywords",
          "experience"
        ],
        "example": "Full-Stack Engineer | TypeScript, Node.js, AWS | End-to-End Ownership"
      },
      {
        "name": "GitHub/Portfolio Cleanup",
        "detail": "ปักหมุดหลักฐาน",
        "steps": [
          "pin repos",
          "README",
          "diagram",
          "remove noise"
        ],
        "example": "Each pinned repo explains problem, architecture, trade-offs."
      }
    ],
    "mistakes": [
      "แก้ design มากเกิน",
      "headline กว้าง",
      "portfolio ไม่มี context",
      "ข้อมูลไม่ตรงกัน"
    ],
    "modes": {
      "min": "แก้ headline",
      "normal": "ตรวจ Resume",
      "deep": "freeze package ทั้งหมด"
    },
    "success": [
      "Resume พร้อมส่ง",
      "LinkedIn สอดคล้อง",
      "Portfolio มีหลักฐาน"
    ],
    "prompt": "ช่วย audit Resume LinkedIn GitHub ให้ narrative สอดคล้องและชี้จุดที่ยังไม่มีหลักฐาน"
  },
  {
    "title": "Full Interview Mock",
    "subtitle": "จำลองลำดับจริง",
    "objective": "รวม intro behavioral technical coding",
    "why": "การแยกฝึกอย่างเดียวไม่พอ คุณต้องสลับ context ภายใต้เวลาจริง",
    "outcomes": [
      {
        "name": "Mock 60 นาที",
        "detail": "record ทั้ง session",
        "steps": [
          "intro",
          "behavioral",
          "technical",
          "coding",
          "questions"
        ],
        "example": "Keep answers structured and concise."
      },
      {
        "name": "Review Recording",
        "detail": "timestamp 5 จุด",
        "steps": [
          "long pauses",
          "unclear answer",
          "filler",
          "missing result",
          "good moments"
        ],
        "example": "12:40 — answer too long; 33:10 — strong trade-off."
      },
      {
        "name": "สร้าง Fix List 3 ข้อ",
        "detail": "ไม่เกิน 3",
        "steps": [
          "เลือก recurring",
          "กำหนด drill",
          "กำหนด measure"
        ],
        "example": "Clarify before coding; answers under 3 minutes; quantify results."
      }
    ],
    "mistakes": [
      "รีวิวทุกคำผิด",
      "แก้ 10 อย่าง",
      "ไม่อัด",
      "ฝึกแต่คำถามที่ถนัด"
    ],
    "modes": {
      "min": "mock 20 นาที",
      "normal": "mock 40 นาที",
      "deep": "full 60 + review"
    },
    "success": [
      "มี recording",
      "มี 5 timestamps",
      "มี fix list 3 ข้อ"
    ],
    "prompt": "ช่วยทำ full mock interview และให้ feedbackตาม clarity structure evidence และ communication"
  },
  {
    "title": "Application Strategy",
    "subtitle": "เลือกตลาดและช่องทาง",
    "objective": "สร้าง target list และ tracking funnel",
    "why": "สมัครแบบสุ่มทำให้เสียพลัง คุณต้องรู้ role fit visa signal และ conversion",
    "outcomes": [
      {
        "name": "สร้าง Company List 40 แห่ง",
        "detail": "แบ่ง tier",
        "steps": [
          "Canada",
          "global sponsor",
          "remote",
          "fit score"
        ],
        "example": "Tier A: high fit + sponsor signal."
      },
      {
        "name": "สร้าง Application Tracker",
        "detail": "วัด funnel",
        "steps": [
          "date",
          "role",
          "source",
          "status",
          "feedback"
        ],
        "example": "Applied → Recruiter → Technical → Final"
      },
      {
        "name": "เขียน Tailoring Checklist",
        "detail": "ปรับเฉพาะจุด",
        "steps": [
          "headline",
          "top bullets",
          "keywords",
          "cover note"
        ],
        "example": "Tailor top third, not rewrite entire resume."
      }
    ],
    "mistakes": [
      "สมัครทุก role",
      "ไม่ track",
      "ปรับ resume ทั้งฉบับทุกครั้ง",
      "สนใจแต่จำนวน"
    ],
    "modes": {
      "min": "เพิ่มบริษัท 5 แห่ง",
      "normal": "ทำ tracker",
      "deep": "ทำ list 40 แห่ง"
    },
    "success": [
      "มี target list",
      "มี tracker",
      "มี tailoring checklist"
    ],
    "prompt": "ช่วยจัดลำดับบริษัทและ role ตาม fit โดยใช้ประสบการณ์จริงของผม"
  },
  {
    "title": "Market Launch",
    "subtitle": "ส่ง Resume ครั้งแรก",
    "objective": "เริ่มด้วย 3 high-fit applications",
    "why": "เดือน 6 คือการทดลองตลาด ไม่ใช่การตัดสินคุณ การส่งน้อยแต่มีคุณภาพช่วยให้เรียนรู้",
    "outcomes": [
      {
        "name": "สมัคร 3 ตำแหน่ง",
        "detail": "high fit",
        "steps": [
          "อ่าน JD",
          "score fit",
          "tailor top third",
          "submit",
          "track"
        ],
        "example": "Apply only when core requirements match around 70%+."
      },
      {
        "name": "ส่ง Networking Message 3 คน",
        "detail": "เฉพาะบุคคล",
        "steps": [
          "ดู profile",
          "อ้าง context",
          "ถามสั้น",
          "ไม่ขอ referral ทันที"
        ],
        "example": "I’m exploring backend/full-stack roles in Canada and found your transition relevant."
      },
      {
        "name": "Mock Recruiter Screen",
        "detail": "20 นาที",
        "steps": [
          "intro",
          "motivation",
          "visa",
          "salary",
          "notice"
        ],
        "example": "I’m targeting roles where I can own backend and cloud decisions."
      }
    ],
    "mistakes": [
      "สมัคร 20 งานทันที",
      "message template เหมือนกัน",
      "หลบ visa question",
      "ตอบ salary ไม่มี research"
    ],
    "modes": {
      "min": "สมัคร 1 งาน",
      "normal": "สมัคร 3 งาน",
      "deep": "สมัคร + networking + mock"
    },
    "success": [
      "มี 3 applications",
      "มี 3 messages",
      "พร้อม recruiter screen"
    ],
    "prompt": "ช่วย mock recruiter screening สำหรับ Canada ถาม motivation visa salary notice period"
  },
  {
    "title": "Month 6 Review",
    "subtitle": "อ่านสัญญาณตลาดรอบแรก",
    "objective": "วิเคราะห์ response โดยไม่รีบสรุป",
    "why": "ข้อมูลน้อยยังไม่พอตัดสิน แต่ช่วยดู positioning และช่องทาง",
    "outcomes": [
      {
        "name": "สรุป Funnel",
        "detail": "applications/responded/screens",
        "steps": [
          "count",
          "rate",
          "source",
          "role"
        ],
        "example": "3 applied, 1 response, 0 screens is too small for conclusion."
      },
      {
        "name": "Review Resume Variant",
        "detail": "ดู feedback",
        "steps": [
          "no response",
          "keyword",
          "seniority",
          "location"
        ],
        "example": "Hypothesis: title positioning may be too broad."
      },
      {
        "name": "เลือก Experiment เดือน 7",
        "detail": "เปลี่ยน 1 ตัวแปร",
        "steps": [
          "role cluster",
          "headline",
          "channel",
          "location"
        ],
        "example": "Test backend-oriented version for 10 applications."
      }
    ],
    "mistakes": [
      "เปลี่ยนทุกอย่างพร้อมกัน",
      "ตีความจาก 3 งาน",
      "โทษภาษาโดยไม่มี evidence",
      "หยุดสมัคร"
    ],
    "modes": {
      "min": "อัปเดต tracker",
      "normal": "สรุป funnel",
      "deep": "ออกแบบ experiment"
    },
    "success": [
      "รู้ conversion",
      "มี hypothesis",
      "มี experiment 1 อย่าง"
    ],
    "prompt": "ช่วยวิเคราะห์ funnel รอบแรกและห้ามผมสรุปเกินข้อมูล"
  },
  {
    "title": "Resume Experiment A/B",
    "subtitle": "ทดสอบ positioning จากข้อมูลจริง",
    "objective": "เปรียบเทียบ response ของสองเวอร์ชัน",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 33: Resume Experiment A/B ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Recruiter Listening Sprint",
    "subtitle": "ฝึกฟัง accent และคำถามเร็ว",
    "objective": "เพิ่มความพร้อม screening",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 34: Recruiter Listening Sprint ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Coding Mixed Patterns",
    "subtitle": "รวม pattern ภายใต้เวลา",
    "objective": "ลดการพึ่งหมวดโจทย์",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Coding Drill",
        "detail": "ทำโจทย์ mixed/timed",
        "steps": [
          "clarify",
          "brute force",
          "optimize",
          "code",
          "test",
          "complexity"
        ],
        "example": "I’ll start with a correct brute-force solution, then optimize."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 35: Coding Mixed Patterns ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "System Design Production Depth",
    "subtitle": "เพิ่ม failure observability cost",
    "objective": "ตอบแบบ production engineer",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "System Design Drill",
        "detail": "เพิ่ม production depth",
        "steps": [
          "requirements",
          "scale",
          "architecture",
          "failure",
          "observability",
          "cost"
        ],
        "example": "The main trade-off is operational complexity versus scalability."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 36: System Design Production Depth ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Behavioral Depth",
    "subtitle": "เพิ่ม failure conflict leadership",
    "objective": "ทำคำตอบให้ลึกแต่กระชับ",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Behavioral Drill",
        "detail": "ตอบ STAR พร้อม follow-up",
        "steps": [
          "answer under 3 minutes",
          "include result",
          "include lesson",
          "handle follow-up"
        ],
        "example": "The outcome was..., and the lesson I applied later was..."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 37: Behavioral Depth ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Networking & Referral",
    "subtitle": "สร้างความสัมพันธ์แบบไม่ spam",
    "objective": "เพิ่มช่องทางที่ conversion สูง",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 38: Networking & Referral ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Month 7 Review",
    "subtitle": "เลือก bottleneck เดียว",
    "objective": "ใช้ funnel ตัดสินใจ",
    "why": "Checkpoint นี้มีไว้หยุดดูข้อมูลจริง ป้องกันการทำงานหนักผิดจุด และเลือก bottleneck เพียงหนึ่งเรื่องสำหรับรอบถัดไป",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 39: Month 7 Review ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Adaptive Sprint 1",
    "subtitle": "แก้ bottleneck จากตลาด",
    "objective": "ฝึกเฉพาะจุดที่มีหลักฐาน",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 40: Adaptive Sprint 1 ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Adaptive Sprint 2",
    "subtitle": "เพิ่มความเข้มเมื่อมี pipeline",
    "objective": "เตรียม stage ที่ใกล้ที่สุด",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 41: Adaptive Sprint 2 ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Adaptive Sprint 3",
    "subtitle": "เปลี่ยน recurring mistake เป็น drill",
    "objective": "หยุดผิดซ้ำ",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 42: Adaptive Sprint 3 ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Adaptive Sprint 4",
    "subtitle": "จำลอง interview sequence",
    "objective": "ฝึกสลับ context",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 43: Adaptive Sprint 4 ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Month 8 Review",
    "subtitle": "ประเมิน energy และ conversion",
    "objective": "เร่งหรือผ่อนอย่างมีเหตุผล",
    "why": "Checkpoint นี้มีไว้หยุดดูข้อมูลจริง ป้องกันการทำงานหนักผิดจุด และเลือก bottleneck เพียงหนึ่งเรื่องสำหรับรอบถัดไป",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 44: Month 8 Review ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Deep Work Sprint",
    "subtitle": "ใช้แรงส่งทำงานยาวหนึ่งครั้ง",
    "objective": "ลงลึกใน bottleneck",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 45: Deep Work Sprint ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Medium Coding Sprint",
    "subtitle": "เพิ่มโจทย์ medium ที่เกี่ยวข้อง",
    "objective": "สร้าง confidence",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Coding Drill",
        "detail": "ทำโจทย์ mixed/timed",
        "steps": [
          "clarify",
          "brute force",
          "optimize",
          "code",
          "test",
          "complexity"
        ],
        "example": "I’ll start with a correct brute-force solution, then optimize."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 46: Medium Coding Sprint ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "System Design Case Portfolio",
    "subtitle": "สร้าง case study ที่ใช้ส่งได้",
    "objective": "เปลี่ยนการฝึกเป็น asset",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "System Design Drill",
        "detail": "เพิ่ม production depth",
        "steps": [
          "requirements",
          "scale",
          "architecture",
          "failure",
          "observability",
          "cost"
        ],
        "example": "The main trade-off is operational complexity versus scalability."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 47: System Design Case Portfolio ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Technical Panel Prep",
    "subtitle": "เตรียม Node/NestJS/AWS/DB",
    "objective": "ตอบ follow-up ลึก",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 48: Technical Panel Prep ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Month 9 Market Choice",
    "subtitle": "เลือก role/market ที่ตอบรับดีที่สุด",
    "objective": "ลดการกระจาย",
    "why": "Checkpoint นี้มีไว้หยุดดูข้อมูลจริง ป้องกันการทำงานหนักผิดจุด และเลือก bottleneck เพียงหนึ่งเรื่องสำหรับรอบถัดไป",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 49: Month 9 Market Choice ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Company-Specific Interview",
    "subtitle": "เตรียมตามบริษัทจริง",
    "objective": "เชื่อมประสบการณ์กับ product",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 50: Company-Specific Interview ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Feedback Repair Sprint",
    "subtitle": "แก้ 3 feedback ล่าสุด",
    "objective": "ทำ before/after",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 51: Feedback Repair Sprint ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  },
  {
    "title": "Unknown Question Practice",
    "subtitle": "ฝึกตอบเมื่อไม่รู้",
    "objective": "แสดง reasoning และ honesty",
    "why": "ช่วงนี้ตลาดจริงเป็นโค้ชหลัก คุณไม่ควรเพิ่มทุกอย่างพร้อมกัน แต่เลือกสิ่งที่ใกล้กับขั้นตอนสัมภาษณ์หรือ feedback ล่าสุดที่สุด",
    "outcomes": [
      {
        "name": "Market Action",
        "detail": "ทำกิจกรรมตลาดที่วัดผลได้",
        "steps": [
          "เลือก high-fit roles",
          "tailor เฉพาะจุด",
          "submit/track",
          "follow up ตามเวลา"
        ],
        "example": "Track source, role fit, response, and next action."
      },
      {
        "name": "Interview Skill Drill",
        "detail": "ฝึกจุดที่ใกล้กับ pipeline",
        "steps": [
          "เลือก feedback ล่าสุด",
          "กำหนด drill 30–60 นาที",
          "record หรือ timed",
          "วัด before/after"
        ],
        "example": "Before: answer 6 minutes. After: structured answer in 2.5 minutes."
      },
      {
        "name": "Weekly Evidence Review",
        "detail": "สรุปข้อมูลและปรับแผน",
        "steps": [
          "อัปเดต funnel",
          "จด win",
          "จด blocker",
          "เลือก next experiment"
        ],
        "example": "Keep one variable per experiment whenever possible."
      }
    ],
    "mistakes": [
      "ทำทุก skill พร้อมกัน",
      "สมัครโดยไม่ track",
      "แก้แผนจากอารมณ์",
      "ไม่พักเมื่อพลังงานต่ำ"
    ],
    "modes": {
      "min": "ทำ action เล็ก 15 นาที",
      "normal": "market action + drill 30 นาที",
      "deep": "full mock หรือ deep session 90 นาที"
    },
    "success": [
      "มี market action",
      "มีหลักฐานการฝึก",
      "มี next experiment ชัด"
    ],
    "prompt": "ช่วยเป็น Career Coach สำหรับ Week 52: Unknown Question Practice ใช้ข้อมูล funnel และ feedback ล่าสุดของผม เลือก bottleneck เดียวและออกแบบ drill ที่วัดผลได้"
  }
];
