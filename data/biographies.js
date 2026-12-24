/*
  THE LIFE AND WORK of each mathematician, shown under the film on the Torch of Numbers page.
  The names on the left are the same as `person` in data/films.js.

  Every text is a list in three languages: [English, Vietnamese, Spanish].

  name, dates:  the heading
  life:         one list for each paragraph
  works:        the most important work, one list for each point. **Two stars** make the first words bold.
  note:         optional, what historians are not sure about
  portrait, work:  the two pictures, in assets/biographies. Every picture needs:
      size      width and height of the file, so the page doesn't jump
      alt       what the picture shows, for students who can't see it
      caption   the words under the picture
      credit    who made it and its license, and `link`, the page it comes from
  sources:      the pages where the facts come from. Every fact here must be in one of them.
*/
window.BIOGRAPHIES = {
  "eratosthenes": {
    name: ["Eratosthenes of Cyrene", "Eratosthenes xứ Cyrene", "Eratóstenes de Cirene"],
    dates: ["About 276 BC – 194 BC · Cyrene (now in Libya) and Alexandria, Egypt", "Khoảng 276 – 194 TCN · Cyrene (nay thuộc Libya) và Alexandria, Ai Cập", "Hacia 276 a. C. – 194 a. C. · Cirene (hoy en Libia) y Alejandría, Egipto"],
    life: [
      ["Eratosthenes was born in Cyrene, in North Africa, and studied in Athens. The king of Egypt invited him to Alexandria to teach his son. There, Eratosthenes became the head of the famous Library.",
       "Eratosthenes sinh ở Cyrene, Bắc Phi, và từng học tại Athens. Vua Ai Cập mời ông đến Alexandria dạy học cho hoàng tử. Tại đây, ông trở thành người đứng đầu Thư viện Alexandria nổi tiếng.",
       "Eratóstenes nació en Cirene, en el norte de África, y estudió en Atenas. El rey de Egipto lo invitó a Alejandría para enseñar a su hijo. Allí llegó a dirigir la famosa Biblioteca."],
      ["He worked on mathematics, geography, astronomy and poetry. Some people called him “Beta”, the second letter of the Greek alphabet, because they said he was only second best in each subject.",
       "Ông nghiên cứu toán học, địa lý, thiên văn và làm thơ. Có người gọi ông là “Beta”, chữ cái thứ hai trong bảng chữ cái Hy Lạp, vì cho rằng môn nào ông cũng chỉ đứng thứ nhì.",
       "Se dedicó a las matemáticas, la geografía, la astronomía y la poesía. Algunos lo llamaban “Beta”, la segunda letra del alfabeto griego, porque decían que en cada materia solo era el segundo mejor."]
    ],
    works: [
      ["**The size of the Earth.** He compared the noon shadows in two cities, Syene and Alexandria, and found that the distance around the Earth is about 250,000 stadia.",
       "**Kích thước Trái Đất.** Ông so sánh bóng nắng giữa trưa ở hai thành phố Syene và Alexandria, rồi tính ra chu vi Trái Đất khoảng 250.000 stadia.",
       "**El tamaño de la Tierra.** Comparó las sombras del mediodía en dos ciudades, Siena y Alejandría, y calculó que la circunferencia de la Tierra mide unos 250 000 estadios."],
      ["**The Sieve of Eratosthenes.** A way to find prime numbers: cross out the multiples of 2, 3, 5 and so on. The numbers that stay are prime.",
       "**Sàng Eratosthenes.** Cách tìm số nguyên tố: gạch bỏ các bội của 2, 3, 5 và cứ thế tiếp tục. Những số còn lại là số nguyên tố.",
       "**La criba de Eratóstenes.** Un método para hallar números primos: se tachan los múltiplos de 2, 3, 5 y así sucesivamente. Los números que quedan son primos."],
      ["**Geography.** He described the route of the Nile and explained that heavy rain near its source causes its floods.",
       "**Địa lý.** Ông mô tả dòng chảy của sông Nile và giải thích rằng lũ trên sông là do mưa lớn ở gần thượng nguồn.",
       "**Geografía.** Describió el curso del Nilo y explicó que sus crecidas se deben a las fuertes lluvias cerca de su nacimiento."]
    ],
    note: ["His book about measuring the Earth is lost. We know his method because later writers described it. Nobody is sure how long one stadion was, so we can't say exactly how close his answer was.",
      "Cuốn sách ông viết về việc đo Trái Đất đã thất lạc. Ta biết cách làm của ông nhờ các tác giả đời sau kể lại. Không ai biết chắc một stadion dài bao nhiêu, nên không thể nói chính xác kết quả của ông gần đúng đến mức nào.",
      "Su libro sobre la medida de la Tierra se perdió. Conocemos su método porque otros autores lo describieron después. Nadie sabe con certeza cuánto medía un estadio, así que no podemos decir con exactitud cuánto se acercó."],
    portrait: { file: "eratosthenes-portrait.webp", size: [800, 640],
      alt: ["Painting of an old man with a white beard showing a book to a young student who holds a globe", "Tranh vẽ một ông già râu bạc đang chỉ vào cuốn sách cho cậu học trò cầm quả địa cầu", "Pintura de un anciano de barba blanca que muestra un libro a un joven alumno con un globo terráqueo"],
      caption: ["“Eratosthenes Teaching in Alexandria”, painted about 1635. The artist imagined his face.", "“Eratosthenes dạy học ở Alexandria”, vẽ khoảng năm 1635. Gương mặt là do họa sĩ tưởng tượng.", "“Eratóstenes enseñando en Alejandría”, pintado hacia 1635. El artista imaginó su rostro."],
      credit: "Bernardo Strozzi, Montreal Museum of Fine Arts · Public domain", link: "https://commons.wikimedia.org/wiki/File:Eratosthenes_Teaching_in_Alexandria_(Bernardo_Strozzi,_Montreal).jpg" },
    work: { file: "eratosthenes-work.webp", size: [800, 420],
      alt: ["Old map with Europe, Libya, Arabia and India, crossed by lines through Alexandria, Syene and Rhodes", "Bản đồ cổ có châu Âu, Libya, Ả Rập và Ấn Độ, với các đường kẻ qua Alexandria, Syene và Rhodes", "Mapa antiguo con Europa, Libia, Arabia y la India, con líneas que pasan por Alejandría, Siena y Rodas"],
      caption: ["The world as Eratosthenes knew it, redrawn in the 19th century.", "Thế giới theo hiểu biết của Eratosthenes, được vẽ lại vào thế kỷ 19.", "El mundo que conocía Eratóstenes, dibujado de nuevo en el siglo XIX."],
      credit: "Popular Science Monthly, vol. 16 (1879–1880) · Public domain", link: "https://commons.wikimedia.org/wiki/File:PSM_V16_D257_Erathostenes_map_of_the_world.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Eratosthenes of Cyrene”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Eratosthenes/" }
    ]
  },

  "archimedes": {
    name: ["Archimedes of Syracuse", "Archimedes xứ Syracuse (Ác-si-mét)", "Arquímedes de Siracusa"],
    dates: ["About 287 BC – 212 BC · Syracuse, Sicily (now in Italy)", "Khoảng 287 – 212 TCN · Syracuse, đảo Sicily (nay thuộc Ý)", "Hacia 287 a. C. – 212 a. C. · Siracusa, Sicilia (hoy en Italia)"],
    life: [
      ["Archimedes was the son of an astronomer named Phidias. He was a friend of King Hieron of Syracuse, and he sent his discoveries to the mathematicians in Alexandria.",
       "Archimedes là con của nhà thiên văn Phidias. Ông là bạn của vua Hieron xứ Syracuse, và thường gửi những khám phá của mình cho các nhà toán học ở Alexandria.",
       "Arquímedes era hijo de un astrónomo llamado Fidias. Fue amigo del rey Hierón de Siracusa y enviaba sus descubrimientos a los matemáticos de Alejandría."],
      ["His machines helped defend the city when the Romans attacked, but he loved pure mathematics more. A Roman soldier killed him when the city fell in 212 BC.",
       "Những cỗ máy của ông giúp bảo vệ thành phố khi quân La Mã tấn công, nhưng ông yêu toán học thuần túy hơn. Một người lính La Mã đã giết ông khi thành phố thất thủ năm 212 TCN.",
       "Sus máquinas ayudaron a defender la ciudad cuando atacaron los romanos, pero él prefería las matemáticas puras. Un soldado romano lo mató cuando cayó la ciudad, en el año 212 a. C."]
    ],
    works: [
      ["**Measurement of a Circle.** With 96-sided polygons inside and outside a circle, he proved that π is between 3 10/71 and 3 1/7.",
       "**Đo hình tròn.** Dùng các đa giác đều 96 cạnh nằm trong và nằm ngoài hình tròn, ông chứng minh π nằm giữa 3 10/71 và 3 1/7.",
       "**Medida del círculo.** Con polígonos de 96 lados dentro y fuera de un círculo, demostró que π está entre 3 10/71 y 3 1/7."],
      ["**On the Sphere and Cylinder.** A ball that fits exactly inside a cylinder fills 2/3 of its volume.",
       "**Về hình cầu và hình trụ.** Một hình cầu nằm vừa khít trong hình trụ chiếm 2/3 thể tích hình trụ.",
       "**Sobre la esfera y el cilindro.** Una esfera que cabe justo dentro de un cilindro ocupa 2/3 de su volumen."],
      ["**On Floating Bodies.** It explains the weight of an object in water. Today we call this rule Archimedes’ principle.",
       "**Về các vật nổi.** Sách giải thích trọng lượng của một vật khi ở trong nước. Ngày nay ta gọi quy tắc này là định luật Archimedes.",
       "**Sobre los cuerpos flotantes.** Explica el peso de un objeto dentro del agua. Hoy llamamos a esta regla el principio de Arquímedes."]
    ],
    note: ["Some of his writing was lost for centuries. In the Middle Ages, a copy was scraped clean and used again for a prayer book. A scholar recognized it in 1906.",
      "Một số tác phẩm của ông thất lạc suốt nhiều thế kỷ. Thời Trung Cổ, một bản chép bị cạo sạch chữ để làm sách kinh. Năm 1906, một học giả đã nhận ra bản chép này.",
      "Algunos de sus textos estuvieron perdidos durante siglos. En la Edad Media rasparon una copia para hacer con ella un libro de oraciones. Un estudioso la reconoció en 1906."],
    portrait: { file: "archimedes-portrait.webp", size: [800, 1066],
      alt: ["Painting of a bearded man thinking at a desk with books, a globe and drawing tools", "Tranh vẽ một người đàn ông có râu đang suy nghĩ bên bàn có sách, quả cầu và dụng cụ vẽ hình", "Pintura de un hombre con barba que piensa ante una mesa con libros, un globo e instrumentos de dibujo"],
      caption: ["“Archimedes”, painted about 1620. The artist imagined his face.", "“Archimedes”, vẽ khoảng năm 1620. Gương mặt là do họa sĩ tưởng tượng.", "“Arquímedes”, pintado hacia 1620. El artista imaginó su rostro."],
      credit: "Domenico Fetti, Old Masters Picture Gallery, Dresden · Public domain", link: "https://commons.wikimedia.org/wiki/File:Domenico-Fetti_Archimedes_1620.jpg" },
    work: { file: "archimedes-work.webp", size: [800, 1136],
      alt: ["Page of an old Latin book with a circle, a square, polygons and a tall triangle", "Trang sách cổ tiếng Latinh có hình tròn, hình vuông, đa giác và một tam giác cao", "Página de un libro antiguo en latín con un círculo, un cuadrado, polígonos y un triángulo alto"],
      caption: ["“Measurement of a Circle” in a Latin book printed in Venice in 1558.", "“Đo hình tròn” trong cuốn sách tiếng Latinh in ở Venice năm 1558.", "“Medida del círculo” en un libro en latín impreso en Venecia en 1558."],
      credit: "Paulus Manutius, 1558 · Public domain", link: "https://commons.wikimedia.org/wiki/File:A_page_from_Archimedes%27_Measurement_of_a_Circle.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Archimedes of Syracuse”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/" },
      { title: "“About the Archimedes Palimpsest”, The Archimedes Palimpsest Project", link: "https://archimedespalimpsest.org/about/" }
    ]
  },

  "hypatia": {
    name: ["Hypatia of Alexandria", "Hypatia thành Alexandria", "Hipatia de Alejandría"],
    dates: ["About 370 – 415 · Alexandria, Egypt", "Khoảng 370 – 415 · Alexandria, Ai Cập", "Hacia 370 – 415 · Alejandría, Egipto"],
    life: [
      ["Hypatia was the daughter of the mathematician Theon, who was probably her teacher. Around the year 400 she became the head of a school in Alexandria, where she taught mathematics and philosophy. One of her students, Synesius, wrote her letters that we can still read.",
       "Hypatia là con gái của nhà toán học Theon, và có lẽ cũng là học trò của ông. Khoảng năm 400, bà đứng đầu một trường học ở Alexandria, dạy toán và triết học. Những lá thư học trò Synesius viết cho bà nay vẫn còn.",
       "Hipatia era hija del matemático Teón, que probablemente fue su maestro. Hacia el año 400 dirigió una escuela en Alejandría, donde enseñaba matemáticas y filosofía. Todavía se conservan las cartas que le escribió su alumno Sinesio."],
      ["She lived during a fight for power between the leaders of the city and the church. In 415, a mob killed her. People remember her as a symbol of learning.",
       "Bà sống trong thời kỳ chính quyền thành phố và giáo hội tranh giành quyền lực. Năm 415, bà bị một đám đông sát hại. Người đời sau nhớ đến bà như một biểu tượng của tri thức.",
       "Vivió durante una lucha por el poder entre los líderes de la ciudad y de la Iglesia. En el año 415, una turba la mató. Se la recuerda como un símbolo del saber."]
    ],
    works: [
      ["**Ptolemy’s “Almagest”.** She worked with her father on this great book of astronomy and checked part of its text.",
       "**“Almagest” của Ptolemy.** Bà cùng cha làm việc với bộ sách thiên văn lớn này và hiệu đính một phần nội dung.",
       "**El “Almagesto” de Ptolomeo.** Trabajó con su padre en este gran libro de astronomía y revisó una parte del texto."],
      ["**Diophantus’s “Arithmetica”.** She wrote explanations for this book of algebra problems.",
       "**“Arithmetica” của Diophantus.** Bà viết lời giải thích cho cuốn sách gồm nhiều bài toán đại số này.",
       "**La “Aritmética” de Diofanto.** Escribió explicaciones para este libro de problemas de álgebra."],
      ["**Apollonius’s “Conics”.** She also explained this book about curves such as the ellipse and the parabola.",
       "**“Conics” của Apollonius.** Bà cũng viết lời giải thích cho cuốn sách về các đường cong như elip và parabol.",
       "**Las “Cónicas” de Apolonio.** También explicó este libro sobre curvas como la elipse y la parábola."]
    ],
    note: ["Almost all of her own writing is lost, and historians have no proof that she made new discoveries. They know her as an excellent teacher and editor who helped save older mathematics.",
      "Hầu hết những gì bà viết đã thất lạc, và các nhà sử học không có bằng chứng rằng bà có khám phá mới. Bà được biết đến là một cô giáo và người biên tập xuất sắc, góp phần gìn giữ toán học đời trước.",
      "Casi todo lo que escribió se perdió, y los historiadores no tienen pruebas de que hiciera descubrimientos nuevos. La conocen como una excelente maestra y editora que ayudó a conservar las matemáticas anteriores."],
    portrait: { file: "hypatia-portrait.webp", size: [800, 1044],
      alt: ["Painting of a young woman in a white head scarf sitting outdoors with a scroll in her arm", "Tranh vẽ một phụ nữ trẻ quấn khăn trắng, ngồi ngoài trời, tay ôm một cuộn giấy", "Pintura de una joven con un pañuelo blanco en la cabeza, sentada al aire libre con un rollo en el brazo"],
      caption: ["“Hypatia”, painted in the 19th century. The artist imagined her face.", "“Hypatia”, vẽ vào thế kỷ 19. Gương mặt là do họa sĩ tưởng tượng.", "“Hipatia”, pintada en el siglo XIX. El artista imaginó su rostro."],
      credit: "Alfred Seifert · Public domain", link: "https://commons.wikimedia.org/wiki/File:Alfred_Seifert_Hypatia.jpg" },
    work: { file: "hypatia-work.webp", size: [800, 1122],
      alt: ["Handwritten page with a colorful picture of Ptolemy as a king on a throne", "Trang sách chép tay có hình màu vẽ Ptolemy như một vị vua ngồi trên ngai", "Página manuscrita con una imagen a color de Ptolomeo como un rey en su trono"],
      caption: ["Ptolemy’s “Almagest”, the book Hypatia worked on, in a Latin copy made in 1213. It shows Ptolemy as a king.", "“Almagest” của Ptolemy, bộ sách Hypatia từng hiệu đính, trong bản chép tiếng Latinh năm 1213. Hình vẽ Ptolemy như một vị vua.", "El “Almagesto” de Ptolomeo, el libro en el que trabajó Hipatia, en una copia en latín de 1213. Muestra a Ptolomeo como un rey."],
      credit: "Bibliothèque nationale de France, Latin 16200 · Public domain", link: "https://commons.wikimedia.org/wiki/File:Almageste_de_Ptol%C3%A9m%C3%A9e_-_BNF_Lat16200_f1.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Hypatia”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Hypatia/" },
      { title: "“Hypatia”, Wikipedia", link: "https://en.wikipedia.org/wiki/Hypatia" }
    ]
  },

  "brahmagupta": {
    name: ["Brahmagupta", "Brahmagupta", "Brahmagupta"],
    dates: ["598 – about 668 · Bhillamala (now Bhinmal), India", "598 – khoảng 668 · Bhillamala (nay là Bhinmal), Ấn Độ", "598 – hacia 668 · Bhillamala (hoy Bhinmal), India"],
    life: [
      ["Brahmagupta was an Indian mathematician and astronomer. He finished his most famous book in Bhillamala in 628, when he was 30 years old. He wrote it in verse, like a long poem.",
       "Brahmagupta là nhà toán học và thiên văn học Ấn Độ. Ông hoàn thành cuốn sách nổi tiếng nhất của mình ở Bhillamala năm 628, khi mới 30 tuổi. Ông viết sách bằng thơ, như một bài thơ dài.",
       "Brahmagupta fue un matemático y astrónomo indio. Terminó su libro más famoso en Bhillamala en el año 628, cuando tenía 30 años. Lo escribió en verso, como un largo poema."],
      ["Later he led the observatory at Ujjain, the most important center of mathematics in India at that time.",
       "Về sau, ông đứng đầu đài thiên văn ở Ujjain, trung tâm toán học quan trọng nhất của Ấn Độ thời bấy giờ.",
       "Más tarde dirigió el observatorio de Ujjain, el centro de matemáticas más importante de la India en esa época."]
    ],
    works: [
      ["**Rules for zero.** In the “Brāhmasphuṭasiddhānta” (628) he treated zero as a number: it is what you get when you subtract a number from itself.",
       "**Quy tắc cho số 0.** Trong cuốn “Brāhmasphuṭasiddhānta” (628), ông xem 0 là một con số: đó là kết quả khi lấy một số trừ đi chính nó.",
       "**Reglas para el cero.** En el “Brāhmasphuṭasiddhānta” (628) trató el cero como un número: es lo que queda al restar un número de sí mismo."],
      ["**Negative numbers.** He called positive numbers “fortunes” and negative numbers “debts”. One of his rules: a debt times a debt is a fortune.",
       "**Số âm.** Ông gọi số dương là “tài sản” và số âm là “món nợ”. Một quy tắc của ông: nợ nhân nợ thành tài sản.",
       "**Números negativos.** Llamó “fortunas” a los números positivos y “deudas” a los negativos. Una de sus reglas: una deuda por una deuda es una fortuna."],
      ["**Brahmagupta’s formula.** It gives the area of a four-sided shape whose corners all lie on one circle, using only its sides.",
       "**Công thức Brahmagupta.** Công thức tính diện tích một tứ giác có bốn đỉnh cùng nằm trên một đường tròn, chỉ cần biết độ dài bốn cạnh.",
       "**La fórmula de Brahmagupta.** Da el área de un cuadrilátero cuyos vértices están todos en un mismo círculo, usando solo sus lados."]
    ],
    note: ["He also wrote that 0 ÷ 0 = 0. Today we say that dividing by zero is undefined. Great mathematicians make mistakes too!",
      "Ông cũng viết rằng 0 ÷ 0 = 0. Ngày nay ta nói phép chia cho 0 là không xác định. Nhà toán học lớn cũng có lúc sai!",
      "También escribió que 0 ÷ 0 = 0. Hoy decimos que la división entre cero no está definida. ¡Los grandes matemáticos también se equivocan!"],
    portrait: { file: "brahmagupta-portrait.webp", size: [560, 530],
      alt: ["Metal sculpture of a seated man writing, with zeros, plus signs and minus signs around him", "Tác phẩm điêu khắc kim loại: một người đàn ông ngồi viết, xung quanh là các số 0, dấu cộng và dấu trừ", "Escultura de metal de un hombre sentado que escribe, rodeado de ceros y signos de más y de menos"],
      caption: ["A modern sculpture in Shaheedi Park, Delhi, made from recycled material. No picture from his own time is known to us.", "Tác phẩm điêu khắc hiện đại ở công viên Shaheedi, Delhi, làm từ vật liệu tái chế. Chúng tôi không tìm thấy hình nào của ông từ thời ông sống.", "Una escultura moderna en el parque Shaheedi, en Delhi, hecha con material reciclado. No conocemos ninguna imagen suya de su época."],
      credit: "Pur 0 0 (cropped) · CC0", link: "https://commons.wikimedia.org/wiki/File:Bas-relief_of_Brahmagupta.jpg" },
    work: { file: "brahmagupta-work.webp", size: [800, 288],
      alt: ["Old handwritten page in Sanskrit with notes in English around it", "Trang chép tay cổ bằng tiếng Phạn, xung quanh có ghi chú tiếng Anh", "Página manuscrita antigua en sánscrito con notas en inglés alrededor"],
      caption: ["A handwritten copy of a commentary on his book of 628. Pṛthūdhaka wrote the commentary; a later reader added notes in English.", "Một bản chép tay lời chú giải cuốn sách năm 628 của ông. Người chú giải là Pṛthūdhaka; một độc giả đời sau ghi thêm bằng tiếng Anh.", "Una copia manuscrita de un comentario a su libro del año 628. El comentario es de Pṛthūdhaka; un lector posterior añadió notas en inglés."],
      credit: "British Library, IO San 1304 · Public domain", link: "https://commons.wikimedia.org/wiki/File:P%E1%B9%9Bth%C5%ABdhaka%E2%80%99s_10th_century_commentary_on_Brahmagupta%E2%80%99s_Br%C4%81hmasphu%E1%B9%ADasiddh%C4%81nta.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Brahmagupta”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Brahmagupta/" },
      { title: "“Brahmagupta: Mathematician and Astronomer”, The Story of Mathematics", link: "https://www.storyofmathematics.com/indian_brahmagupta.html/" },
      { title: "“Brahmagupta”, Wikipedia", link: "https://en.wikipedia.org/wiki/Brahmagupta" }
    ]
  },

  "luong-the-vinh": {
    name: ["Lương Thế Vinh", "Lương Thế Vinh", "Lương Thế Vinh"],
    dates: ["1441 – 1496 · Vụ Bản, Nam Định, Vietnam", "1441 – 1496 · Vụ Bản, Nam Định, Việt Nam", "1441 – 1496 · Vụ Bản, Nam Định, Vietnam"],
    life: [
      ["Lương Thế Vinh was born in Cao Hương village. In 1463 he won first place in the royal examination and received the title Trạng nguyên (top scholar). He worked for King Lê Thánh Tông, wrote letters to other countries for the court, and taught at the royal schools.",
       "Lương Thế Vinh sinh ở làng Cao Hương. Năm 1463, ông đỗ đầu kỳ thi Đình và được phong Trạng nguyên. Ông làm quan dưới triều vua Lê Thánh Tông, soạn văn thư ngoại giao và dạy học ở các trường của triều đình.",
       "Lương Thế Vinh nació en la aldea de Cao Hương. En 1463 obtuvo el primer lugar en el examen real y recibió el título de Trạng nguyên (el mejor erudito). Trabajó para el rey Lê Thánh Tông, redactó cartas diplomáticas para la corte y enseñó en las escuelas reales."],
      ["People gave him the friendly name “Trạng Lường”, the scholar who measures, because he was so good at measuring and calculating.",
       "Người dân gọi ông bằng cái tên thân mật “Trạng Lường” vì ông rất giỏi đo lường và tính toán.",
       "La gente lo llamaba con cariño “Trạng Lường”, el erudito que mide, porque era muy bueno para medir y calcular."]
    ],
    works: [
      ["**“Toán pháp đại thành” (Great Compendium of Mathematical Methods).** A book of math problems with answers and the steps to solve them. His name is on the first page of the copies kept in Hanoi.",
       "**“Toán pháp đại thành” (còn gọi là “Đại thành toán pháp”).** Sách gồm các bài toán có đáp số và cách giải từng bước. Tên ông được ghi ở trang đầu các bản chép tay hiện giữ tại Hà Nội.",
       "**“Toán pháp đại thành” (Gran compendio de métodos matemáticos).** Un libro de problemas con respuestas y los pasos para resolverlos. Su nombre está en la primera página de las copias que se guardan en Hanói."],
      ["**An abacus.** Tradition says he made Vietnam’s first abacus, with beads of clay, then bamboo, then painted wood.",
       "**Bàn tính gảy.** Tương truyền ông làm ra bàn tính gảy đầu tiên của Việt Nam, lúc đầu bằng đất nặn, sau bằng đốt trúc, rồi bằng gỗ sơn màu.",
       "**Un ábaco.** Según la tradición, hizo el primer ábaco de Vietnam, con cuentas de barro, luego de bambú y después de madera pintada."],
      ["**“Hý phường phả lục”.** A book about chèo, the traditional folk theater of Vietnam, printed in 1501, after his death.",
       "**“Hý phường phả lục”.** Cuốn sách về nghệ thuật chèo, được in năm 1501, sau khi ông mất.",
       "**“Hý phường phả lục”.** Un libro sobre el chèo, el teatro popular tradicional de Vietnam, impreso en 1501, después de su muerte."]
    ],
    note: ["Historian Alexei Volkov says there is no proof that Lương Thế Vinh wrote the copies of the math book we have today. Later copyists may have added his name. The elephant in our film is also a traditional story, not a proven fact.",
      "Nhà sử học Alexei Volkov cho biết chưa có bằng chứng rằng chính Lương Thế Vinh viết ra cuốn sách toán còn lại ngày nay. Có thể người chép sách đời sau đã ghi thêm tên ông. Chuyện cân voi trong phim cũng là giai thoại, chưa được chứng minh.",
      "El historiador Alexei Volkov dice que no hay pruebas de que Lương Thế Vinh escribiera el libro de matemáticas que se conserva hoy. Quizá copistas posteriores añadieron su nombre. El elefante de nuestra película también es un relato tradicional, no un hecho probado."],
    portrait: { file: "luong-the-vinh-portrait.webp", size: [242, 264],
      alt: ["Old painting of an official in a black hat and a decorated robe", "Tranh cổ vẽ một vị quan đội mũ đen, mặc áo bào có hoa văn", "Pintura antigua de un funcionario con sombrero negro y túnica decorada"],
      caption: ["An old portrait of Lương Thế Vinh. The artist is unknown.", "Chân dung cổ của Lương Thế Vinh, không rõ người vẽ.", "Retrato antiguo de Lương Thế Vinh. Se desconoce el artista."],
      credit: "Unknown artist · Public domain", link: "https://commons.wikimedia.org/wiki/File:Luong_The_Vinh.jpg" },
    work: { file: "luong-the-vinh-work.webp", size: [800, 534],
      alt: ["Gate and tiled roof of a small Vietnamese temple with trees around it", "Cổng và mái ngói của một ngôi đền Việt Nam nhỏ, xung quanh có cây", "Puerta y techo de tejas de un pequeño templo vietnamita rodeado de árboles"],
      caption: ["The temple in his home village, where people honor him. We found no picture of his math book that is free to share.", "Đền thờ Trạng nguyên Lương Thế Vinh ở quê ông. Chúng tôi chưa tìm được ảnh cuốn sách toán của ông được phép dùng lại.", "El templo de su aldea natal, donde la gente lo honra. No encontramos una imagen de su libro de matemáticas que se pueda compartir."],
      credit: "Vũ Tiến Lâm (resized) · CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:%C4%90%E1%BB%81n_th%E1%BB%9D_Tr%E1%BA%A1ng_nguy%C3%AAn_L%C6%B0%C6%A1ng_Th%E1%BA%BF_Vinh.jpg", license: "https://creativecommons.org/licenses/by-sa/4.0/" },
    sources: [
      { title: "Alexei Volkov: “The language of Vietnamese mathematical treatises: between Han and Nom”, Vietnamese Nôm Preservation Foundation, 2006", link: "https://www.nomfoundation.org/Conf2006/Volkov_math_treatises.pdf" },
      { title: "“Trạng Lường: Trí tuệ tỏa bóng mấy trăm năm”, Báo Đại Đoàn Kết, 2017", link: "https://daidoanket.vn/trang-luong-tri-tue-toa-bong-may-tram-nam-10072071.html" },
      { title: "“Lương Thế Vinh”, Wikipedia tiếng Việt", link: "https://vi.wikipedia.org/wiki/L%C6%B0%C6%A1ng_Th%E1%BA%BF_Vinh" }
    ]
  }
};
