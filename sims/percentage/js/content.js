/*
  THE LESSON'S WORDS. Change the text here; the layout lives in app.js.
  Every piece of text is a list in five languages: [English, Tiếng Việt, Español, ខ្មែរ, Hmoob].
  <b class="pct">…</b> marks a percent (yellow highlighter), <b class="num">…</b> an important number (blue).
  Buttons, hints and other short sentences are in i18n.js.
*/
window.CONTENT = {
  version: "2.0.2",

  praise: [
    ["Excellent work!", "Làm rất tốt!", "¡Excelente trabajo!", "ធ្វើបានល្អណាស់!", "Ua tau zoo heev!"],
    ["Great job!", "Giỏi lắm!", "¡Buen trabajo!", "ល្អណាស់!", "Zoo kawg li!"],
    ["You got it!", "Bạn làm đúng rồi!", "¡Lo lograste!", "អ្នកធ្វើបានហើយ!", "Koj ua tau lawm!"],
    ["Math superstar!", "Ngôi sao toán học!", "¡Estrella de las matemáticas!", "តារាគណិតវិទ្យា!", "Tus hnub qub lej!"],
    ["Nailed it!", "Chính xác!", "¡Perfecto!", "ត្រឹមត្រូវបំផុត!", "Raug nkaus!"],
  ],

  // How the 100 squares of lesson progress are earned. They must add up to 100.
  weights: { lesson: 15, practice: 2, practiceGoal: 5, word: 2 }, // 4×15 + 3 levels×5×2 + 5×2 = 100

  lessons: [
    {
      title: ["What does percent mean?", "Phần trăm nghĩa là gì?", "¿Qué significa por ciento?", "តើភាគរយមានន័យដូចម្តេច?", "Feem pua txhais li cas?"],
      objective: [
        "Explain that a percent is a part of 100, and show any percent on a 100-grid.",
        "Giải thích rằng phần trăm là một phần của 100, và biểu diễn bất kỳ phần trăm nào trên lưới 100 ô.",
        "Explicar que un porcentaje es una parte de 100 y mostrar cualquier porcentaje en una cuadrícula de 100.",
        "ពន្យល់ថាភាគរយគឺជាចំណែកមួយនៃ 100 ហើយបង្ហាញភាគរយណាមួយនៅលើក្រឡា 100។",
        "Piav qhia tias feem pua yog ib feem ntawm 100, thiab qhia ib feem pua twg los tau ntawm daim 100 lub xwmfab.",
      ],
      idea: [
        "Percent means <b>“per hundred”</b>: a part of 100.",
        "Phần trăm nghĩa là <b>“trên một trăm”</b>: một phần của 100.",
        "Por ciento significa <b>“por cada cien”</b>: una parte de 100.",
        "ភាគរយ មានន័យថា <b>“ក្នុងមួយរយ”</b>៖ ចំណែកមួយនៃ 100។",
        "Feem pua txhais tau tias <b>“ntawm ib puas”</b>: ib feem ntawm 100.",
      ],
      explain: [
        [
          "The word comes from the Latin <i>per centum</i>, “for each hundred”. A cent is one hundredth of a dollar for the same reason.",
          "Từ này đến từ tiếng La-tinh <i>per centum</i>, nghĩa là “cho mỗi một trăm”. Một xu (cent) bằng một phần trăm của một đô-la cũng vì lý do đó.",
          "La palabra viene del latín <i>per centum</i>, “por cada cien”. Un centavo es la centésima parte de un dólar por la misma razón.",
          "ពាក្យនេះមកពីភាសាឡាតាំង <i>per centum</i> មានន័យថា “សម្រាប់រាល់មួយរយ”។ មួយសេន (cent) គឺមួយភាគរយនៃមួយដុល្លារ ដោយហេតុផលដូចគ្នា។",
          "Lo lus no los ntawm lus Latin <i>per centum</i>, “rau txhua ib puas”. Ib xees (cent) yog ib feem ntawm ib puas ntawm ib duas los ntawm tib qho laj thawj.",
        ],
        [
          "So a percent is really a fraction whose bottom number is always 100. The % sign is just a short way to write “out of 100”.",
          "Vậy phần trăm thực chất là một phân số có mẫu số luôn là 100. Dấu % chỉ là cách viết ngắn của “trên 100”.",
          "Así que un porcentaje es en realidad una fracción cuyo número de abajo siempre es 100. El signo % es solo una forma corta de escribir “de 100”.",
          "ដូច្នេះភាគរយគឺជាប្រភាគដែលភាគបែងតែងតែជា 100។ សញ្ញា % គ្រាន់តែជាវិធីសរសេរខ្លីៗនៃ “ក្នុងចំណោម 100”។",
          "Yog li feem pua yeej yog ib feem uas tus lej hauv qab yeej ib txwm yog 100. Lub cim % tsuas yog txoj kev sau luv luv ntawm “ntawm 100”.",
        ],
      ],
      examples: [["25"], ["50"], ["75"], ["100"]],
      prompt: [
        "Since you understand the concept of percent, can you give me an example of where you see percentages in real life?",
        "Vì em đã hiểu khái niệm phần trăm, em có thể cho thầy một ví dụ về nơi em thấy phần trăm trong cuộc sống không?",
        "Ya que entiendes el concepto de por ciento, ¿puedes darme un ejemplo de dónde ves porcentajes en la vida real?",
        "ដោយសារអ្នកយល់ពីគំនិតនៃភាគរយហើយ តើអ្នកអាចប្រាប់ឧទាហរណ៍មួយពីកន្លែងដែលអ្នកឃើញភាគរយក្នុងជីវិតពិតបានទេ?",
        "Vim koj to taub lub ntsiab lus ntawm feem pua lawm, koj puas muab tau ib qho piv txwv tias koj pom feem pua nyob qhov twg hauv lub neej tiag?",
      ],
      realLife: [
        ["tag",
          ["Store discounts", "Giảm giá ở cửa hàng", "Descuentos en tiendas", "ការបញ្ចុះតម្លៃនៅហាង", "Txo nqi hauv khw"],
          ["“30% off” means you save $30 for every $100 of the price.", "“Giảm 30%” nghĩa là bạn tiết kiệm $30 cho mỗi $100 của giá tiền.", "“30% de descuento” significa que ahorras $30 por cada $100 del precio.", "“បញ្ចុះ 30%” មានន័យថាអ្នកសន្សំបាន $30 រាល់ $100 នៃតម្លៃ។", "“Txo 30%” txhais tau tias koj txuag $30 rau txhua $100 ntawm tus nqi."]],
        ["test",
          ["Test scores", "Điểm kiểm tra", "Calificaciones", "ពិន្ទុប្រឡង", "Qhab nia xeem"],
          ["92% means 92 points out of every 100 possible points.", "92% nghĩa là 92 điểm trên 100 điểm có thể đạt được.", "92% significa 92 puntos de cada 100 puntos posibles.", "92% មានន័យថា 92 ពិន្ទុក្នុងចំណោម 100 ពិន្ទុដែលអាចទទួលបាន។", "92% txhais tau tias 92 qhab nia ntawm txhua 100 qhab nia."]],
        ["battery",
          ["Battery level", "Mức pin", "Nivel de batería", "កម្រិតថ្ម", "Roj teeb"],
          ["15% left means 15 of the battery’s 100 equal parts are still charged.", "Còn 15% nghĩa là 15 trong 100 phần bằng nhau của pin vẫn còn điện.", "Queda 15% significa que 15 de las 100 partes iguales de la batería siguen cargadas.", "នៅសល់ 15% មានន័យថា 15 ក្នុងចំណោម 100 ចំណែកស្មើគ្នានៃថ្ម នៅមានថាមពល។", "Tshuav 15% txhais tau tias 15 ntawm 100 feem sib npaug ntawm lub roj teeb tseem muaj fai fab."]],
        ["ball",
          ["Sports statistics", "Thống kê thể thao", "Estadísticas deportivas", "ស្ថិតិកីឡា", "Cov lej kis las"],
          ["A player who makes 80% of free throws makes 80 of every 100 shots.", "Một cầu thủ ném phạt trúng 80% nghĩa là trúng 80 trong mỗi 100 cú ném.", "Un jugador que encesta el 80% de los tiros libres encesta 80 de cada 100 tiros.", "កីឡាករដែលបោះចូល 80% នៃការបោះសេរី បោះចូល 80 ដងក្នុងរាល់ 100 ដង។", "Ib tug neeg ua si uas tua tau 80% ntawm cov pob dawb tua tau 80 ntawm txhua 100 zaug."]],
      ],
      checks: [
        {
          q: ["What does <b class='pct'>40%</b> mean?", "<b class='pct'>40%</b> nghĩa là gì?", "¿Qué significa <b class='pct'>40%</b>?", "តើ <b class='pct'>40%</b> មានន័យដូចម្តេច?", "<b class='pct'>40%</b> txhais li cas?"],
          options: [
            ["40 out of 100", "40 trên 100", "40 de 100", "40 ក្នុងចំណោម 100", "40 ntawm 100"],
            ["40 out of 10", "40 trên 10", "40 de 10", "40 ក្នុងចំណោម 10", "40 ntawm 10"],
            ["4 out of 100", "4 trên 100", "4 de 100", "4 ក្នុងចំណោម 100", "4 ntawm 100"],
            ["40 out of 40", "40 trên 40", "40 de 40", "40 ក្នុងចំណោម 40", "40 ntawm 40"],
          ],
          answer: 0,
          why: [
            ["Yes. Percent means per hundred, so 40% is 40 out of 100.", "Đúng. Phần trăm nghĩa là trên một trăm, nên 40% là 40 trên 100.", "Sí. Por ciento significa por cada cien, así que 40% es 40 de 100.", "ត្រូវ។ ភាគរយមានន័យថាក្នុងមួយរយ ដូច្នេះ 40% គឺ 40 ក្នុងចំណោម 100។", "Yog. Feem pua txhais tau tias ntawm ib puas, yog li 40% yog 40 ntawm 100."],
            ["Percent always compares to 100, not 10. 40 out of 10 would be 400%.", "Phần trăm luôn so với 100, không phải 10. 40 trên 10 sẽ là 400%.", "El por ciento siempre compara con 100, no con 10. 40 de 10 sería 400%.", "ភាគរយតែងតែប្រៀបធៀបនឹង 100 មិនមែន 10 ទេ។ 40 ក្នុងចំណោម 10 គឺ 400%។", "Feem pua yeej ib txwm piv rau 100, tsis yog 10. 40 ntawm 10 yuav yog 400%."],
            ["4 out of 100 is 4%. The number in front of % is the part out of 100.", "4 trên 100 là 4%. Số đứng trước dấu % là phần trên 100.", "4 de 100 es 4%. El número delante del % es la parte de 100.", "4 ក្នុងចំណោម 100 គឺ 4%។ លេខនៅខាងមុខ % គឺជាចំណែកក្នុងចំណោម 100។", "4 ntawm 100 yog 4%. Tus lej ua ntej lub cim % yog feem ntawm 100."],
            ["40 out of 40 is the whole amount, which is 100%.", "40 trên 40 là toàn bộ, tức là 100%.", "40 de 40 es la cantidad completa, que es 100%.", "40 ក្នុងចំណោម 40 គឺជាចំនួនទាំងមូល ដែលស្មើនឹង 100%។", "40 ntawm 40 yog tag nrho, uas yog 100%."],
          ],
        },
        {
          q: ["How many squares of a 100-grid do you shade to show <b class='pct'>7%</b>?", "Bạn tô bao nhiêu ô của lưới 100 ô để biểu diễn <b class='pct'>7%</b>?", "¿Cuántos cuadros de una cuadrícula de 100 sombreas para mostrar <b class='pct'>7%</b>?", "តើអ្នកដាក់ពណ៌ប៉ុន្មានការ៉េនៃក្រឡា 100 ដើម្បីបង្ហាញ <b class='pct'>7%</b>?", "Koj pleev xim pes tsawg lub xwmfab ntawm daim 100 lub los qhia <b class='pct'>7%</b>?"],
          options: [["70"], ["7"], ["0.7"], ["93"]],
          answer: 1,
          why: [
            ["70 squares would show 70%.", "70 ô sẽ biểu diễn 70%.", "70 cuadros mostrarían 70%.", "70 ការ៉េនឹងបង្ហាញ 70%។", "70 lub yuav qhia 70%."],
            ["Right. 7% means 7 out of 100, so you shade 7 of the 100 squares.", "Đúng. 7% nghĩa là 7 trên 100, nên bạn tô 7 trong 100 ô.", "Correcto. 7% significa 7 de 100, así que sombreas 7 de los 100 cuadros.", "ត្រូវ។ 7% មានន័យថា 7 ក្នុងចំណោម 100 ដូច្នេះអ្នកដាក់ពណ៌ 7 ក្នុងចំណោម 100 ការ៉េ។", "Raug. 7% txhais tau tias 7 ntawm 100, yog li koj pleev xim 7 ntawm 100 lub."],
            ["You can’t shade part of a square here: 7% is 7 whole squares out of 100.", "Ở đây không tô một phần của ô: 7% là 7 ô nguyên trên 100.", "Aquí no puedes sombrear parte de un cuadro: 7% son 7 cuadros enteros de 100.", "នៅទីនេះអ្នកមិនអាចដាក់ពណ៌ផ្នែកនៃការ៉េបានទេ៖ 7% គឺ 7 ការ៉េពេញក្នុងចំណោម 100។", "Ntawm no koj pleev tsis tau ib feem ntawm ib lub: 7% yog 7 lub puv ntawm 100."],
            ["93 is the number of squares left unshaded.", "93 là số ô không được tô.", "93 es el número de cuadros sin sombrear.", "93 គឺជាចំនួនការ៉េដែលមិនបានដាក់ពណ៌។", "93 yog cov xwmfab uas tsis tau pleev xim."],
          ],
        },
        {
          q: ["What does <b class='pct'>100%</b> mean?", "<b class='pct'>100%</b> nghĩa là gì?", "¿Qué significa <b class='pct'>100%</b>?", "តើ <b class='pct'>100%</b> មានន័យដូចម្តេច?", "<b class='pct'>100%</b> txhais li cas?"],
          options: [
            ["Half of something", "Một nửa của cái gì đó", "La mitad de algo", "ពាក់កណ្តាលនៃអ្វីមួយ", "Ib nrab ntawm ib yam"],
            ["Nothing at all", "Không có gì cả", "Nada", "គ្មានអ្វីសោះ", "Tsis muaj dab tsi li"],
            ["The whole amount", "Toàn bộ", "La cantidad completa", "ចំនួនទាំងមូល", "Tag nrho"],
            ["More than the whole", "Nhiều hơn toàn bộ", "Más que el total", "ច្រើនជាងទាំងមូល", "Ntau dua tag nrho"],
          ],
          answer: 2,
          why: [
            ["Half is 50 out of 100, or 50%.", "Một nửa là 50 trên 100, tức 50%.", "La mitad es 50 de 100, o 50%.", "ពាក់កណ្តាលគឺ 50 ក្នុងចំណោម 100 ឬ 50%។", "Ib nrab yog 50 ntawm 100, lossis 50%."],
            ["Nothing at all is 0%.", "Không có gì là 0%.", "Nada es 0%.", "គ្មានអ្វីសោះគឺ 0%។", "Tsis muaj dab tsi li yog 0%."],
            ["Yes. 100 out of 100 is every part: the whole amount.", "Đúng. 100 trên 100 là tất cả các phần: toàn bộ.", "Sí. 100 de 100 son todas las partes: la cantidad completa.", "ត្រូវ។ 100 ក្នុងចំណោម 100 គឺគ្រប់ចំណែក៖ ចំនួនទាំងមូល។", "Yog. 100 ntawm 100 yog txhua feem: tag nrho."],
            ["More than the whole is more than 100%, like 130%.", "Nhiều hơn toàn bộ là hơn 100%, như 130%.", "Más que el total es más de 100%, como 130%.", "ច្រើនជាងទាំងមូលគឺលើស 100% ដូចជា 130%។", "Ntau dua tag nrho yog ntau dua 100%, xws li 130%."],
          ],
        },
      ],
    },

    {
      title: ["Percents as decimals", "Phần trăm thành số thập phân", "Porcentajes como decimales", "ភាគរយជាទសភាគ", "Feem pua ua lej kaum"],
      objective: [
        "Change any percent, including ones over 100% or with decimals, into a decimal number.",
        "Đổi bất kỳ phần trăm nào, kể cả lớn hơn 100% hoặc có phần thập phân, thành số thập phân.",
        "Cambiar cualquier porcentaje, incluso los mayores de 100% o con decimales, a un número decimal.",
        "បម្លែងភាគរយណាមួយ រួមទាំងភាគរយលើស 100% ឬមានទសភាគ ទៅជាលេខទសភាគ។",
        "Hloov ib feem pua twg los tau, txawm yog ntau dua 100% lossis muaj lej kaum, ua tus lej kaum.",
      ],
      idea: [
        "<span class='nb'><b class='pct'>a%</b> = <span class='frac'><span>a</span><span>100</span></span></span>, and dividing by 100 moves the decimal point <b>2 places left</b>.",
        "<span class='nb'><b class='pct'>a%</b> = <span class='frac'><span>a</span><span>100</span></span></span>, và chia cho 100 là dời dấu thập phân <b>sang trái 2 chữ số</b>.",
        "<span class='nb'><b class='pct'>a%</b> = <span class='frac'><span>a</span><span>100</span></span></span>, y dividir entre 100 mueve el punto decimal <b>2 lugares a la izquierda</b>.",
        "<span class='nb'><b class='pct'>a%</b> = <span class='frac'><span>a</span><span>100</span></span></span> ហើយការចែកនឹង 100 រំកិលចំណុចទសភាគ <b>2 ខ្ទង់ទៅឆ្វេង</b>។",
        "<span class='nb'><b class='pct'>a%</b> = <span class='frac'><span>a</span><span>100</span></span></span>, thiab faib rau 100 txav lub cim kaum <b>2 qhov mus sab laug</b>.",
      ],
      explain: [
        [
          "Every percent is a fraction with 100 on the bottom. Dividing by 100 is the same as finding how many hundredths you have.",
          "Mỗi phần trăm là một phân số có mẫu số 100. Chia cho 100 cũng giống như tìm xem bạn có bao nhiêu phần trăm (phần một trăm).",
          "Cada porcentaje es una fracción con 100 abajo. Dividir entre 100 es lo mismo que encontrar cuántas centésimas tienes.",
          "ភាគរយនីមួយៗគឺជាប្រភាគដែលមាន 100 នៅភាគបែង។ ការចែកនឹង 100 គឺដូចគ្នានឹងការរកថាអ្នកមានប៉ុន្មានចំណែកក្នុងមួយរយ។",
          "Txhua feem pua yog ib feem uas muaj 100 nyob hauv qab. Faib rau 100 zoo ib yam li nrhiav seb koj muaj pes tsawg feem ntawm ib puas.",
        ],
        [
          "Each place you move the decimal point to the left divides by 10. Two places divides by 10 × 10 = 100.",
          "Mỗi lần dời dấu thập phân sang trái một chữ số là chia cho 10. Hai chữ số là chia cho 10 × 10 = 100.",
          "Cada lugar que mueves el punto decimal a la izquierda divide entre 10. Dos lugares divide entre 10 × 10 = 100.",
          "រាល់ខ្ទង់ដែលអ្នករំកិលចំណុចទសភាគទៅឆ្វេង គឺចែកនឹង 10។ ពីរខ្ទង់គឺចែកនឹង 10 × 10 = 100។",
          "Txhua qhov koj txav lub cim kaum mus sab laug yog faib rau 10. Ob qhov yog faib rau 10 × 10 = 100.",
        ],
      ],
      rules: [
        ["Take away the % sign.", "Bỏ dấu %.", "Quita el signo %.", "ដកសញ្ញា % ចេញ។", "Tshem lub cim % tawm."],
        ["Divide the number by 100.", "Chia số đó cho 100.", "Divide el número entre 100.", "ចែកលេខនោះនឹង 100។", "Faib tus lej rau 100."],
        ["Move the decimal point two places to the left.", "Dời dấu thập phân sang trái hai chữ số.", "Mueve el punto decimal dos lugares a la izquierda.", "រំកិលចំណុចទសភាគពីរខ្ទង់ទៅឆ្វេង។", "Txav lub cim kaum ob qhov mus sab laug."],
      ],
      bigNote: [
        "Percents can be more than 100%. <b class='pct'>130%</b> = 1.3, which is one whole and 3 tenths more.",
        "Phần trăm có thể lớn hơn 100%. <b class='pct'>130%</b> = 1.3, tức là một đơn vị và thêm 3 phần mười.",
        "Los porcentajes pueden ser mayores que 100%. <b class='pct'>130%</b> = 1.3, que es un entero y 3 décimas más.",
        "ភាគរយអាចលើសពី 100%។ <b class='pct'>130%</b> = 1.3 ដែលជាមួយទាំងមូល និង 3 ភាគដប់បន្ថែម។",
        "Feem pua ntau tau dua 100%. <b class='pct'>130%</b> = 1.3, uas yog ib qho tag nrho thiab 3 feem kaum ntxiv.",
      ],
      checks: [
        {
          q: ["Write <b class='pct'>8%</b> as a decimal.", "Viết <b class='pct'>8%</b> thành số thập phân.", "Escribe <b class='pct'>8%</b> como decimal.", "សរសេរ <b class='pct'>8%</b> ជាទសភាគ។", "Sau <b class='pct'>8%</b> ua lej kaum."],
          options: [["0.8"], ["0.08"], ["8.0"], ["0.008"]],
          answer: 1,
          why: [
            ["0.8 is 80 hundredths, which is 80%. The point only moved one place.", "0.8 là 80 phần trăm, tức 80%. Dấu chấm chỉ dời một chữ số.", "0.8 son 80 centésimas, que es 80%. El punto solo se movió un lugar.", "0.8 គឺ 80 ចំណែកក្នុងមួយរយ ដែលស្មើ 80%។ ចំណុចរំកិលតែមួយខ្ទង់។", "0.8 yog 80 feem ntawm ib puas, uas yog 80%. Lub cim txav tau ib qhov xwb."],
            ["Yes. 8 ÷ 100 = 0.08: the point moves two places left, and a zero fills the empty place.", "Đúng. 8 ÷ 100 = 0.08: dấu chấm dời sang trái hai chữ số, và số 0 lấp chỗ trống.", "Sí. 8 ÷ 100 = 0.08: el punto se mueve dos lugares a la izquierda y un cero llena el lugar vacío.", "ត្រូវ។ 8 ÷ 100 = 0.08៖ ចំណុចរំកិលពីរខ្ទង់ទៅឆ្វេង ហើយលេខសូន្យបំពេញកន្លែងទទេ។", "Yog. 8 ÷ 100 = 0.08: lub cim txav ob qhov mus sab laug, thiab ib tus xoom sau qhov chaw khoob."],
            ["8.0 is just 8. Dividing by 100 should make the number smaller.", "8.0 chỉ là 8. Chia cho 100 phải làm số nhỏ đi.", "8.0 es solo 8. Dividir entre 100 debe hacer el número más pequeño.", "8.0 គឺគ្រាន់តែ 8។ ការចែកនឹង 100 គួរតែធ្វើឲ្យលេខតូចជាង។", "8.0 tsuas yog 8. Faib rau 100 yuav tsum ua rau tus lej me dua."],
            ["0.008 moved the point three places, which divides by 1000.", "0.008 đã dời dấu chấm ba chữ số, tức là chia cho 1000.", "0.008 movió el punto tres lugares, lo que divide entre 1000.", "0.008 បានរំកិលចំណុចបីខ្ទង់ ដែលជាការចែកនឹង 1000។", "0.008 txav lub cim peb qhov, uas yog faib rau 1000."],
          ],
        },
        {
          q: ["Write <b class='pct'>250%</b> as a decimal.", "Viết <b class='pct'>250%</b> thành số thập phân.", "Escribe <b class='pct'>250%</b> como decimal.", "សរសេរ <b class='pct'>250%</b> ជាទសភាគ។", "Sau <b class='pct'>250%</b> ua lej kaum."],
          options: [["25"], ["0.25"], ["2.5"], ["0.025"]],
          answer: 2,
          why: [
            ["25 is 250 ÷ 10. You need ÷ 100.", "25 là 250 ÷ 10. Bạn cần ÷ 100.", "25 es 250 ÷ 10. Necesitas ÷ 100.", "25 គឺ 250 ÷ 10។ អ្នកត្រូវការ ÷ 100។", "25 yog 250 ÷ 10. Koj xav tau ÷ 100."],
            ["0.25 is 25%. 250% is ten times bigger than that.", "0.25 là 25%. 250% lớn gấp mười lần số đó.", "0.25 es 25%. 250% es diez veces más grande.", "0.25 គឺ 25%។ 250% ធំជាងនោះដប់ដង។", "0.25 yog 25%. 250% loj dua kaum npaug."],
            ["Right. 250 ÷ 100 = 2.5: two wholes and a half.", "Đúng. 250 ÷ 100 = 2.5: hai đơn vị và một nửa.", "Correcto. 250 ÷ 100 = 2.5: dos enteros y medio.", "ត្រូវ។ 250 ÷ 100 = 2.5៖ ពីរទាំងមូល និងពាក់កណ្តាល។", "Raug. 250 ÷ 100 = 2.5: ob qho tag nrho thiab ib nrab."],
            ["0.025 moved the point four places.", "0.025 đã dời dấu chấm bốn chữ số.", "0.025 movió el punto cuatro lugares.", "0.025 បានរំកិលចំណុចបួនខ្ទង់។", "0.025 txav lub cim plaub qhov."],
          ],
        },
        {
          q: ["Which percent is <b>more than one whole</b>?", "Phần trăm nào <b>lớn hơn một đơn vị</b>?", "¿Qué porcentaje es <b>más que un entero</b>?", "តើភាគរយមួយណា <b>ធំជាងមួយទាំងមូល</b>?", "Feem pua twg <b>ntau dua ib qho tag nrho</b>?"],
          options: [["99%"], ["50%"], ["110%"], ["1%"]],
          answer: 2,
          why: [
            ["99% = 0.99, just under one whole.", "99% = 0.99, chỉ dưới một đơn vị một chút.", "99% = 0.99, justo debajo de un entero.", "99% = 0.99 តិចជាងមួយទាំងមូលបន្តិច។", "99% = 0.99, tsuas qis dua ib qho tag nrho me ntsis."],
            ["50% = 0.5, half of one whole.", "50% = 0.5, một nửa đơn vị.", "50% = 0.5, la mitad de un entero.", "50% = 0.5 ពាក់កណ្តាលនៃមួយទាំងមូល។", "50% = 0.5, ib nrab ntawm ib qho tag nrho."],
            ["Yes. 110% = 1.1, which is more than 1.", "Đúng. 110% = 1.1, lớn hơn 1.", "Sí. 110% = 1.1, que es más que 1.", "ត្រូវ។ 110% = 1.1 ដែលធំជាង 1។", "Yog. 110% = 1.1, uas ntau dua 1."],
            ["1% = 0.01, a tiny part of one whole.", "1% = 0.01, một phần rất nhỏ của một đơn vị.", "1% = 0.01, una parte muy pequeña de un entero.", "1% = 0.01 ចំណែកតូចបំផុតនៃមួយទាំងមូល។", "1% = 0.01, ib feem me me ntawm ib qho tag nrho."],
          ],
        },
      ],
    },

    {
      title: ["Finding a percent of a number", "Tìm phần trăm của một số", "Encontrar el porcentaje de un número", "ការរកភាគរយនៃចំនួនមួយ", "Nrhiav feem pua ntawm ib tus lej"],
      objective: [
        "Find a percent of any number by changing the percent into a fraction or a decimal, then multiplying.",
        "Tìm phần trăm của bất kỳ số nào bằng cách đổi phần trăm thành phân số hoặc số thập phân, rồi nhân.",
        "Encontrar el porcentaje de cualquier número cambiando el porcentaje a fracción o decimal y luego multiplicando.",
        "រកភាគរយនៃចំនួនណាមួយ ដោយបម្លែងភាគរយទៅជាប្រភាគ ឬទសភាគ រួចគុណ។",
        "Nrhiav feem pua ntawm ib tus lej twg los tau los ntawm kev hloov feem pua ua feem lossis lej kaum, ces muab sib npaug.",
      ],
      idea: [
        "In math, the word <b>“of” means multiply</b>.",
        "Trong toán học, chữ <b>“của” nghĩa là nhân</b>.",
        "En matemáticas, la palabra <b>“de” significa multiplicar</b>.",
        "ក្នុងគណិតវិទ្យា ពាក្យ <b>“នៃ” មានន័យថាគុណ</b>។",
        "Hauv lej, lo lus <b>“ntawm” txhais tau tias sib npaug (×)</b>.",
      ],
      explain: [
        [
          "“Half of 40” means ½ × 40 = 20. In the same way, “6% of 40” means 6% × 40.",
          "“Một nửa của 40” nghĩa là ½ × 40 = 20. Tương tự, “6% của 40” nghĩa là 6% × 40.",
          "“La mitad de 40” significa ½ × 40 = 20. De la misma forma, “6% de 40” significa 6% × 40.",
          "“ពាក់កណ្តាលនៃ 40” មានន័យថា ½ × 40 = 20។ ដូចគ្នាដែរ “6% នៃ 40” មានន័យថា 6% × 40។",
          "“Ib nrab ntawm 40” txhais tau tias ½ × 40 = 20. Zoo ib yam li ntawd, “6% ntawm 40” txhais tau tias 6% × 40.",
        ],
        [
          "First write the percent as a fraction or a decimal. Then multiply.",
          "Trước tiên viết phần trăm thành phân số hoặc số thập phân. Sau đó nhân.",
          "Primero escribe el porcentaje como fracción o decimal. Luego multiplica.",
          "ដំបូង សរសេរភាគរយជាប្រភាគ ឬទសភាគ។ បន្ទាប់មកគុណ។",
          "Ua ntej, sau feem pua ua feem lossis lej kaum. Ces muab sib npaug.",
        ],
      ],
      formula: true,
      checks: [
        {
          q: ["In “<b class='pct'>20%</b> of 50”, what does the word <b>of</b> tell you to do?", "Trong “<b class='pct'>20%</b> của 50”, chữ <b>của</b> bảo bạn làm gì?", "En “<b class='pct'>20%</b> de 50”, ¿qué te dice que hagas la palabra <b>de</b>?", "ក្នុង “<b class='pct'>20%</b> នៃ 50” តើពាក្យ <b>នៃ</b> ប្រាប់អ្នកឲ្យធ្វើអ្វី?", "Hauv “<b class='pct'>20%</b> ntawm 50”, lo lus <b>ntawm</b> hais kom koj ua dab tsi?"],
          options: [
            ["Add", "Cộng", "Sumar", "បូក", "Ntxiv"],
            ["Subtract", "Trừ", "Restar", "ដក", "Rho"],
            ["Multiply", "Nhân", "Multiplicar", "គុណ", "Sib npaug"],
            ["Divide", "Chia", "Dividir", "ចែក", "Faib"],
          ],
          answer: 2,
          why: [
            ["20% of 50 is a part of 50, not 50 plus more.", "20% của 50 là một phần của 50, không phải 50 cộng thêm.", "20% de 50 es una parte de 50, no 50 más algo.", "20% នៃ 50 គឺជាចំណែកមួយនៃ 50 មិនមែន 50 បូកបន្ថែមទេ។", "20% ntawm 50 yog ib feem ntawm 50, tsis yog 50 ntxiv."],
            ["Subtracting would take 20 away from 50. We want 20 hundredths of 50.", "Trừ sẽ lấy 50 bớt đi 20. Ta cần 20 phần trăm của 50.", "Restar quitaría 20 de 50. Queremos 20 centésimas de 50.", "ការដកនឹងយក 20 ចេញពី 50។ យើងចង់បាន 20 ចំណែកក្នុងមួយរយនៃ 50។", "Kev rho yuav muab 20 tshem ntawm 50. Peb xav tau 20 feem ntawm ib puas ntawm 50."],
            ["Yes. “Of” means multiply: (20/100) × 50 = 10.", "Đúng. “Của” nghĩa là nhân: (20/100) × 50 = 10.", "Sí. “De” significa multiplicar: (20/100) × 50 = 10.", "ត្រូវ។ “នៃ” មានន័យថាគុណ៖ (20/100) × 50 = 10។", "Yog. “Ntawm” txhais tau tias sib npaug: (20/100) × 50 = 10."],
            ["50 ÷ 20 asks how many 20s fit in 50. That’s a different question.", "50 ÷ 20 hỏi có bao nhiêu số 20 trong 50. Đó là câu hỏi khác.", "50 ÷ 20 pregunta cuántos 20 caben en 50. Esa es otra pregunta.", "50 ÷ 20 សួរថាមាន 20 ប៉ុន្មានក្នុង 50។ នោះជាសំណួរផ្សេង។", "50 ÷ 20 nug tias muaj pes tsawg 20 nyob hauv 50. Ntawd yog lwm lo lus nug."],
          ],
        },
        {
          q: ["What is <b class='pct'>10%</b> of <b class='num'>70</b>?", "<b class='pct'>10%</b> của <b class='num'>70</b> là bao nhiêu?", "¿Cuánto es <b class='pct'>10%</b> de <b class='num'>70</b>?", "តើ <b class='pct'>10%</b> នៃ <b class='num'>70</b> ស្មើនឹងប៉ុន្មាន?", "<b class='pct'>10%</b> ntawm <b class='num'>70</b> yog pes tsawg?"],
          options: [["7"], ["70"], ["0.7"], ["700"]],
          answer: 0,
          why: [
            ["Right. 0.10 × 70 = 7. Finding 10% is the same as dividing by 10.", "Đúng. 0.10 × 70 = 7. Tìm 10% cũng giống như chia cho 10.", "Correcto. 0.10 × 70 = 7. Encontrar el 10% es lo mismo que dividir entre 10.", "ត្រូវ។ 0.10 × 70 = 7។ ការរក 10% គឺដូចគ្នានឹងការចែកនឹង 10។", "Raug. 0.10 × 70 = 7. Nrhiav 10% zoo ib yam li faib rau 10."],
            ["70 is all of it, which is 100%.", "70 là toàn bộ, tức là 100%.", "70 es todo, que es 100%.", "70 គឺទាំងអស់ ដែលស្មើនឹង 100%។", "70 yog tag nrho, uas yog 100%."],
            ["0.7 is 1% of 70.", "0.7 là 1% của 70.", "0.7 es el 1% de 70.", "0.7 គឺ 1% នៃ 70។", "0.7 yog 1% ntawm 70."],
            ["700 is 10 × 70. You forgot to divide by 100.", "700 là 10 × 70. Bạn quên chia cho 100.", "700 es 10 × 70. Olvidaste dividir entre 100.", "700 គឺ 10 × 70។ អ្នកភ្លេចចែកនឹង 100។", "700 yog 10 × 70. Koj tsis nco faib rau 100."],
          ],
        },
        {
          q: ["Which of these is the same as <b class='pct'>6%</b> of <b class='num'>40</b>?", "Cái nào sau đây giống với <b class='pct'>6%</b> của <b class='num'>40</b>?", "¿Cuál de estos es lo mismo que <b class='pct'>6%</b> de <b class='num'>40</b>?", "តើមួយណាដូចគ្នានឹង <b class='pct'>6%</b> នៃ <b class='num'>40</b>?", "Qhov twg zoo ib yam li <b class='pct'>6%</b> ntawm <b class='num'>40</b>?"],
          options: [["6 × 40"], ["0.6 × 40"], ["40 ÷ 6"], ["0.06 × 40"]],
          answer: 3,
          why: [
            ["6 × 40 forgets that 6% means 6 out of 100.", "6 × 40 quên rằng 6% nghĩa là 6 trên 100.", "6 × 40 olvida que 6% significa 6 de 100.", "6 × 40 ភ្លេចថា 6% មានន័យថា 6 ក្នុងចំណោម 100។", "6 × 40 tsis nco tias 6% txhais tau tias 6 ntawm 100."],
            ["0.6 is 60%, not 6%.", "0.6 là 60%, không phải 6%.", "0.6 es 60%, no 6%.", "0.6 គឺ 60% មិនមែន 6% ទេ។", "0.6 yog 60%, tsis yog 6%."],
            ["40 ÷ 6 asks how many groups of 6 fit in 40.", "40 ÷ 6 hỏi có bao nhiêu nhóm 6 trong 40.", "40 ÷ 6 pregunta cuántos grupos de 6 caben en 40.", "40 ÷ 6 សួរថាមានក្រុម 6 ប៉ុន្មានក្នុង 40។", "40 ÷ 6 nug tias muaj pes tsawg pab 6 nyob hauv 40."],
            ["Yes. 6% = 0.06, and “of” means multiply.", "Đúng. 6% = 0.06, và “của” nghĩa là nhân.", "Sí. 6% = 0.06, y “de” significa multiplicar.", "ត្រូវ។ 6% = 0.06 ហើយ “នៃ” មានន័យថាគុណ។", "Yog. 6% = 0.06, thiab “ntawm” txhais tau tias sib npaug."],
          ],
        },
      ],
    },

    {
      title: ["Percent word problems", "Bài toán đố về phần trăm", "Problemas verbales de porcentaje", "ចំណោទពាក្យអំពីភាគរយ", "Teeb meem lus txog feem pua"],
      objective: [
        "Find the whole (100%), the percent and the unknown in a story, then solve it.",
        "Tìm tổng (100%), phần trăm và ẩn số trong đề bài, rồi giải.",
        "Encontrar el total (100%), el porcentaje y lo desconocido en una historia, y luego resolverlo.",
        "រកចំនួនទាំងមូល (100%) ភាគរយ និងចំនួនមិនស្គាល់ក្នុងរឿង រួចដោះស្រាយ។",
        "Nrhiav tag nrho (100%), feem pua thiab qhov tsis paub hauv zaj dab neeg, ces daws nws.",
      ],
      idea: [
        "Always find the <b>whole</b> first: it is the <b class='pct'>100%</b>.",
        "Luôn tìm <b>tổng</b> trước tiên: đó là <b class='pct'>100%</b>.",
        "Siempre encuentra primero el <b>total</b>: es el <b class='pct'>100%</b>.",
        "តែងតែរក<b>ចំនួនទាំងមូល</b>ជាមុន៖ វាគឺ <b class='pct'>100%</b>។",
        "Yeej ib txwm nrhiav <b>tag nrho</b> ua ntej: nws yog <b class='pct'>100%</b>.",
      ],
      explain: [
        [
          "Careful: the percent in the story is not always about the thing the question asks for.",
          "Cẩn thận: phần trăm trong đề bài không phải lúc nào cũng nói về điều câu hỏi cần tìm.",
          "Cuidado: el porcentaje de la historia no siempre habla de lo que pide la pregunta.",
          "ប្រយ័ត្ន៖ ភាគរយក្នុងរឿងមិនតែងតែនិយាយអំពីអ្វីដែលសំណួរសួររកនោះទេ។",
          "Ceev faj: feem pua hauv zaj dab neeg tsis yog ib txwm hais txog yam uas lo lus nug xav tau.",
        ],
      ],
      questions: [
        ["What is the <b>total</b>? That amount is 100%.", "<b>Tổng</b> là bao nhiêu? Số đó là 100%.", "¿Cuál es el <b>total</b>? Esa cantidad es el 100%.", "តើ<b>ចំនួនសរុប</b>ជាអ្វី? ចំនួននោះគឺ 100%។", "<b>Tag nrho</b> yog pes tsawg? Tus nqi ntawd yog 100%."],
        ["What <b class='pct'>percent</b> is given, and what is it about?", "<b class='pct'>Phần trăm</b> nào được cho, và nó nói về điều gì?", "¿Qué <b class='pct'>porcentaje</b> se da y de qué habla?", "តើ<b class='pct'>ភាគរយ</b>ណាត្រូវបានផ្តល់ ហើយវានិយាយអំពីអ្វី?", "Muab <b class='pct'>feem pua</b> twg, thiab nws hais txog dab tsi?"],
        ["What is <b>unknown</b>?", "Điều gì <b>chưa biết</b>?", "¿Qué es <b>desconocido</b>?", "តើអ្វីដែល<b>មិនស្គាល់</b>?", "Yam twg <b>tsis paub</b>?"],
        ["What does the question <b>really ask</b> for?", "Câu hỏi <b>thực sự</b> cần tìm gì?", "¿Qué pide <b>realmente</b> la pregunta?", "តើសំណួរ<b>ពិតជាសួររក</b>អ្វី?", "Lo lus nug <b>xav tau tiag tiag</b> yog dab tsi?"],
      ],
      checks: [
        {
          q: ["A team has <b class='num'>25</b> players, and <b class='pct'>40%</b> are boys. Which number is the whole (100%)?", "Một đội có <b class='num'>25</b> cầu thủ, và <b class='pct'>40%</b> là nam. Số nào là tổng (100%)?", "Un equipo tiene <b class='num'>25</b> jugadores y el <b class='pct'>40%</b> son niños. ¿Qué número es el total (100%)?", "ក្រុមមួយមានកីឡាករ <b class='num'>25</b> នាក់ ហើយ <b class='pct'>40%</b> ជាប្រុស។ តើលេខមួយណាជាចំនួនទាំងមូល (100%)?", "Ib pab muaj <b class='num'>25</b> tus neeg ua si, thiab <b class='pct'>40%</b> yog tub. Tus lej twg yog tag nrho (100%)?"],
          options: [["40"], ["25"], ["10"], ["15"]],
          answer: 1,
          why: [
            ["40 is the percent, not the number of players.", "40 là phần trăm, không phải số cầu thủ.", "40 es el porcentaje, no el número de jugadores.", "40 គឺជាភាគរយ មិនមែនចំនួនកីឡាករទេ។", "40 yog feem pua, tsis yog tus naj npawb neeg ua si."],
            ["Yes. All 25 players make up the whole team: 100%.", "Đúng. Cả 25 cầu thủ tạo thành cả đội: 100%.", "Sí. Los 25 jugadores forman todo el equipo: 100%.", "ត្រូវ។ កីឡាករទាំង 25 នាក់បង្កើតជាក្រុមទាំងមូល៖ 100%។", "Yog. Tag nrho 25 tus ua tau tag nrho pab: 100%."],
            ["10 is 40% of 25, the number of boys. It’s a part, not the whole.", "10 là 40% của 25, số cầu thủ nam. Đó là một phần, không phải tổng.", "10 es el 40% de 25, el número de niños. Es una parte, no el total.", "10 គឺ 40% នៃ 25 ជាចំនួនកីឡាករប្រុស។ វាជាចំណែកមួយ មិនមែនទាំងមូលទេ។", "10 yog 40% ntawm 25, tus naj npawb tub. Nws yog ib feem, tsis yog tag nrho."],
            ["15 is the number of girls. It’s a part, not the whole.", "15 là số cầu thủ nữ. Đó là một phần, không phải tổng.", "15 es el número de niñas. Es una parte, no el total.", "15 គឺជាចំនួនកីឡាការិនីស្រី។ វាជាចំណែកមួយ មិនមែនទាំងមូលទេ។", "15 yog tus naj npawb ntxhais. Nws yog ib feem, tsis yog tag nrho."],
          ],
        },
        {
          q: ["A class has <b class='num'>20</b> students, and <b class='pct'>30%</b> wear glasses. How many students <b>don’t</b> wear glasses?", "Một lớp có <b class='num'>20</b> học sinh, và <b class='pct'>30%</b> đeo kính. Có bao nhiêu học sinh <b>không</b> đeo kính?", "Una clase tiene <b class='num'>20</b> estudiantes y el <b class='pct'>30%</b> usa lentes. ¿Cuántos estudiantes <b>no</b> usan lentes?", "ថ្នាក់មួយមានសិស្ស <b class='num'>20</b> នាក់ ហើយ <b class='pct'>30%</b> ពាក់វ៉ែនតា។ តើមានសិស្សប៉ុន្មាននាក់ដែល<b>មិន</b>ពាក់វ៉ែនតា?", "Ib chav kawm muaj <b class='num'>20</b> tus tub ntxhais kawm, thiab <b class='pct'>30%</b> hnav tsom iav. Muaj pes tsawg tus <b>tsis</b> hnav tsom iav?"],
          options: [["6"], ["14"], ["30"], ["70"]],
          answer: 1,
          why: [
            ["6 students do wear glasses (30% of 20 = 6). The question asks who doesn’t.", "6 học sinh có đeo kính (30% của 20 = 6). Câu hỏi hỏi những bạn không đeo.", "6 estudiantes sí usan lentes (30% de 20 = 6). La pregunta pide los que no.", "សិស្ស 6 នាក់ពាក់វ៉ែនតា (30% នៃ 20 = 6)។ សំណួរសួររកអ្នកដែលមិនពាក់។", "6 tus hnav tsom iav (30% ntawm 20 = 6). Lo lus nug xav paub cov tsis hnav."],
            ["Yes. 30% of 20 = 6 wear glasses, so 20 − 6 = 14 don’t.", "Đúng. 30% của 20 = 6 bạn đeo kính, nên 20 − 6 = 14 bạn không đeo.", "Sí. 30% de 20 = 6 usan lentes, así que 20 − 6 = 14 no.", "ត្រូវ។ 30% នៃ 20 = 6 នាក់ពាក់វ៉ែនតា ដូច្នេះ 20 − 6 = 14 នាក់មិនពាក់។", "Yog. 30% ntawm 20 = 6 tus hnav, yog li 20 − 6 = 14 tus tsis hnav."],
            ["30 is the percent, and there are only 20 students.", "30 là phần trăm, và chỉ có 20 học sinh.", "30 es el porcentaje, y solo hay 20 estudiantes.", "30 គឺជាភាគរយ ហើយមានសិស្សតែ 20 នាក់ប៉ុណ្ណោះ។", "30 yog feem pua, thiab tsuas muaj 20 tus xwb."],
            ["70 is the percent who don’t wear glasses (100% − 30%), not the number of students.", "70 là phần trăm học sinh không đeo kính (100% − 30%), không phải số học sinh.", "70 es el porcentaje que no usa lentes (100% − 30%), no el número de estudiantes.", "70 គឺជាភាគរយនៃអ្នកមិនពាក់វ៉ែនតា (100% − 30%) មិនមែនចំនួនសិស្សទេ។", "70 yog feem pua cov tsis hnav tsom iav (100% − 30%), tsis yog tus naj npawb tub ntxhais kawm."],
          ],
        },
      ],
    },
  ],

  // The four worked conversions in Lesson 2 and on the Examples tab.
  conversions: [
    { label: "A", pct: "4" },
    { label: "B", pct: "12" },
    { label: "C", pct: "130", note: ["130% is more than one whole, so the decimal is more than 1.", "130% lớn hơn một đơn vị, nên số thập phân lớn hơn 1.", "130% es más que un entero, así que el decimal es mayor que 1.", "130% ធំជាងមួយទាំងមូល ដូច្នេះទសភាគធំជាង 1។", "130% ntau dua ib qho tag nrho, yog li tus lej kaum loj dua 1."] },
    { label: "D", pct: "49.07", note: ["A percent can have a decimal too. The point still moves two places.", "Phần trăm cũng có thể có phần thập phân. Dấu chấm vẫn dời hai chữ số.", "Un porcentaje también puede tener decimales. El punto se sigue moviendo dos lugares.", "ភាគរយក៏អាចមានទសភាគដែរ។ ចំណុចនៅតែរំកិលពីរខ្ទង់។", "Feem pua kuj muaj tau lej kaum thiab. Lub cim tseem txav ob qhov."] },
  ],

  percentOfExamples: [["6", "40"], ["25", "80"], ["15", "200"], ["120", "60"]],

  // Guided word problems. [60%] marks the percent and [30] the total in the story.
  // part / rest: what the percent is about, and what is left (used in "That's the …").
  wordProblems: [
    {
      title: ["Girls and boys", "Nữ và nam", "Niñas y niños", "សិស្សស្រី និងប្រុស", "Ntxhais thiab tub"],
      story: [
        "In a class, [60%] of the students are girls. The total number of students is [30]. What is the number of boys?",
        "Trong một lớp, [60%] học sinh là nữ. Tổng số học sinh là [30]. Có bao nhiêu học sinh nam?",
        "En una clase, el [60%] de los estudiantes son niñas. El número total de estudiantes es [30]. ¿Cuántos niños hay?",
        "ក្នុងថ្នាក់មួយ [60%] នៃសិស្សជាស្រី។ ចំនួនសិស្សសរុបគឺ [30] នាក់។ តើមានសិស្សប្រុសប៉ុន្មាននាក់?",
        "Hauv ib chav kawm, [60%] ntawm cov tub ntxhais kawm yog ntxhais. Tag nrho muaj [30] tus. Muaj pes tsawg tus tub?",
      ],
      total: "30", pct: "60", money: false, wantsRest: true,
      part: ["number of girls", "số học sinh nữ", "el número de niñas", "ចំនួនសិស្សស្រី", "tus naj npawb ntxhais"],
      rest: ["number of boys", "số học sinh nam", "el número de niños", "ចំនួនសិស្សប្រុស", "tus naj npawb tub"],
      unit: ["boys", "nam", "niños", "ប្រុស", "tus tub"],
      asks: [
        ["The number of girls", "Số học sinh nữ", "El número de niñas", "ចំនួនសិស្សស្រី", "Tus naj npawb ntxhais"],
        ["The number of boys", "Số học sinh nam", "El número de niños", "ចំនួនសិស្សប្រុស", "Tus naj npawb tub"],
        ["The total number of students", "Tổng số học sinh", "El número total de estudiantes", "ចំនួនសិស្សសរុប", "Tag nrho cov tub ntxhais kawm"],
      ],
      askAnswer: 1,
      askWhy: ["The 60% is about the girls, but the question asks about the boys. That means one extra step at the end.", "60% nói về học sinh nữ, nhưng câu hỏi hỏi về học sinh nam. Nghĩa là cần thêm một bước ở cuối.", "El 60% habla de las niñas, pero la pregunta pide los niños. Eso significa un paso más al final.", "60% និយាយអំពីសិស្សស្រី ប៉ុន្តែសំណួរសួរអំពីសិស្សប្រុស។ នោះមានន័យថាត្រូវមានជំហានមួយទៀតនៅចុងក្រោយ។", "60% hais txog cov ntxhais, tab sis lo lus nug xav paub txog cov tub. Ntawd txhais tau tias muaj ib kauj ruam ntxiv thaum kawg."],
    },
    {
      title: ["Test score", "Điểm kiểm tra", "Calificación del examen", "ពិន្ទុប្រឡង", "Qhab nia xeem"],
      story: [
        "A student scored [80%] on a test with [50] questions. How many questions did the student answer correctly?",
        "Một học sinh đạt [80%] trong bài kiểm tra có [50] câu hỏi. Học sinh đó trả lời đúng bao nhiêu câu?",
        "Un estudiante sacó [80%] en un examen de [50] preguntas. ¿Cuántas preguntas contestó correctamente?",
        "សិស្សម្នាក់ទទួលបាន [80%] លើការប្រឡងដែលមាន [50] សំណួរ។ តើសិស្សនោះឆ្លើយត្រូវប៉ុន្មានសំណួរ?",
        "Ib tug tub ntxhais kawm tau [80%] ntawm ib qho kev xeem muaj [50] lo lus nug. Nws teb raug pes tsawg lo lus nug?",
      ],
      total: "50", pct: "80", money: false, wantsRest: false,
      part: ["number of correct answers", "số câu đúng", "el número de respuestas correctas", "ចំនួនចម្លើយត្រូវ", "cov lus teb raug"],
      rest: ["number of wrong answers", "số câu sai", "el número de respuestas incorrectas", "ចំនួនចម្លើយខុស", "cov lus teb tsis raug"],
      unit: ["questions", "câu", "preguntas", "សំណួរ", "lo lus nug"],
      asks: [
        ["How many questions were wrong", "Có bao nhiêu câu sai", "Cuántas preguntas estuvieron mal", "សំណួរប៉ុន្មានដែលខុស", "Pes tsawg lo lus nug tsis raug"],
        ["How many questions there are", "Có tất cả bao nhiêu câu hỏi", "Cuántas preguntas hay", "មានសំណួរប៉ុន្មាន", "Muaj pes tsawg lo lus nug"],
        ["How many questions were correct", "Có bao nhiêu câu đúng", "Cuántas preguntas estuvieron bien", "សំណួរប៉ុន្មានដែលត្រូវ", "Pes tsawg lo lus nug raug"],
      ],
      askAnswer: 2,
      askWhy: ["The 80% is about the correct answers, and the question asks for the correct answers. So 80% of 50 is the answer.", "80% nói về số câu đúng, và câu hỏi cũng hỏi số câu đúng. Vậy 80% của 50 chính là đáp án.", "El 80% habla de las respuestas correctas, y la pregunta pide las respuestas correctas. Así que el 80% de 50 es la respuesta.", "80% និយាយអំពីចម្លើយត្រូវ ហើយសំណួរក៏សួររកចម្លើយត្រូវដែរ។ ដូច្នេះ 80% នៃ 50 គឺជាចម្លើយ។", "80% hais txog cov lus teb raug, thiab lo lus nug xav tau cov lus teb raug. Yog li 80% ntawm 50 yog lo lus teb."],
    },
    {
      title: ["Store discount", "Giảm giá ở cửa hàng", "Descuento en la tienda", "ការបញ្ចុះតម្លៃនៅហាង", "Txo nqi hauv khw"],
      story: [
        "A store offers a [25%] discount on an item that costs [$80]. How much money is the discount?",
        "Một cửa hàng giảm giá [25%] cho món hàng giá [$80]. Số tiền được giảm là bao nhiêu?",
        "Una tienda ofrece un descuento del [25%] en un artículo que cuesta [$80]. ¿Cuánto dinero es el descuento?",
        "ហាងមួយបញ្ចុះតម្លៃ [25%] លើទំនិញដែលមានតម្លៃ [$80]។ តើការបញ្ចុះតម្លៃស្មើនឹងប៉ុន្មានលុយ?",
        "Ib lub khw txo nqi [25%] rau ib yam khoom uas raug nqi [$80]. Txo nqi pes tsawg nyiaj?",
      ],
      total: "80", pct: "25", money: true, wantsRest: false,
      part: ["discount", "số tiền giảm", "el descuento", "ការបញ្ចុះតម្លៃ", "nyiaj txo"],
      rest: ["price you pay", "giá bạn phải trả", "el precio que pagas", "តម្លៃដែលអ្នកបង់", "tus nqi koj them"],
      unit: ["", "", "", "", ""],
      asks: [
        ["How much money you save", "Bạn tiết kiệm được bao nhiêu tiền", "Cuánto dinero ahorras", "អ្នកសន្សំបានលុយប៉ុន្មាន", "Koj txuag tau pes tsawg nyiaj"],
        ["The price after the discount", "Giá sau khi giảm", "El precio después del descuento", "តម្លៃក្រោយបញ្ចុះ", "Tus nqi tom qab txo"],
        ["The percent of the discount", "Phần trăm giảm giá", "El porcentaje del descuento", "ភាគរយនៃការបញ្ចុះតម្លៃ", "Feem pua ntawm kev txo nqi"],
      ],
      askAnswer: 0,
      askWhy: ["The discount is the money you save: 25% of the price. The question doesn’t ask what you pay.", "Số tiền giảm là tiền bạn tiết kiệm được: 25% của giá. Câu hỏi không hỏi bạn phải trả bao nhiêu.", "El descuento es el dinero que ahorras: el 25% del precio. La pregunta no pide lo que pagas.", "ការបញ្ចុះតម្លៃគឺជាលុយដែលអ្នកសន្សំបាន៖ 25% នៃតម្លៃ។ សំណួរមិនសួរពីអ្វីដែលអ្នកបង់ទេ។", "Nyiaj txo yog cov nyiaj koj txuag tau: 25% ntawm tus nqi. Lo lus nug tsis nug tias koj them pes tsawg."],
    },
    {
      title: ["A bigger class", "Một lớp đông hơn", "Una clase más grande", "ថ្នាក់ធំជាង", "Ib chav kawm loj dua"],
      story: [
        "There are [40] students in a classroom. If [65%] are girls, how many boys are there?",
        "Có [40] học sinh trong một lớp học. Nếu [65%] là nữ, thì có bao nhiêu học sinh nam?",
        "Hay [40] estudiantes en un salón. Si el [65%] son niñas, ¿cuántos niños hay?",
        "មានសិស្ស [40] នាក់ក្នុងថ្នាក់មួយ។ ប្រសិនបើ [65%] ជាស្រី តើមានសិស្សប្រុសប៉ុន្មាននាក់?",
        "Muaj [40] tus tub ntxhais kawm hauv ib chav kawm. Yog [65%] yog ntxhais, muaj pes tsawg tus tub?",
      ],
      total: "40", pct: "65", money: false, wantsRest: true,
      part: ["number of girls", "số học sinh nữ", "el número de niñas", "ចំនួនសិស្សស្រី", "tus naj npawb ntxhais"],
      rest: ["number of boys", "số học sinh nam", "el número de niños", "ចំនួនសិស្សប្រុស", "tus naj npawb tub"],
      unit: ["boys", "nam", "niños", "ប្រុស", "tus tub"],
      asks: [
        ["The number of boys", "Số học sinh nam", "El número de niños", "ចំនួនសិស្សប្រុស", "Tus naj npawb tub"],
        ["The number of girls", "Số học sinh nữ", "El número de niñas", "ចំនួនសិស្សស្រី", "Tus naj npawb ntxhais"],
        ["The percent of boys", "Phần trăm học sinh nam", "El porcentaje de niños", "ភាគរយសិស្សប្រុស", "Feem pua ntawm cov tub"],
      ],
      askAnswer: 0,
      askWhy: ["The 65% tells you about the girls. The question asks how many boys, so you subtract at the end.", "65% cho biết về học sinh nữ. Câu hỏi hỏi số học sinh nam, nên bạn trừ ở bước cuối.", "El 65% te habla de las niñas. La pregunta pide cuántos niños, así que restas al final.", "65% ប្រាប់អ្នកអំពីសិស្សស្រី។ សំណួរសួរថាមានសិស្សប្រុសប៉ុន្មាន ដូច្នេះអ្នកដកនៅចុងក្រោយ។", "65% qhia koj txog cov ntxhais. Lo lus nug xav paub pes tsawg tus tub, yog li koj rho thaum kawg."],
    },
    {
      title: ["Basketball shots", "Ném bóng rổ", "Tiros de baloncesto", "ការបោះបាល់បោះ", "Tua pob tawb"],
      story: [
        "A basketball player made [75%] of [20] shots. How many shots did the player make?",
        "Một cầu thủ bóng rổ ném trúng [75%] trong [20] cú ném. Cầu thủ đó ném trúng bao nhiêu cú?",
        "Un jugador de baloncesto encestó el [75%] de [20] tiros. ¿Cuántos tiros encestó?",
        "កីឡាករបាល់បោះម្នាក់បោះចូល [75%] នៃ [20] ដង។ តើគាត់បោះចូលប៉ុន្មានដង?",
        "Ib tug neeg ua si pob tawb tua tau [75%] ntawm [20] zaug. Nws tua tau pes tsawg zaug?",
      ],
      total: "20", pct: "75", money: false, wantsRest: false,
      part: ["number of shots made", "số cú ném trúng", "el número de tiros encestados", "ចំនួនដងបោះចូល", "cov zaug tua tau"],
      rest: ["number of shots missed", "số cú ném trượt", "el número de tiros fallados", "ចំនួនដងបោះមិនចូល", "cov zaug tua tsis tau"],
      unit: ["shots", "cú", "tiros", "ដង", "zaug"],
      asks: [
        ["How many shots were missed", "Có bao nhiêu cú ném trượt", "Cuántos tiros falló", "បោះមិនចូលប៉ុន្មានដង", "Pes tsawg zaug tua tsis tau"],
        ["How many shots were made", "Có bao nhiêu cú ném trúng", "Cuántos tiros encestó", "បោះចូលប៉ុន្មានដង", "Pes tsawg zaug tua tau"],
        ["How many shots were taken", "Đã ném tất cả bao nhiêu cú", "Cuántos tiros hizo en total", "បោះទាំងអស់ប៉ុន្មានដង", "Tua tag nrho pes tsawg zaug"],
      ],
      askAnswer: 1,
      askWhy: ["The 75% is about the shots made, and the question asks for the shots made.", "75% nói về số cú ném trúng, và câu hỏi cũng hỏi số cú ném trúng.", "El 75% habla de los tiros encestados, y la pregunta pide los tiros encestados.", "75% និយាយអំពីការបោះចូល ហើយសំណួរក៏សួររកការបោះចូលដែរ។", "75% hais txog cov zaug tua tau, thiab lo lus nug xav tau cov zaug tua tau."],
    },
  ],

  // Vocabulary tab. "en" is the English word, read aloud by the speaker button.
  vocab: [
    {
      en: "percent (%)",
      term: ["percent (%)", "phần trăm (%)", "por ciento (%)", "ភាគរយ (%)", "feem pua (%)"],
      def: ["A part of 100. The word means “per hundred”.", "Một phần của 100. Từ này nghĩa là “trên một trăm”.", "Una parte de 100. La palabra significa “por cada cien”.", "ចំណែកមួយនៃ 100។ ពាក្យនេះមានន័យថា “ក្នុងមួយរយ”។", "Ib feem ntawm 100. Lo lus no txhais tau tias “ntawm ib puas”."],
      ex: "<b class='pct'>25%</b> = 25 / 100",
      grid: 25,
    },
    {
      en: "hundredth",
      term: ["hundredth", "phần trăm (một phần một trăm)", "centésima", "មួយភាគរយ", "ib feem ntawm ib puas"],
      def: ["One of 100 equal parts. 1% is one hundredth.", "Một trong 100 phần bằng nhau. 1% là một phần một trăm.", "Una de 100 partes iguales. 1% es una centésima.", "ចំណែកមួយក្នុងចំណោម 100 ចំណែកស្មើគ្នា។ 1% គឺមួយភាគរយ។", "Ib feem ntawm 100 feem sib npaug. 1% yog ib feem ntawm ib puas."],
      ex: "<b class='pct'>1%</b> = 1 / 100 = 0.01",
      grid: 1,
    },
    {
      en: "whole",
      term: ["whole", "toàn bộ (tổng)", "total (entero)", "ទាំងមូល", "tag nrho"],
      def: ["All of something. The whole is always 100%.", "Tất cả của một thứ. Toàn bộ luôn là 100%.", "Todo de algo. El total siempre es 100%.", "អ្វីមួយទាំងអស់។ ទាំងមូលតែងតែជា 100%។", "Txhua yam ntawm ib qho. Tag nrho yeej ib txwm yog 100%."],
      ex: "30 = <b class='pct'>100%</b>",
      grid: 100,
    },
    {
      en: "part",
      term: ["part", "phần", "parte", "ចំណែក", "feem"],
      def: ["Some of the whole, but not all of it.", "Một ít của toàn bộ, nhưng không phải tất cả.", "Algo del total, pero no todo.", "ខ្លះនៃទាំងមូល ប៉ុន្តែមិនមែនទាំងអស់ទេ។", "Ib co ntawm tag nrho, tab sis tsis yog txhua yam."],
      ex: "18 / 30 = <b class='pct'>60%</b>",
      grid: 60,
    },
    {
      en: "fraction",
      term: ["fraction", "phân số", "fracción", "ប្រភាគ", "feem (fraction)"],
      def: ["A number that shows parts of a whole, with a top number and a bottom number.", "Một số biểu thị các phần của toàn bộ, gồm tử số ở trên và mẫu số ở dưới.", "Un número que muestra partes de un total, con un número arriba y otro abajo.", "លេខដែលបង្ហាញចំណែកនៃទាំងមូល មានលេខខាងលើ និងលេខខាងក្រោម។", "Ib tus lej uas qhia cov feem ntawm tag nrho, muaj tus lej saum toj thiab tus lej hauv qab."],
      ex: "<span class='frac'><span>3</span><span>4</span></span>",
    },
    {
      en: "denominator",
      term: ["denominator", "mẫu số", "denominador", "ភាគបែង", "tus lej hauv qab"],
      def: ["The bottom number of a fraction. For a percent, it is always 100.", "Số ở dưới của phân số. Với phần trăm, mẫu số luôn là 100.", "El número de abajo de una fracción. En un porcentaje, siempre es 100.", "លេខខាងក្រោមនៃប្រភាគ។ សម្រាប់ភាគរយ វាតែងតែជា 100។", "Tus lej hauv qab ntawm ib feem. Rau feem pua, nws yeej ib txwm yog 100."],
      ex: "<span class='frac'><span>45</span><span class='num'>100</span></span>",
    },
    {
      en: "decimal",
      term: ["decimal", "số thập phân", "decimal", "ទសភាគ", "lej kaum"],
      def: ["A number with a decimal point, like 0.25 or 1.3.", "Một số có dấu thập phân, như 0.25 hoặc 1.3.", "Un número con punto decimal, como 0.25 o 1.3.", "លេខដែលមានចំណុចទសភាគ ដូចជា 0.25 ឬ 1.3។", "Ib tus lej uas muaj lub cim kaum, xws li 0.25 lossis 1.3."],
      ex: "<b class='pct'>25%</b> = <span class='num'>0.25</span>",
    },
    {
      en: "decimal point",
      term: ["decimal point", "dấu thập phân", "punto decimal", "ចំណុចទសភាគ", "lub cim kaum"],
      def: ["The dot that separates whole numbers from parts. Dividing by 100 moves it 2 places left.", "Dấu chấm ngăn phần nguyên với phần lẻ. Chia cho 100 là dời nó sang trái 2 chữ số.", "El punto que separa los enteros de las partes. Dividir entre 100 lo mueve 2 lugares a la izquierda.", "ចំណុចដែលបំបែកចំនួនគត់ពីចំណែក។ ការចែកនឹង 100 រំកិលវា 2 ខ្ទង់ទៅឆ្វេង។", "Lub cim uas cais tus lej tag nrho ntawm cov feem. Faib rau 100 txav nws 2 qhov mus sab laug."],
      ex: "12<span style='color:var(--red)'>.</span> → 0<span style='color:var(--red)'>.</span>12",
    },
    {
      en: "of",
      term: ["of (means multiply)", "của (nghĩa là nhân)", "de (significa multiplicar)", "នៃ (មានន័យថាគុណ)", "ntawm (txhais tau tias sib npaug)"],
      def: ["In math, “of” tells you to multiply.", "Trong toán học, “của” bảo bạn nhân.", "En matemáticas, “de” te dice que multipliques.", "ក្នុងគណិតវិទ្យា “នៃ” ប្រាប់អ្នកឲ្យគុណ។", "Hauv lej, “ntawm” hais kom koj muab sib npaug."],
      ex: "<b class='pct'>10%</b> × <span class='num'>70</span> = 7",
    },
    {
      en: "convert",
      term: ["convert", "đổi (chuyển đổi)", "convertir", "បម្លែង", "hloov"],
      def: ["To write the same amount in a different way.", "Viết cùng một giá trị theo cách khác.", "Escribir la misma cantidad de otra forma.", "សរសេរចំនួនដដែលតាមវិធីផ្សេង។", "Sau tib tus nqi rau lwm txoj kev."],
      ex: "<span class='frac'><span>1</span><span>2</span></span> = 0.5 = <b class='pct'>50%</b>",
    },
    {
      en: "simplify",
      term: ["simplify", "rút gọn", "simplificar", "សម្រួល", "txo kom yooj yim"],
      def: ["To divide the top and bottom of a fraction by the same number, so the numbers get smaller.", "Chia cả tử và mẫu của phân số cho cùng một số để các số nhỏ lại.", "Dividir el número de arriba y el de abajo de una fracción entre el mismo número para que sean más pequeños.", "ចែកភាគយក និងភាគបែងនៃប្រភាគនឹងលេខដូចគ្នា ដើម្បីឲ្យលេខតូចជាងមុន។", "Faib tus lej saum toj thiab hauv qab ntawm ib feem rau tib tus lej, kom cov lej me dua."],
      ex: "<span class='frac'><span>240</span><span>100</span></span> = <span class='frac'><span>12</span><span>5</span></span>",
    },
    {
      en: "discount",
      term: ["discount", "giảm giá", "descuento", "ការបញ្ចុះតម្លៃ", "txo nqi"],
      def: ["Money taken off a price. It is often given as a percent.", "Số tiền được trừ khỏi giá. Thường được cho dưới dạng phần trăm.", "Dinero que se quita de un precio. A menudo se da como porcentaje.", "លុយដែលដកចេញពីតម្លៃ។ ជាញឹកញាប់វាត្រូវបានផ្តល់ជាភាគរយ។", "Nyiaj uas muab rho tawm ntawm tus nqi. Feem ntau muab ua feem pua."],
      ex: "<b class='pct'>25%</b> × $80 = $20",
    },
    {
      en: "sale price",
      term: ["sale price", "giá sau giảm", "precio de oferta", "តម្លៃក្រោយបញ្ចុះ", "tus nqi tom qab txo"],
      def: ["The price after the discount is taken off.", "Giá sau khi đã trừ tiền giảm.", "El precio después de quitar el descuento.", "តម្លៃក្រោយពេលដកការបញ្ចុះតម្លៃចេញ។", "Tus nqi tom qab muab nyiaj txo rho tawm lawm."],
      ex: "$80 − $20 = <span class='okc'>$60</span>",
    },
    {
      en: "tip",
      term: ["tip", "tiền tip (tiền boa)", "propina", "លុយធីប", "nyiaj tip"],
      def: ["Extra money you give for good service, often a percent of the bill.", "Tiền thêm bạn đưa khi được phục vụ tốt, thường là phần trăm của hóa đơn.", "Dinero extra que das por un buen servicio, a menudo un porcentaje de la cuenta.", "លុយបន្ថែមដែលអ្នកឲ្យសម្រាប់សេវាល្អ ជាញឹកញាប់ជាភាគរយនៃវិក្កយបត្រ។", "Nyiaj ntxiv koj muab rau kev pab zoo, feem ntau yog feem pua ntawm daim nqi."],
      ex: "<b class='pct'>15%</b> × $40 = $6",
    },
  ],
};
