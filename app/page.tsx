"use client";
import React, { useState } from 'react';

export default function VisualBasicModule() {
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState<{ [key: number]: string }>({});
  const [score, setScore] = useState(0);

  const handleAnswer = (questionId: number, isCorrect: boolean, selectedOption: string) => {
    if (answered[questionId]) return;
    setAnswered({ ...answered, [questionId]: isCorrect ? 'correct' : 'wrong' + selectedOption });
    if (isCorrect) setScore(prev => prev + 1);
  };

  const slides = [
    // 0) الصفحة الرئيسية
    {
      title: "",
      content: (
        <div className="bg-[#34495e] text-white flex flex-col items-center justify-center min-h-[600px] text-center p-10 rounded-[30px]">
          <h1 className="text-8xl font-black text-[#f1c40f] mb-10 drop-shadow-lg uppercase">Visual Basic</h1>
          <div className="bg-white/10 p-12 rounded-[40px] border-4 border-[#f1c40f] text-3xl leading-[2] shadow-2xl backdrop-blur-sm">
            إعداد الطالبة: <b className="text-[#f1c40f] text-4xl block mt-2 font-bold">شهد فوزي محمود</b>
            <span className="block mt-4 font-medium">شعبة: معلم حاسب آلي - كلية التربية النوعية</span>
          </div>
          <button onClick={() => setCurrent(1)} className="mt-12 bg-[#f1c40f] text-black px-16 py-5 rounded-full text-3xl font-black hover:scale-110 transition-all shadow-xl">ابدأ المديول</button>
        </div>
      )
    },
    // 1) الأهداف
    {
      title: "أهداف الدرس",
      content: (
        <div className="text-[#2c3e50] text-3xl leading-[1.8] space-y-8 p-4 text-right font-bold">
          <p className="border-b-4 border-[#2ecc71] inline-block pb-2">في نهاية هذا المديول ستتمكن من:</p>
          <div className="bg-[#f9f9f9] border-r-[12px] border-[#2ecc71] p-10 rounded-2xl shadow-md space-y-6">
            <p>• التعرف على أنواع البيانات المختلفة واستخداماتها.</p>
            <p>• التمييز بين المتغير (Variable) والثابت (Constant).</p>
            <p>• كتابة جملة الإعلان Dim بشكل صحيح وتحديد أدوات التحكم.</p>
          </div>
        </div>
      )
    },
    // من 2 إلى 7: صفحات المحتوى الستة
    { title: "المحتوى 1: مقدمة البرمجة", content: <div className="text-3xl font-bold text-right leading-loose">البرمجة هي عملية كتابة أوامر وتعليمات يفهمها الحاسوب لتنفيذ مهام معينة، مثل إنشاء التطبيقات، تصميم المواقع، تطوير الألعاب، أو تحليل البيانات. تعتمد البرمجة على استخدام لغات خاصة تُعرف بلغات البرمجة، مثل Python وJava وJavaScript، حيث يمتلك كل منها استخدامات ومميزات مختلفة.

تُعد البرمجة من أهم المهارات في العصر الحديث، لأنها تدخل في معظم مجالات الحياة التقنية، مثل الهواتف الذكية، مواقع الإنترنت، الذكاء الاصطناعي، والأنظمة الإلكترونية. كما تساعد البرمجة على تنمية التفكير المنطقي وحل المشكلات بطريقة منظمة.</div> },
    { title: "المحتوى 2: البيانات الرقمية", content: <div className="text-3xl font-bold text-right leading-loose">نستخدم Integer للأعداد الصحيحة (مثل عدد الطلاب) ونستخدم Double للأرقام العشرية (مثل درجات الطلاب).</div> },
    { title: "المحتوى 3: البيانات النصية", content: <div className="text-3xl font-bold text-right leading-loose">النوع String يستخدم لتخزين الكلمات والجمل، والنوع Char يستخدم لتخزين رمز أو حرف واحد فقط.</div> },
    { title: "المحتوى 4: المتغيرات Dim", content: <div className="text-3xl font-bold text-right leading-loose bg-blue-50 p-8 rounded-2xl" dir="ltr">Dim [VariableName] As [DataType] <br/> Dim StudentName As String :مثال</div> },
    { title: "المحتوى 5: الثوابت Const", content: <div className="text-3xl font-bold text-right leading-loose bg-yellow-50 p-8 rounded-2xl" dir="ltr">Const [Name] As [Type] = Value <br/> Const Pi As Double = 3.14 :مثال</div> },
    { title: "المحتوى 6: أدوات التحكم", content: <div className="text-3xl font-bold text-right leading-loose">الأدوات الأساسية: <br/> - Toolbox (صندوق الأدوات): يحتوي على الأدوات المستخدمة لتصميم الواجهة مثل الأزرار. <br/> - Form (النموذج): نافذة البرنامج التي تظهر للمستخدم. <br/> - Properties (الخصائص): لتغيير خصائص الأدوات مثل اللون والحجم والاسم.
<br/> - Code Window (نافذة الكود): لكتابة أوامر البرمجة.
<br/> - Button (زر الأمر): لتنفيذ أمر عند الضغط عليه. <br/> - Label (أداة العنوان):  لعرض النصوص والتعليمات. <br/> - TextBox (صندوق النص): لإدخال البيانات من المستخدم. </div> },
    // 8) الفيديو التعليمي
    {
      title: "رابعاً: شاهد وتعلم (فيديو)",
      content: (
        <div className="flex flex-col items-center">
          <div className="w-full max-w-3xl aspect-video rounded-3xl overflow-hidden border-8 border-[#34495e] bg-black shadow-2xl">
            <iframe className="w-full h-full" src="https://www.youtube.com/embed/YZsEytVA5gE" title="VB Tutorial" allowFullScreen />
          </div>
          <p className="mt-4 text-2xl font-bold text-gray-600 italic">شرح واجهة بيئة التطوير IDE</p>
        </div>
      )
    },
    // 9) الاختبار الختامي (10 أسئلة كاملة)
    {
      title: "خامساً: الاختبار الختامي",
      content: (
        <div className="space-y-6 max-h-[500px] overflow-y-auto p-4 custom-scrollbar" dir="rtl">
          {[
            { id: 1, q: "ما الكلمة المستخدمة للإعلان عن المتغيرات؟", a: "Dim", o: ["Dim", "Const", "Sub"] },
            { id: 2, q: "أي نوع يستخدم لتخزين الأرقام العشرية؟", a: "Double", o: ["Integer", "Double", "String"] },
            { id: 3, q: "لتخزين تاريخ الميلاد نستخدم النوع:", a: "Date", o: ["String", "Date", "Boolean"] },
            { id: 4, q: "الكلمة المحجوزة للثوابت هي:", a: "Const", o: ["Static", "Dim", "Const"] },
            { id: 5, q: "أي أداة تستخدم لاستقبال مدخلات نصية؟", a: "TextBox", o: ["Label", "TextBox", "Button"] },
            { id: 6, q: "الخاصية التي تغير اسم الأداة في الكود هي:", a: "Name", o: ["Text", "Name", "Color"] },
            { id: 7, q: "Boolean يستخدم لتخزين قيم:", a: "منطقية", o: ["نصية", "رقمية", "منطقية"] },
            { id: 8, q: "ما هي نتيجة (True AND False)؟", a: "False", o: ["True", "False", "Error"] },
            { id: 9, q: "تستخدم أداة Label لـ:", a: "عرض نص", o: ["عرض نص", "إدخال نص", "مسح نص"] },
            { id: 10, q: "بيئة التطوير في Visual Basic تسمى:", a: "IDE", o: ["API", "IDE", "CPU"] },
          ].map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-2xl border-2 border-gray-200 shadow-lg">
              <p className="mb-4 font-bold text-2xl text-[#34495e]">{item.id}- {item.q}</p>
              <div className="flex gap-4">
                {item.o.map(opt => (
                  <button
                    key={opt}
                    disabled={!!answered[item.id]}
                    onClick={() => handleAnswer(item.id, opt === item.a, opt)}
                    className={`flex-1 py-3 border-2 rounded-xl transition-all font-bold text-xl ${
                      answered[item.id]?.includes('correct') && opt === item.a ? 'bg-green-100 border-green-500 text-green-700' :
                      answered[item.id] === 'wrong' + opt ? 'bg-red-100 border-red-500 text-red-700' : 'bg-white border-gray-300 hover:border-blue-500'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {Object.keys(answered).length === 10 && (
            <div className="mt-8 bg-[#34495e] text-white p-10 rounded-[30px] text-center shadow-xl border-4 border-[#f1c40f]">
              <h3 className="text-3xl font-black mb-2">انتهى الاختبار</h3>
              <p className="text-5xl font-black">درجتك النهائية: {score} من 10</p>
              <button onClick={() => {setAnswered({}); setScore(0); setCurrent(0);}} className="mt-6 bg-[#f1c40f] text-black px-10 py-2 rounded-full font-bold text-xl">إعادة المديول</button>
            </div>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="py-10 flex flex-col items-center w-full bg-gray-100 min-h-screen font-sans" dir="rtl">
      <main className="w-[1100px] min-h-[850px] bg-white rounded-[50px] border-[12px] border-[#34495e] shadow-2xl flex flex-col relative overflow-hidden">
        
        {/* شريط التنقل (Navbar) */}
        <div className="flex bg-[#34495e] p-4 justify-around border-b-8 border-[#f1c40f] flex-wrap">
          <button onClick={() => setCurrent(0)} className={`text-xl px-5 py-2 rounded-xl font-bold ${current === 0 ? 'bg-[#f1c40f] text-[#34495e]' : 'text-white'}`}>الرئيسية</button>
          <button onClick={() => setCurrent(1)} className={`text-xl px-5 py-2 rounded-xl font-bold ${current === 1 ? 'bg-[#f1c40f] text-[#34495e]' : 'text-white'}`}>الأهداف</button>
          
          <div className="relative group">
            <button className={`text-xl px-5 py-2 rounded-xl font-bold text-white bg-white/10`}>المحتوى</button>
            <div className="absolute hidden group-hover:flex flex-col bg-white shadow-xl rounded-xl mt-1 w-40 z-50 border-2 border-[#34495e]">
              {[2, 3, 4, 5, 6, 7].map((num, idx) => (
                <button key={num} onClick={() => setCurrent(num)} className="p-2 hover:bg-gray-200 text-right font-bold text-[#34495e] border-b text-sm">صفحة {idx + 1}</button>
              ))}
            </div>
          </div>

          <button onClick={() => setCurrent(8)} className={`text-xl px-5 py-2 rounded-xl font-bold ${current === 8 ? 'bg-[#f1c40f] text-[#34495e]' : 'text-white'}`}>الفيديو</button>
          <button onClick={() => setCurrent(9)} className={`text-xl px-5 py-2 rounded-xl font-bold ${current === 9 ? 'bg-[#f1c40f] text-[#34495e]' : 'text-white'}`}>الاختبار</button>
        </div>

        {/* مساحة المحتوى */}
        <div className={`flex-1 ${current === 0 ? 'p-0' : 'p-12'} overflow-y-auto`}>
          {slides[current].title && (
            <h2 className="text-5xl font-black text-[#34495e] mb-10 border-r-[12px] border-[#f1c40f] pr-6 text-right">{slides[current].title}</h2>
          )}
          {slides[current].content}
        </div>

        {/* أزرار التنقل السفلية */}
        <div className="p-6 bg-gray-50 flex justify-between px-20 border-t-2 border-gray-200 items-center">
          <button onClick={() => setCurrent(current - 1)} disabled={current === 0} className="px-12 py-3 text-2xl font-bold bg-gray-500 text-white rounded-2xl disabled:opacity-0 hover:bg-gray-700 transition-all">السابق</button>
          <div className="text-xl font-bold text-gray-400">صفحة {current + 1} من {slides.length}</div>
          <button onClick={() => setCurrent(current + 1)} disabled={current === slides.length - 1} className="px-12 py-3 text-2xl font-bold bg-[#2ecc71] text-white rounded-2xl disabled:opacity-0 hover:bg-[#27ae60] transition-all">التالي</button>
        </div>
      </main>
    </div>
  );
}