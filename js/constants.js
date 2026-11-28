/* Subject colours and icons, revision schedule, mascot moods and messages. */
const COL=["#22b8cf","#6c7bff","#ff8a3d","#ec5b9a","#2fbf71","#e3b341"],ICN=["chip","nodes","code","sigma","term","heart"],NAMES=["First","Second","Final"],OFF=[1,6,14];
const MN=["sleepy","curious","happy","excited","proud"],mood=p=>p>=100?4:p>=60?3:p>=25?2:p>0?1:0;
const MSG=[["Wake me up with one small topic.","Zzz… one topic and I’m ready."],["Good start. Pick one more topic today.","Small steps count. Let’s keep the streak warm."],["You’re rolling. Revise what you finished.","Nice pace. Keep going."],["Almost there. Strong finish ahead.","Exam-ready energy. Keep going."],["Syllabus complete! Revise and practise PYQs."]];
const gr=()=>{const h=new Date().getHours();return h<12?"Good morning":h<17?"Good afternoon":"Good evening"};

const STUDENT_NAME = "Raushan";