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
  },

  "ahmes": {
    name: ["Ahmes","Ahmes","Ahmes"],
    dates: ["Lived about 1550 BC · Egypt","Sống khoảng năm 1550 TCN · Ai Cập","Vivió hacia 1550 a. C. · Egipto"],
    life: [
      ["Ahmes was a scribe, a person who wrote and copied texts for a living. He is the earliest person in mathematics whose name we know. Nothing else is known about him except what he wrote in his papyrus.",
       "Ahmes là một thư lại, người làm nghề viết và chép văn bản. Ông là người sớm nhất trong lịch sử toán học mà ta biết tên. Ngoài những gì ông tự viết trong cuộn giấy cói, không ai biết gì thêm về ông.",
       "Ahmes era un escriba: se ganaba la vida escribiendo y copiando textos. Es la persona más antigua de las matemáticas cuyo nombre conocemos. No se sabe nada más de él, salvo lo que escribió en su papiro."]
    ],
    works: [
      ["**The Rhind Papyrus.** A roll with 87 problems about sharing, equations, areas and grain stores.",
       "**Giấy cói Rhind.** Cuộn giấy có 87 bài toán về chia phần, phương trình, diện tích và kho thóc.",
       "**El papiro Rhind.** Un rollo con 87 problemas sobre repartos, ecuaciones, áreas y graneros."]
    ],
    note: ["Ahmes said that he was copying an older text, from around 2000 BC. The papyrus is named after Alexander Henry Rhind, who bought it in Egypt in 1858.",
      "Ahmes nói rằng ông chép lại một văn bản cổ hơn, từ khoảng năm 2000 TCN. Cuộn giấy được đặt theo tên Alexander Henry Rhind, người mua nó ở Ai Cập năm 1858.",
      "Ahmes dijo que copiaba un texto más antiguo, de hacia 2000 a. C. El papiro lleva el nombre de Alexander Henry Rhind, que lo compró en Egipto en 1858."],
    portrait: { file: "ahmes-portrait.webp", size: [750, 449],
      alt: ["Picture of an old page: Ahmes","Ảnh một trang sách cổ: Ahmes","Imagen de una página antigua: Ahmes"],
      caption: ["Part of the Rhind Papyrus, now in the British Museum.",
        "Một phần giấy cói Rhind, nay ở Bảo tàng Anh.",
        "Parte del papiro Rhind, hoy en el Museo Británico."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Rhind_Mathematical_Papyrus.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Ahmes”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Ahmes/" },
      { title: "“Ahmes”, Wikipedia", link: "https://en.wikipedia.org/wiki/Ahmes" }
    ]
  },

  "pythagoras": {
    name: ["Pythagoras of Samos","Pythagoras xứ Samos (Py-ta-go)","Pitágoras de Samos"],
    dates: ["About 570 BC – 490 BC · Samos, Greece","Khoảng 570 – 490 TCN · đảo Samos, Hy Lạp","Hacia 570 a. C. – 490 a. C. · Samos, Grecia"],
    life: [
      ["Pythagoras was born on the Greek island of Samos. Around 530 BC he moved to Croton, in the south of Italy, and started a school. Its members lived together and kept many of their ideas secret.",
       "Pythagoras sinh ra trên đảo Samos của Hy Lạp. Khoảng năm 530 TCN, ông chuyển đến Croton ở miền nam nước Ý và mở một trường học. Các thành viên sống chung và giữ kín nhiều ý tưởng của mình.",
       "Pitágoras nació en la isla griega de Samos. Hacia 530 a. C. se fue a Crotona, en el sur de Italia, y fundó una escuela. Sus miembros vivían juntos y guardaban en secreto muchas de sus ideas."]
    ],
    works: [
      ["**The Pythagorean theorem.** In a right triangle, a² + b² = c². He may have been the first to prove it.",
       "**Định lý Pythagoras.** Trong tam giác vuông, a² + b² = c². Có thể ông là người đầu tiên chứng minh điều này.",
       "**El teorema de Pitágoras.** En un triángulo rectángulo, a² + b² = c². Quizá fue el primero en demostrarlo."]
    ],
    note: ["The Babylonians knew this rule about 1,000 years before him.",
      "Người Babylon đã biết quy tắc này trước ông khoảng 1.000 năm.",
      "Los babilonios conocían esta regla unos 1000 años antes que él."],
    portrait: { file: "pythagoras-portrait.webp", size: [760, 1100],
      alt: ["Statue: Pythagoras of Samos","Tượng: Pythagoras xứ Samos (Py-ta-go)","Estatua: Pitágoras de Samos"],
      caption: ["An old Roman statue, copied from a Greek one.",
        "Bức tượng La Mã cổ, làm theo một bức tượng Hy Lạp.",
        "Una antigua escultura romana, copia de una griega."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Pythagoras_in_the_Roman_Forum,_Colosseum.jpg" },
    work: { file: "pythagoras-work.webp", size: [800, 536],
      alt: ["Round clay tablet with lines and marks: Pythagoras of Samos","Tấm đất sét tròn có đường kẻ và ký hiệu: Pythagoras xứ Samos (Py-ta-go)","Tablilla redonda de arcilla con líneas y marcas: Pitágoras de Samos"],
      caption: ["YBC 7289, a Babylonian clay tablet. It shows a square, its diagonal and a very good value for √2.",
        "YBC 7289, một tấm đất sét Babylon. Trên đó có hình vuông, đường chéo và một giá trị rất gần đúng của √2.",
        "YBC 7289, una tablilla de arcilla babilónica. Muestra un cuadrado, su diagonal y un valor muy bueno de √2."],
      credit: "Urcia, A., Yale Peabody Museum of Natural History · CC0", link: "https://commons.wikimedia.org/wiki/File:YBC-7289-OBV-labeled.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Pythagoras of Samos”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Pythagoras/" },
      { title: "“Pythagoras”, Wikipedia", link: "https://en.wikipedia.org/wiki/Pythagoras" }
    ]
  },

  "thales": {
    name: ["Thales of Miletus","Thales xứ Miletus (Ta-lét)","Tales de Mileto"],
    dates: ["About 624 BC – 547 BC · Miletus (now in Turkey)","Khoảng 624 – 547 TCN · Miletus (nay thuộc Thổ Nhĩ Kỳ)","Hacia 624 a. C. – 547 a. C. · Mileto (hoy en Turquía)"],
    life: [
      ["Thales is the first Greek philosopher, scientist and mathematician whose name we know. He was one of the Seven Sages of Greece. He looked for natural reasons for things instead of using myths, and he thought that everything comes from water.",
       "Thales là triết gia, nhà khoa học và nhà toán học Hy Lạp đầu tiên mà ta biết tên. Ông là một trong Bảy Hiền nhân của Hy Lạp. Ông tìm lý do tự nhiên cho mọi việc thay vì dùng thần thoại, và cho rằng mọi thứ đều sinh ra từ nước.",
       "Tales es el primer filósofo, científico y matemático griego cuyo nombre conocemos. Fue uno de los Siete Sabios de Grecia. Buscaba causas naturales en lugar de mitos y pensaba que todo procede del agua."]
    ],
    works: [
      ["**Geometry.** Five theorems are credited to him. The best known says that an angle drawn inside a half circle is a right angle.",
       "**Hình học.** Người ta cho rằng năm định lý là của ông. Định lý nổi tiếng nhất nói rằng góc nội tiếp nửa đường tròn là góc vuông.",
       "**Geometría.** Se le atribuyen cinco teoremas. El más conocido dice que un ángulo inscrito en un semicírculo es recto."]
    ],
    note: ["The Greek writer Herodotus says that Thales predicted the eclipse of 585 BC. Many historians doubt that he could have done it.",
      "Nhà văn Hy Lạp Herodotus kể rằng Thales đã đoán trước nhật thực năm 585 TCN. Nhiều nhà sử học nghi ngờ điều đó.",
      "El escritor griego Heródoto cuenta que Tales predijo el eclipse de 585 a. C. Muchos historiadores lo dudan."],
    portrait: { file: "thales-portrait.webp", size: [763, 1100],
      alt: ["Statue: Thales of Miletus","Tượng: Thales xứ Miletus (Ta-lét)","Estatua: Tales de Mileto"],
      caption: ["A Roman head from the 2nd century, said to be Thales.",
        "Tượng đầu người thời La Mã, thế kỷ 2, được cho là Thales.",
        "Cabeza romana del siglo II; se dice que es Tales."],
      credit: "Sailko · CC BY-SA 3.0", link: "https://commons.wikimedia.org/wiki/File:Arte_romana,_testa_di_talete_di_mileto,_II_sec..JPG", license: "https://creativecommons.org/licenses/by-sa/3.0" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Thales of Miletus”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Thales/" },
      { title: "“Thales of Miletus”, Wikipedia", link: "https://en.wikipedia.org/wiki/Thales_of_Miletus" }
    ]
  },

  "diophantus": {
    name: ["Diophantus of Alexandria","Diophantus thành Alexandria","Diofanto de Alejandría"],
    dates: ["Lived around 250 · Alexandria, Egypt","Sống khoảng năm 250 · Alexandria, Ai Cập","Vivió hacia el año 250 · Alejandría, Egipto"],
    life: [
      ["Almost nothing is known about the life of Diophantus. People remember him for one great book of problems, which he solved with equations. Some call him “the father of algebra”.",
       "Hầu như không ai biết gì về cuộc đời Diophantus. Người ta nhớ đến ông nhờ một bộ sách lớn gồm các bài toán giải bằng phương trình. Có người gọi ông là “cha đẻ của đại số”.",
       "Casi nada se sabe de la vida de Diofanto. Se le recuerda por un gran libro de problemas que resolvía con ecuaciones. Algunos lo llaman “el padre del álgebra”."]
    ],
    works: [
      ["**Arithmetica.** He wrote it in 13 books, and 10 of them survive. Equations that need whole-number answers are now called Diophantine equations.",
       "**Arithmetica.** Bộ sách có 13 quyển, nay còn 10 quyển. Phương trình cần nghiệm nguyên ngày nay được gọi là phương trình Diophantus.",
       "**Arithmetica.** Tenía 13 libros y se conservan 10. Las ecuaciones que piden soluciones enteras se llaman hoy ecuaciones diofánticas."]
    ],
    note: ["Pierre de Fermat owned a copy printed in 1621. In its margin he wrote his famous “Last Theorem”.",
      "Pierre de Fermat có một bản in năm 1621. Ông đã viết “Định lý cuối cùng” nổi tiếng bên lề cuốn sách ấy.",
      "Pierre de Fermat tenía un ejemplar impreso en 1621. En su margen escribió su famoso “último teorema”."],
    portrait: { file: "diophantus-portrait.webp", size: [687, 1100],
      alt: ["Picture of an old page: Diophantus of Alexandria","Ảnh một trang sách cổ: Diophantus thành Alexandria","Imagen de una página antigua: Diofanto de Alejandría"],
      caption: ["Title page of the 1621 edition of Arithmetica.",
        "Trang bìa cuốn Arithmetica in năm 1621.",
        "Portada de la edición de 1621 de Arithmetica."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Diophantus_title_I_1621.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Diophantus of Alexandria”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Diophantus/" },
      { title: "“Diophantus”, Wikipedia", link: "https://en.wikipedia.org/wiki/Diophantus" }
    ]
  },

  "aryabhata": {
    name: ["Aryabhata","Aryabhata","Aryabhata"],
    dates: ["476 – 550 · India","476 – 550 · Ấn Độ","476 – 550 · India"],
    life: [
      ["Aryabhata was one of the first great mathematicians and astronomers of India. We know when he was born because he wrote that he was 23 years old in the year 499.",
       "Aryabhata là một trong những nhà toán học và thiên văn học lớn đầu tiên của Ấn Độ. Ta biết năm sinh của ông vì chính ông viết rằng mình 23 tuổi vào năm 499.",
       "Aryabhata fue uno de los primeros grandes matemáticos y astrónomos de la India. Sabemos cuándo nació porque escribió que tenía 23 años en el año 499."]
    ],
    works: [
      ["**Aryabhatiya.** A short book in verse about arithmetic, algebra, trigonometry and the sky. It includes a table of sines.",
       "**Aryabhatiya.** Cuốn sách ngắn viết bằng thơ về số học, đại số, lượng giác và bầu trời. Trong sách có một bảng sin.",
       "**Aryabhatiya.** Un libro breve en verso sobre aritmética, álgebra, trigonometría y el cielo. Incluye una tabla de senos."],
      ["**A value for π.** He used 62,832 ÷ 20,000 = 3.1416.",
       "**Giá trị của π.** Ông dùng 62.832 ÷ 20.000 = 3,1416.",
       "**Un valor de π.** Usó 62 832 ÷ 20 000 = 3.1416."]
    ],
    note: ["India’s first satellite, launched in 1975, was named after him.",
      "Vệ tinh đầu tiên của Ấn Độ, phóng năm 1975, mang tên ông.",
      "El primer satélite de la India, lanzado en 1975, lleva su nombre."],
    portrait: { file: "aryabhata-portrait.webp", size: [769, 1100],
      alt: ["Statue: Aryabhata","Tượng: Aryabhata","Estatua: Aryabhata"],
      caption: ["A modern statue in India. Nobody knows what he really looked like.",
        "Một bức tượng hiện đại ở Ấn Độ. Không ai biết gương mặt thật của ông.",
        "Una estatua moderna en la India. Nadie sabe cómo era en realidad."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:2064_aryabhata-crp.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Aryabhata”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Aryabhata_I/" },
      { title: "“Aryabhata”, Wikipedia", link: "https://en.wikipedia.org/wiki/Aryabhata" },
      { title: "“Aryabhata (satellite)”, Wikipedia", link: "https://en.wikipedia.org/wiki/Aryabhata_(satellite)" }
    ]
  },

  "hipparchus": {
    name: ["Hipparchus of Nicaea","Hipparchus xứ Nicaea","Hiparco de Nicea"],
    dates: ["About 190 BC – 120 BC · Nicaea (now in Turkey) and Rhodes","Khoảng 190 – 120 TCN · Nicaea (nay thuộc Thổ Nhĩ Kỳ) và đảo Rhodes","Hacia 190 a. C. – 120 a. C. · Nicea (hoy en Turquía) y Rodas"],
    life: [
      ["Hipparchus was born in Nicaea and probably died on the island of Rhodes. He watched the sky for many years and compared his measurements with older ones. Many people call him the greatest astronomer of the ancient world.",
       "Hipparchus sinh ở Nicaea và có lẽ mất trên đảo Rhodes. Ông quan sát bầu trời nhiều năm và so sánh số đo của mình với các số đo cũ. Nhiều người gọi ông là nhà thiên văn vĩ đại nhất thời cổ đại.",
       "Hiparco nació en Nicea y probablemente murió en la isla de Rodas. Observó el cielo durante muchos años y comparó sus medidas con otras más antiguas. Muchos lo llaman el mayor astrónomo de la Antigüedad."]
    ],
    works: [
      ["**Trigonometry.** He made an early table of chords, the lines that join two points of a circle.",
       "**Lượng giác.** Ông lập một trong những bảng dây cung đầu tiên. Dây cung là đoạn thẳng nối hai điểm trên đường tròn.",
       "**Trigonometría.** Hizo una de las primeras tablas de cuerdas, los segmentos que unen dos puntos de un círculo."],
      ["**The moving sky.** He discovered that the whole sky of stars shifts very slowly. Astronomers call this precession.",
       "**Bầu trời dịch chuyển.** Ông phát hiện cả bầu trời sao dịch đi rất chậm. Các nhà thiên văn gọi đó là hiện tượng tuế sai.",
       "**El cielo que se mueve.** Descubrió que todo el cielo de estrellas se desplaza muy despacio. Los astrónomos lo llaman precesión."]
    ],
    note: ["He found the length of a year with an error of only about 6.5 minutes.",
      "Ông tính độ dài một năm, chỉ sai khoảng 6,5 phút.",
      "Calculó la duración del año con un error de solo unos 6,5 minutos."],
    portrait: { file: "hipparchus-portrait.webp", size: [434, 540],
      alt: ["Black and white engraving: Hipparchus of Nicaea","Tranh khắc đen trắng: Hipparchus xứ Nicaea","Grabado en blanco y negro: Hiparco de Nicea"],
      caption: ["An engraving from the 1800s of a carved gem. The gem was made long after his time.",
        "Tranh khắc thế kỷ 19 vẽ lại một viên đá chạm. Viên đá được làm rất lâu sau thời ông.",
        "Grabado del siglo XIX de una piedra tallada. La piedra se hizo mucho después de su época."],
      credit: "William Henry Smyth · Public domain", link: "https://commons.wikimedia.org/wiki/File:Head_of_Hipparchus_(cropped).jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Hipparchus of Nicaea”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Hipparchus/" },
      { title: "“Hipparchus”, Wikipedia", link: "https://en.wikipedia.org/wiki/Hipparchus" }
    ]
  },

  "liu-hui": {
    name: ["Liu Hui","Lưu Huy","Liu Hui"],
    dates: ["Lived in the 200s · Kingdom of Wei, China","Sống vào thế kỷ 3 · nước Ngụy, Trung Quốc","Vivió en el siglo III · reino de Wei, China"],
    life: [
      ["Liu Hui lived in the Kingdom of Wei during the Three Kingdoms period. No record of his life was written, so we know him only through his work.",
       "Lưu Huy sống ở nước Ngụy thời Tam Quốc. Không có ghi chép nào về cuộc đời ông, nên ta chỉ biết ông qua các công trình.",
       "Liu Hui vivió en el reino de Wei, en la época de los Tres Reinos. Nadie escribió sobre su vida, así que solo lo conocemos por su obra."]
    ],
    works: [
      ["**Notes on the “Nine Chapters”.** In 263 he explained why the rules in China’s most famous old math book work.",
       "**Chú giải “Cửu chương toán thuật”.** Năm 263, ông giải thích vì sao các quy tắc trong bộ sách toán cổ nổi tiếng nhất Trung Quốc lại đúng.",
       "**Notas a los “Nueve capítulos”.** En 263 explicó por qué funcionan las reglas del libro antiguo de matemáticas más famoso de China."],
      ["**The Sea Island Manual.** It shows how to measure faraway things, such as the height of an island’s peak.",
       "**Hải đảo toán kinh.** Sách chỉ cách đo những vật ở xa, như chiều cao đỉnh núi trên một hòn đảo.",
       "**El manual de la isla del mar.** Enseña a medir cosas lejanas, como la altura del pico de una isla."]
    ],
    note: ["To get closer to π, he used shapes with more and more sides inside a circle.",
      "Để tính π chính xác hơn, ông vẽ trong hình tròn những đa giác ngày càng nhiều cạnh.",
      "Para acercarse a π, usó figuras con cada vez más lados dentro de un círculo."],
    portrait: { file: "liu-hui-portrait.webp", size: [442, 597],
      alt: ["Picture of an old page: Liu Hui","Ảnh một trang sách cổ: Lưu Huy","Imagen de una página antigua: Liu Hui"],
      caption: ["First page of The Sea Island Manual, in a later Chinese copy.",
        "Trang đầu Hải đảo toán kinh, trong một bản chép đời sau.",
        "Primera página de El manual de la isla del mar, en una copia china posterior."],
      credit: "Qing dynasty government · Public domain", link: "https://commons.wikimedia.org/wiki/File:%E6%B5%B7%E5%B2%9B%E7%AE%97%E7%BB%8F.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Liu Hui”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Liu_Hui/" },
      { title: "“Liu Hui”, Wikipedia", link: "https://en.wikipedia.org/wiki/Liu_Hui" }
    ]
  },

  "zu-chongzhi": {
    name: ["Zu Chongzhi","Tổ Xung Chi","Zu Chongzhi"],
    dates: ["429 – 500 · Jiankang (now Nanjing), China","429 – 500 · Kiến Khang (nay là Nam Kinh), Trung Quốc","429 – 500 · Jiankang (hoy Nankín), China"],
    life: [
      ["Zu Chongzhi came from a family of court officials who knew the sky and the calendar well. Fathers taught these skills to their sons. He became an astronomer, an inventor, a writer and a mathematician.",
       "Tổ Xung Chi sinh trong một gia đình làm quan, am hiểu thiên văn và lịch pháp. Cha truyền nghề cho con. Ông trở thành nhà thiên văn, nhà phát minh, nhà văn và nhà toán học.",
       "Zu Chongzhi venía de una familia de funcionarios que conocía bien el cielo y el calendario. Los padres enseñaban a los hijos. Fue astrónomo, inventor, escritor y matemático."]
    ],
    works: [
      ["**355/113.** This fraction gives π correctly to 6 decimal places.",
       "**355/113.** Phân số này cho số π đúng đến 6 chữ số thập phân.",
       "**355/113.** Esta fracción da π con 6 decimales correctos."]
    ],
    note: ["Nobody had a more exact value of π for almost 900 years.",
      "Gần 900 năm sau, không ai có giá trị π chính xác hơn.",
      "Durante casi 900 años nadie tuvo un valor de π más exacto."],
    portrait: { file: "zu-chongzhi-portrait.webp", size: [732, 1100],
      alt: ["Statue: Zu Chongzhi","Tượng: Tổ Xung Chi","Estatua: Zu Chongzhi"],
      caption: ["A modern statue of Zu Chongzhi.",
        "Một bức tượng hiện đại của Tổ Xung Chi.",
        "Una estatua moderna de Zu Chongzhi."],
      credit: "三猎 · CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:%E7%A5%96%E5%86%B2%E4%B9%8B%E9%93%9C%E5%83%8F.jpg", license: "https://creativecommons.org/licenses/by-sa/4.0" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Zu Chongzhi”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Zu_Chongzhi/" },
      { title: "“Zu Chongzhi”, Wikipedia", link: "https://en.wikipedia.org/wiki/Zu_Chongzhi" }
    ]
  },

  "euclid": {
    name: ["Euclid","Euclid (Ơ-clít)","Euclides"],
    dates: ["Lived around 300 BC · Alexandria, Egypt","Sống khoảng năm 300 TCN · Alexandria, Ai Cập","Vivió hacia 300 a. C. · Alejandría, Egipto"],
    life: [
      ["Euclid worked in Alexandria. Very little is known about his life, and most of it was written down many centuries later. People call him “the father of geometry”.",
       "Euclid làm việc ở Alexandria. Người ta biết rất ít về cuộc đời ông, và phần lớn được ghi lại nhiều thế kỷ sau. Ông được gọi là “cha đẻ của hình học”.",
       "Euclides trabajó en Alejandría. Se sabe muy poco de su vida, y casi todo se escribió muchos siglos después. Lo llaman “el padre de la geometría”."]
    ],
    works: [
      ["**The Elements.** It starts with a few simple facts and proves everything else step by step. People studied geometry with it for more than 2,000 years.",
       "**Cơ sở (Elements).** Sách bắt đầu từ vài điều đơn giản rồi chứng minh mọi thứ khác từng bước một. Người ta học hình học theo sách này hơn 2.000 năm.",
       "**Los Elementos.** Empieza con unos pocos hechos simples y demuestra lo demás paso a paso. Se estudió geometría con él durante más de 2000 años."]
    ],
    note: ["A later writer says that King Ptolemy asked for a shorter way to learn. Euclid answered that there is no royal road to geometry.",
      "Một tác giả đời sau kể rằng vua Ptolemy hỏi có cách nào học nhanh hơn không. Euclid đáp: không có con đường hoàng gia nào đến với hình học.",
      "Un autor posterior cuenta que el rey Ptolomeo pidió un camino más corto. Euclides contestó que no hay camino real hacia la geometría."],
    portrait: { file: "euclid-portrait.webp", size: [800, 1082],
      alt: ["Painting: Euclid","Tranh vẽ: Euclid (Ơ-clít)","Pintura: Euclides"],
      caption: ["“Euclid”, painted by Jusepe de Ribera in the 1600s. The artist imagined his face.",
        "“Euclid”, tranh của Jusepe de Ribera, thế kỷ 17. Gương mặt là do họa sĩ tưởng tượng.",
        "“Euclides”, de José de Ribera, siglo XVII. El artista imaginó su rostro."],
      credit: "Jusepe de Ribera · Public domain", link: "https://commons.wikimedia.org/wiki/File:Italian_-_Euclid_-_Google_Art_Project.jpg" },
    work: { file: "euclid-work.webp", size: [800, 488],
      alt: ["Picture of an old page: Euclid","Ảnh một trang sách cổ: Euclid (Ơ-clít)","Imagen de una página antigua: Euclides"],
      caption: ["A very old piece of papyrus with part of the Elements, found in Egypt.",
        "Một mảnh giấy cói rất cổ chép một phần bộ Cơ sở, tìm thấy ở Ai Cập.",
        "Un trozo de papiro muy antiguo con parte de los Elementos, hallado en Egipto."],
      credit: "Euclid · Public domain", link: "https://commons.wikimedia.org/wiki/File:P._Oxy._I_29.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Euclid”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/" },
      { title: "“Euclid”, Wikipedia", link: "https://en.wikipedia.org/wiki/Euclid" }
    ]
  },

  "apollonius": {
    name: ["Apollonius of Perga","Apollonius xứ Perga","Apolonio de Perga"],
    dates: ["About 240 BC – 190 BC · Perga (now in Turkey)","Khoảng 240 – 190 TCN · Perga (nay thuộc Thổ Nhĩ Kỳ)","Hacia 240 a. C. – 190 a. C. · Perga (hoy en Turquía)"],
    life: [
      ["Apollonius was known as “The Great Geometer”. Little is known about his life, but his books shaped mathematics for centuries.",
       "Apollonius được gọi là “Nhà hình học vĩ đại”. Người ta biết rất ít về đời ông, nhưng sách của ông ảnh hưởng đến toán học suốt nhiều thế kỷ.",
       "A Apolonio lo llamaban “El gran geómetra”. Se sabe poco de su vida, pero sus libros marcaron las matemáticas durante siglos."]
    ],
    works: [
      ["**Conics.** Eight books about the curves you get when you slice a cone. He gave them the names we still use: ellipse, parabola and hyperbola.",
       "**Conics (Đường conic).** Tám quyển sách về các đường cong tạo ra khi cắt một hình nón. Ông đặt những cái tên ta vẫn dùng: elip, parabol và hypebol.",
       "**Cónicas.** Ocho libros sobre las curvas que salen al cortar un cono. Les dio los nombres que aún usamos: elipse, parábola e hipérbola."]
    ],
    note: ["Only the first four books survive in Greek. Books five to seven survive because they were translated into Arabic.",
      "Chỉ bốn quyển đầu còn bản tiếng Hy Lạp. Quyển năm đến bảy còn lại nhờ bản dịch tiếng Ả Rập.",
      "Solo los cuatro primeros libros se conservan en griego. Del quinto al séptimo se conservan gracias a su traducción al árabe."],
    portrait: { file: "apollonius-portrait.webp", size: [662, 552],
      alt: ["Picture of an old page: Apollonius of Perga","Ảnh một trang sách cổ: Apollonius xứ Perga","Imagen de una página antigua: Apolonio de Perga"],
      caption: ["A drawing from Edmond Halley’s edition of Conics, 1710.",
        "Hình vẽ trong bản Conics do Edmond Halley xuất bản năm 1710.",
        "Dibujo de la edición de las Cónicas de Edmond Halley, 1710."],
      credit: "Edmond Halley · Public domain", link: "https://commons.wikimedia.org/wiki/File:Apollonius-Halley-XII.png" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Apollonius of Perga”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Apollonius/" },
      { title: "“Apollonius of Perga”, Wikipedia", link: "https://en.wikipedia.org/wiki/Apollonius_of_Perga" }
    ]
  },

  "al-tusi": {
    name: ["Nasir al-Din al-Tusi","Nasir al-Din al-Tusi","Nasir al-Din al-Tusi"],
    dates: ["1201 – 1274 · Tus, Persia (now Iran)","1201 – 1274 · Tus, Ba Tư (nay là Iran)","1201 – 1274 · Tus, Persia (hoy Irán)"],
    life: [
      ["Al-Tusi was born in Tus, and his name comes from that town. He was working in the mountain castle of Alamut when the Mongols captured it in 1256. Their leader Hulegu then took him into his service.",
       "Al-Tusi sinh ở thành Tus, và tên ông lấy từ thành này. Ông đang làm việc trong lâu đài Alamut trên núi khi quân Mông Cổ chiếm nơi đây năm 1256. Sau đó thủ lĩnh Hulegu nhận ông vào làm việc cho mình.",
       "Al-Tusi nació en Tus, y de allí viene su nombre. Trabajaba en el castillo de Alamut, en las montañas, cuando los mongoles lo tomaron en 1256. Su jefe, Hulegu, lo puso entonces a su servicio."]
    ],
    works: [
      ["**The Tusi couple.** A small circle rolls inside a circle twice as big. A point on the small circle moves back and forth in a straight line.",
       "**Cặp Tusi.** Một hình tròn nhỏ lăn bên trong hình tròn lớn gấp đôi. Một điểm trên hình tròn nhỏ sẽ chạy qua lại theo đường thẳng.",
       "**El par de Tusi.** Un círculo pequeño rueda dentro de otro el doble de grande. Un punto del pequeño va y viene en línea recta."]
    ],
    note: ["He wrote about many subjects, from mathematics and astronomy to medicine and philosophy.",
      "Ông viết về rất nhiều lĩnh vực, từ toán học, thiên văn đến y học và triết học.",
      "Escribió sobre muchos temas, desde matemáticas y astronomía hasta medicina y filosofía."],
    portrait: { file: "al-tusi-portrait.webp", size: [800, 1055],
      alt: ["Postage stamp with a portrait: Nasir al-Din al-Tusi","Con tem có chân dung: Nasir al-Din al-Tusi","Sello con un retrato: Nasir al-Din al-Tusi"],
      caption: ["A stamp from Iran, 1976. The artist imagined his face.",
        "Con tem của Iran, năm 1976. Gương mặt là do họa sĩ tưởng tượng.",
        "Un sello de Irán, de 1976. El artista imaginó su rostro."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Nasir_al-Din_Tusi.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Nasir al-Din al-Tusi”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Tusi_Nasir/" },
      { title: "“Nasir al-Din al-Tusi”, Wikipedia", link: "https://en.wikipedia.org/wiki/Nasir_al-Din_al-Tusi" }
    ]
  },

  "fibonacci": {
    name: ["Fibonacci (Leonardo of Pisa)","Fibonacci (Leonardo xứ Pisa)","Fibonacci (Leonardo de Pisa)"],
    dates: ["About 1170 – 1250 · Pisa, Italy","Khoảng 1170 – 1250 · Pisa, Ý","Hacia 1170 – 1250 · Pisa, Italia"],
    life: [
      ["Leonardo’s father worked for the merchants of Pisa in Bugia, a port in today’s Algeria. He called his son there while Leonardo was still a child. There the boy learned to calculate with the ten digits that came from India.",
       "Cha của Leonardo làm việc cho các thương nhân Pisa ở Bugia, một cảng nay thuộc Algeria. Ông gọi con sang đó khi Leonardo còn nhỏ. Tại đây, cậu bé học tính toán bằng mười chữ số đến từ Ấn Độ.",
       "El padre de Leonardo trabajaba para los mercaderes de Pisa en Bugía, un puerto de la actual Argelia. Llamó allí a su hijo cuando era niño. Allí aprendió a calcular con las diez cifras que venían de la India."]
    ],
    works: [
      ["**Liber Abaci (1202).** The book that helped bring the digits 0 to 9 to Europe.",
       "**Liber Abaci (1202).** Cuốn sách góp phần đưa các chữ số từ 0 đến 9 vào châu Âu.",
       "**Liber Abaci (1202).** El libro que ayudó a llevar las cifras del 0 al 9 a Europa."],
      ["**Fibonacci numbers.** 1, 1, 2, 3, 5, 8, 13... Each number is the sum of the two before it.",
       "**Dãy Fibonacci.** 1, 1, 2, 3, 5, 8, 13... Mỗi số bằng tổng hai số đứng trước.",
       "**Los números de Fibonacci.** 1, 1, 2, 3, 5, 8, 13... Cada número es la suma de los dos anteriores."]
    ],
    note: ["“Fibonacci” is a nickname that means “son of Bonacci”. It was used mostly after his time.",
      "“Fibonacci” là biệt danh, nghĩa là “con của Bonacci”. Tên này chủ yếu được dùng sau thời ông.",
      "“Fibonacci” es un apodo que significa “hijo de Bonacci”. Se usó sobre todo después de su época."],
    portrait: { file: "fibonacci-portrait.webp", size: [800, 1067],
      alt: ["Statue: Fibonacci (Leonardo of Pisa)","Tượng: Fibonacci (Leonardo xứ Pisa)","Estatua: Fibonacci (Leonardo de Pisa)"],
      caption: ["Statue in Pisa by Giovanni Paganucci, finished in 1863.",
        "Tượng ở Pisa của Giovanni Paganucci, hoàn thành năm 1863.",
        "Estatua en Pisa, de Giovanni Paganucci, terminada en 1863."],
      credit: "Taty2007 · CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:Leonardo_Fibonacci.JPG", license: "https://creativecommons.org/licenses/by-sa/4.0" },
    work: { file: "fibonacci-work.webp", size: [720, 1100],
      alt: ["Picture of an old page: Fibonacci (Leonardo of Pisa)","Ảnh một trang sách cổ: Fibonacci (Leonardo xứ Pisa)","Imagen de una página antigua: Fibonacci (Leonardo de Pisa)"],
      caption: ["A page of Liber Abaci. The list in the box on the right shows the Fibonacci numbers.",
        "Một trang Liber Abaci. Danh sách trong khung bên phải là dãy Fibonacci.",
        "Una página de Liber Abaci. La lista del recuadro de la derecha son los números de Fibonacci."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Liber_abbaci_magliab_f124r.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Fibonacci (Leonardo of Pisa)”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/" },
      { title: "“Fibonacci”, Wikipedia", link: "https://en.wikipedia.org/wiki/Fibonacci" }
    ]
  },

  "al-khwarizmi": {
    name: ["Al-Khwarizmi","Al-Khwarizmi","Al-Juarismi"],
    dates: ["About 780 – 850 · Baghdad (now in Iraq)","Khoảng 780 – 850 · Baghdad (nay thuộc Iraq)","Hacia 780 – 850 · Bagdad (hoy en Irak)"],
    life: [
      ["Al-Khwarizmi worked at the House of Wisdom in Baghdad. Scholars there translated Greek books on science and wrote new ones about algebra, geometry and the sky.",
       "Al-Khwarizmi làm việc ở Ngôi nhà Thông thái tại Baghdad. Các học giả ở đó dịch sách khoa học Hy Lạp và viết sách mới về đại số, hình học và bầu trời.",
       "Al-Juarismi trabajaba en la Casa de la Sabiduría de Bagdad. Allí los sabios traducían libros griegos de ciencia y escribían otros nuevos sobre álgebra, geometría y el cielo."]
    ],
    works: [
      ["**Al-Jabr.** The first book to solve linear and quadratic equations in an orderly way. The word “algebra” comes from its title.",
       "**Al-Jabr.** Cuốn sách đầu tiên giải phương trình bậc nhất và bậc hai một cách có hệ thống. Từ “algebra” (đại số) lấy từ tên sách.",
       "**Al-Jabr.** El primer libro que resolvió ecuaciones lineales y cuadráticas de forma ordenada. De su título viene la palabra “álgebra”."]
    ],
    note: ["The word “algorithm” comes from his name.",
      "Từ “algorithm” (thuật toán) lấy từ tên ông.",
      "La palabra “algoritmo” viene de su nombre."],
    portrait: { file: "al-khwarizmi-portrait.webp", size: [596, 794],
      alt: ["Statue: Al-Khwarizmi","Tượng: Al-Khwarizmi","Estatua: Al-Juarismi"],
      caption: ["A modern statue in Madrid, Spain.",
        "Bức tượng hiện đại ở Madrid, Tây Ban Nha.",
        "Una estatua moderna en Madrid, España."],
      credit: "Zarateman · CC0", link: "https://commons.wikimedia.org/wiki/File:Madrid_-_Ciudad_Universitaria,_Monumento_a_Muhammad_al-Juarismi_(cropped).jpg" },
    work: { file: "al-khwarizmi-work.webp", size: [240, 380],
      alt: ["Picture of an old page: Al-Khwarizmi","Ảnh một trang sách cổ: Al-Khwarizmi","Imagen de una página antigua: Al-Juarismi"],
      caption: ["A page of his book on algebra.",
        "Một trang trong cuốn sách đại số của ông.",
        "Una página de su libro de álgebra."],
      credit: "Muḥammad ibn Musa al-Khwarizmi · Public domain", link: "https://commons.wikimedia.org/wiki/File:Image-Al-Kit%C4%81b_al-mu%E1%B8%ABta%E1%B9%A3ar_f%C4%AB_%E1%B8%A5is%C4%81b_al-%C4%9Fabr_wa-l-muq%C4%81bala.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Al-Khwarizmi”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/" },
      { title: "“Al-Khwarizmi”, Wikipedia", link: "https://en.wikipedia.org/wiki/Al-Khwarizmi" }
    ]
  },

  "yang-hui": {
    name: ["Yang Hui","Dương Huy","Yang Hui"],
    dates: ["About 1238 – 1298 · Qiantang (now Hangzhou), China","Khoảng 1238 – 1298 · Tiền Đường (nay là Hàng Châu), Trung Quốc","Hacia 1238 – 1298 · Qiantang (hoy Hangzhou), China"],
    life: [
      ["Little is known about the life of Yang Hui. He was probably a teacher with a group of young students around him, and he wrote several excellent math books.",
       "Người ta biết rất ít về đời Dương Huy. Có lẽ ông là một thầy giáo có nhóm học trò trẻ bên mình, và ông đã viết nhiều cuốn sách toán xuất sắc.",
       "Se sabe poco de la vida de Yang Hui. Probablemente fue un maestro rodeado de jóvenes alumnos, y escribió varios libros excelentes de matemáticas."]
    ],
    works: [
      ["**The number triangle.** In a book of 1261 he explained the triangle where each number is the sum of the two above it.",
       "**Tam giác số.** Trong cuốn sách năm 1261, ông trình bày tam giác mà mỗi số bằng tổng hai số phía trên.",
       "**El triángulo de números.** En un libro de 1261 explicó el triángulo donde cada número es la suma de los dos de arriba."],
      ["**Magic squares.** He made squares and circles of numbers whose lines all have the same sum.",
       "**Hình vuông ma thuật.** Ông tạo ra các hình vuông và vòng tròn số có tổng mọi hàng bằng nhau.",
       "**Cuadrados mágicos.** Hizo cuadrados y círculos de números cuyas líneas suman lo mismo."]
    ],
    note: ["Yang Hui said that he learned the triangle from the work of Jia Xian, who lived before him. In many countries it is called Pascal’s triangle.",
      "Dương Huy nói ông học tam giác này từ sách của Giả Hiến, người sống trước ông. Ở nhiều nước, nó được gọi là tam giác Pascal.",
      "Yang Hui dijo que aprendió el triángulo de la obra de Jia Xian, que vivió antes que él. En muchos países se llama triángulo de Pascal."],
    portrait: { file: "yang-hui-portrait.webp", size: [704, 1095],
      alt: ["Picture of an old page: Yang Hui","Ảnh một trang sách cổ: Dương Huy","Imagen de una página antigua: Yang Hui"],
      caption: ["The triangle in a Chinese book of 1303 by Zhu Shijie.",
        "Tam giác số trong sách của Chu Thế Kiệt, năm 1303.",
        "El triángulo en un libro chino de 1303, de Zhu Shijie."],
      credit: "Yáng Huī · Public domain", link: "https://commons.wikimedia.org/wiki/File:Yanghui_triangle.gif" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Yang Hui”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Yang_Hui/" },
      { title: "“Yang Hui”, Wikipedia", link: "https://en.wikipedia.org/wiki/Yang_Hui" }
    ]
  },

  "al-biruni": {
    name: ["Al-Biruni","Al-Biruni","Al-Biruni"],
    dates: ["973 – about 1050 · Kath, Khwarazm (now in Uzbekistan)","973 – khoảng 1050 · Kath, Khwarazm (nay thuộc Uzbekistan)","973 – hacia 1050 · Kath, Corasmia (hoy en Uzbekistán)"],
    life: [
      ["Al-Biruni lived in Kath until he was about 25, when war forced him to leave. From 1017 he worked for the ruler Mahmud in Ghazni. Mahmud’s wars took him to India, and he studied its people, languages and science.",
       "Al-Biruni sống ở Kath đến khoảng 25 tuổi thì phải ra đi vì chiến tranh. Từ năm 1017, ông làm việc cho vua Mahmud ở Ghazni. Các cuộc chiến của Mahmud đưa ông đến Ấn Độ, nơi ông tìm hiểu con người, ngôn ngữ và khoa học.",
       "Al-Biruni vivió en Kath hasta los 25 años, cuando la guerra lo obligó a irse. Desde 1017 trabajó para el rey Mahmud en Gazni. Las guerras de Mahmud lo llevaron a la India, donde estudió a su gente, sus lenguas y su ciencia."]
    ],
    works: [
      ["**The size of the Earth.** He found a way to measure it with one mountain and one angle.",
       "**Kích thước Trái Đất.** Ông tìm ra cách đo Trái Đất chỉ với một ngọn núi và một góc.",
       "**El tamaño de la Tierra.** Encontró una forma de medirla con una montaña y un ángulo."]
    ],
    note: ["He also wrote about history, calendars and medicine. Some people call him the first anthropologist.",
      "Ông còn viết về lịch sử, lịch pháp và y học. Có người gọi ông là nhà nhân học đầu tiên.",
      "También escribió sobre historia, calendarios y medicina. Algunos lo llaman el primer antropólogo."],
    portrait: { file: "al-biruni-portrait.webp", size: [547, 637],
      alt: ["Drawing: Al-Biruni","Hình vẽ: Al-Biruni","Dibujo: Al-Biruni"],
      caption: ["A modern drawing. The artist imagined his face.",
        "Tranh vẽ hiện đại. Gương mặt là do họa sĩ tưởng tượng.",
        "Un dibujo moderno. El artista imaginó su rostro."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Ab%C5%AB_Al-Ray%E1%B8%A5%C4%81n_Al-B%C4%ABr%C5%ABn%C4%AB,_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png" },
    work: { file: "al-biruni-work.webp", size: [800, 563],
      alt: ["Picture of an old page: Al-Biruni","Ảnh một trang sách cổ: Al-Biruni","Imagen de una página antigua: Al-Biruni"],
      caption: ["Al-Biruni’s drawing of the phases of the moon.",
        "Hình vẽ các pha của Mặt Trăng của al-Biruni.",
        "Dibujo de al-Biruni de las fases de la Luna."],
      credit: "Al-Biruni · Public domain", link: "https://commons.wikimedia.org/wiki/File:Lunar_phases_al-Biruni.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Al-Biruni”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Biruni/" },
      { title: "“Al-Biruni”, Wikipedia", link: "https://en.wikipedia.org/wiki/Al-Biruni" }
    ]
  },

  "ibn-al-haytham": {
    name: ["Ibn al-Haytham (Alhazen)","Ibn al-Haytham (Alhazen)","Ibn al-Haytham (Alhacén)"],
    dates: ["About 965 – 1040 · Basra (now in Iraq) and Cairo","Khoảng 965 – 1040 · Basra (nay thuộc Iraq) và Cairo","Hacia 965 – 1040 · Basora (hoy en Irak) y El Cairo"],
    life: [
      ["Ibn al-Haytham grew up in Basra and decided to give his life to science. Later he lived in Cairo. He is often called the father of modern optics, the science of light.",
       "Ibn al-Haytham lớn lên ở Basra và quyết định dành cả đời cho khoa học. Về sau ông sống ở Cairo. Ông thường được gọi là cha đẻ của quang học hiện đại, ngành khoa học về ánh sáng.",
       "Ibn al-Haytham creció en Basora y decidió dedicar su vida a la ciencia. Después vivió en El Cairo. A menudo lo llaman el padre de la óptica moderna, la ciencia de la luz."]
    ],
    works: [
      ["**Book of Optics.** He showed that we see because light enters our eyes, not because rays come out of them.",
       "**Sách Quang học.** Ông chỉ ra rằng ta nhìn thấy vì ánh sáng đi vào mắt, chứ không phải tia sáng phát ra từ mắt.",
       "**Libro de óptica.** Mostró que vemos porque la luz entra en los ojos, no porque salgan rayos de ellos."]
    ],
    note: ["The book was translated into Latin. Galileo, Kepler and Descartes all mentioned his work.",
      "Sách được dịch sang tiếng Latinh. Galileo, Kepler và Descartes đều nhắc đến công trình của ông.",
      "El libro se tradujo al latín. Galileo, Kepler y Descartes citaron su trabajo."],
    portrait: { file: "ibn-al-haytham-portrait.webp", size: [710, 939],
      alt: ["Black and white engraving: Ibn al-Haytham (Alhazen)","Tranh khắc đen trắng: Ibn al-Haytham (Alhazen)","Grabado en blanco y negro: Ibn al-Haytham (Alhacén)"],
      caption: ["From the first page of a book by Johannes Hevelius, 1647. The artist imagined his face.",
        "Trích từ trang đầu cuốn sách của Johannes Hevelius, năm 1647. Gương mặt là do họa sĩ tưởng tượng.",
        "De la primera página de un libro de Johannes Hevelius, 1647. El artista imaginó su rostro."],
      credit: "Adolph Boÿ, engraved by Jeremias Falck · Public domain", link: "https://commons.wikimedia.org/wiki/File:Ibn_al-Haytham_crop.jpg" },
    work: { file: "ibn-al-haytham-work.webp", size: [800, 880],
      alt: ["Picture of an old page: Ibn al-Haytham (Alhazen)","Ảnh một trang sách cổ: Ibn al-Haytham (Alhazen)","Imagen de una página antigua: Ibn al-Haytham (Alhacén)"],
      caption: ["Picture from the Latin edition of his Book of Optics.",
        "Hình trong bản tiếng Latinh cuốn Sách Quang học của ông.",
        "Imagen de la edición en latín de su Libro de óptica."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Thesaurus_opticus_Titelblatt.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Ibn al-Haytham (Alhazen)”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Haytham/" },
      { title: "“Ibn al-Haytham”, Wikipedia", link: "https://en.wikipedia.org/wiki/Ibn_al-Haytham" }
    ]
  },

  "bhaskara": {
    name: ["Bhaskara II","Bhaskara II","Bhaskara II"],
    dates: ["1114 – 1185 · India","1114 – 1185 · Ấn Độ","1114 – 1185 · India"],
    life: [
      ["Bhaskara was the head of the observatory in Ujjain, the most important center of mathematics in India at that time. Brahmagupta had worked there long before him. People also call him Bhaskaracharya, “Bhaskara the Teacher”.",
       "Bhaskara đứng đầu đài thiên văn ở Ujjain, trung tâm toán học quan trọng nhất Ấn Độ thời đó. Brahmagupta từng làm việc ở đây trước ông rất lâu. Người ta còn gọi ông là Bhaskaracharya, nghĩa là “Thầy Bhaskara”.",
       "Bhaskara dirigió el observatorio de Ujjain, el centro de matemáticas más importante de la India en su época. Brahmagupta había trabajado allí mucho antes. También lo llaman Bhaskaracharya, “Bhaskara el maestro”."]
    ],
    works: [
      ["**Lilavati.** A book of arithmetic and geometry full of story problems. Its name means “The Beautiful”.",
       "**Lilavati.** Cuốn sách số học và hình học đầy những bài toán kể chuyện. Tên sách nghĩa là “Người đẹp”.",
       "**Lilavati.** Un libro de aritmética y geometría lleno de problemas con historias. Su nombre significa “La hermosa”."],
      ["**Bijaganita.** A book about algebra.",
       "**Bijaganita.** Cuốn sách về đại số.",
       "**Bijaganita.** Un libro de álgebra."]
    ],
    note: ["A stone text in a temple, probably ordered by his grandson, names several generations of his family.",
      "Một tấm bia đá trong đền, có lẽ do cháu nội ông dựng, ghi tên nhiều đời trong gia đình ông.",
      "Una inscripción en un templo, quizá encargada por su nieto, nombra a varias generaciones de su familia."],
    portrait: { file: "bhaskara-portrait.webp", size: [800, 472],
      alt: ["Picture of an old page: Bhaskara II","Ảnh một trang sách cổ: Bhaskara II","Imagen de una página antigua: Bhaskara II"],
      caption: ["A leaf from an old copy of Lilavati, with a right triangle.",
        "Một tờ trong bản chép cổ của Lilavati, có hình tam giác vuông.",
        "Una hoja de una copia antigua de Lilavati, con un triángulo rectángulo."],
      credit: "Wellcome Collection · CC BY 4.0", link: "https://commons.wikimedia.org/wiki/File:MS_OR_Indic_beta_229,_Lilavati_by_Bhaskara_Wellcome_L0031247.jpg", license: "https://creativecommons.org/licenses/by/4.0" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Bhaskara II”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Bhaskara_II/" },
      { title: "“Bhāskara II”, Wikipedia", link: "https://en.wikipedia.org/wiki/Bh%C4%81skara_II" }
    ]
  },

  "qin-jiushao": {
    name: ["Qin Jiushao","Tần Cửu Thiều","Qin Jiushao"],
    dates: ["1202 – 1261 · Sichuan, China","1202 – 1261 · Tứ Xuyên, Trung Quốc","1202 – 1261 · Sichuan, China"],
    life: [
      ["At about 17, Qin Jiushao joined the army to help stop a rebellion. Later he became a commander and an official while the Mongols were attacking China. He was very talented, but people who knew him described him as violent and dangerous.",
       "Khoảng 17 tuổi, Tần Cửu Thiều vào quân đội dẹp loạn. Sau này ông làm chỉ huy rồi làm quan trong lúc quân Mông Cổ đánh Trung Quốc. Ông rất tài giỏi, nhưng người quen mô tả ông là hung dữ và nguy hiểm.",
       "Con unos 17 años, Qin Jiushao entró en el ejército para frenar una rebelión. Después fue comandante y funcionario mientras los mongoles atacaban China. Tenía mucho talento, pero quienes lo conocían lo describían como violento y peligroso."]
    ],
    works: [
      ["**Mathematical Treatise in Nine Sections (1247).** It gives a general way to find a number from its remainders. Today we call it the Chinese remainder theorem.",
       "**Số thư cửu chương (1247).** Sách đưa ra cách tổng quát để tìm một số khi biết các số dư. Ngày nay gọi là định lý số dư Trung Hoa.",
       "**Tratado matemático en nueve secciones (1247).** Da un método general para hallar un número a partir de sus restos. Hoy se llama teorema chino del resto."]
    ],
    note: ["The book also explains how to measure rain and snow with containers.",
      "Sách còn chỉ cách đo lượng mưa và tuyết bằng vật chứa.",
      "El libro también explica cómo medir la lluvia y la nieve con recipientes."],
    portrait: { file: "qin-jiushao-portrait.webp", size: [800, 515],
      alt: ["Picture of an old page: Qin Jiushao","Ảnh một trang sách cổ: Tần Cửu Thiều","Imagen de una página antigua: Qin Jiushao"],
      caption: ["A drawing from his book about solving equations.",
        "Hình vẽ về cách giải phương trình trong sách của ông.",
        "Un dibujo de su libro sobre cómo resolver ecuaciones."],
      credit: "Qin Jiushao 秦九韶 · Public domain", link: "https://commons.wikimedia.org/wiki/File:Third_order_equation-Shu-shu-jiu-zhang.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Qin Jiushao”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Qin_Jiushao/" },
      { title: "“Qin Jiushao”, Wikipedia", link: "https://en.wikipedia.org/wiki/Qin_Jiushao" }
    ]
  },

  "omar-khayyam": {
    name: ["Omar Khayyam","Omar Khayyam","Omar Jayam"],
    dates: ["1048 – 1131 · Nishapur, Persia (now Iran)","1048 – 1131 · Nishapur, Ba Tư (nay là Iran)","1048 – 1131 · Nishapur, Persia (hoy Irán)"],
    life: [
      ["Omar Khayyam was a poet, a mathematician and an astronomer. The Persian ruler Malik-Shah asked him to work on the calendar. When Malik-Shah died in 1092, the peaceful time for his work ended.",
       "Omar Khayyam là nhà thơ, nhà toán học và nhà thiên văn. Vua Ba Tư Malik-Shah giao cho ông việc làm lịch. Khi Malik-Shah mất năm 1092, quãng thời gian yên ổn để làm việc của ông cũng kết thúc.",
       "Omar Jayam fue poeta, matemático y astrónomo. El rey persa Malik-Shah le encargó trabajar en el calendario. Cuando Malik-Shah murió en 1092, terminó su época tranquila de trabajo."]
    ],
    works: [
      ["**Cubic equations.** He solved equations with x³ by drawing curves and finding where they cross.",
       "**Phương trình bậc ba.** Ông giải phương trình có x³ bằng cách vẽ các đường cong và tìm chỗ chúng cắt nhau.",
       "**Ecuaciones cúbicas.** Resolvía ecuaciones con x³ dibujando curvas y buscando dónde se cortan."],
      ["**The length of a year.** He measured it as 365.24219858156 days, which is extremely close.",
       "**Độ dài một năm.** Ông đo được 365,24219858156 ngày, cực kỳ gần đúng.",
       "**La duración del año.** Midió 365.24219858156 días, un valor muy cercano."]
    ],
    note: ["Many people know him for the short poems called the Rubaiyat.",
      "Nhiều người biết đến ông nhờ những bài thơ ngắn gọi là Rubaiyat.",
      "Muchos lo conocen por sus poemas cortos, los Rubaiyat."],
    portrait: { file: "omar-khayyam-portrait.webp", size: [800, 947],
      alt: ["Statue: Omar Khayyam","Tượng: Omar Khayyam","Estatua: Omar Jayam"],
      caption: ["A modern statue of Omar Khayyam.",
        "Một bức tượng hiện đại của Omar Khayyam.",
        "Una estatua moderna de Omar Jayam."],
      credit: "Alireza Javaheri · CC BY 3.0", link: "https://commons.wikimedia.org/wiki/File:Hakim_Omar_Khayam_-_panoramio.jpg", license: "https://creativecommons.org/licenses/by/3.0" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Omar Khayyam”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Khayyam/" },
      { title: "“Omar Khayyam”, Wikipedia", link: "https://en.wikipedia.org/wiki/Omar_Khayyam" }
    ]
  },

  "oresme": {
    name: ["Nicole Oresme","Nicole Oresme","Nicole Oresme"],
    dates: ["About 1323 – 1382 · France","Khoảng 1323 – 1382 · Pháp","Hacia 1323 – 1382 · Francia"],
    life: [
      ["Oresme studied and taught at the College of Navarre in Paris. He became a friend and adviser of the future King Charles V. Late in life he was the Bishop of Lisieux.",
       "Oresme học và dạy ở trường Navarre tại Paris. Ông là bạn và cố vấn của vị vua tương lai Charles V. Cuối đời, ông làm giám mục Lisieux.",
       "Oresme estudió y enseñó en el Colegio de Navarra, en París. Fue amigo y consejero del futuro rey Carlos V. Al final de su vida fue obispo de Lisieux."]
    ],
    works: [
      ["**Pictures of change.** He drew how something changes, such as speed over time, long before the graphs of Descartes.",
       "**Vẽ sự thay đổi.** Ông vẽ hình cho thấy một thứ thay đổi ra sao, như tốc độ theo thời gian, rất lâu trước đồ thị của Descartes.",
       "**Dibujar el cambio.** Dibujó cómo cambia algo, como la velocidad con el tiempo, mucho antes de las gráficas de Descartes."],
      ["**Fraction exponents.** He was the first person to use them.",
       "**Số mũ phân số.** Ông là người đầu tiên dùng loại số mũ này.",
       "**Exponentes fraccionarios.** Fue el primero en usarlos."]
    ],
    note: ["He translated books by Aristotle from Latin into French so that more people could read them.",
      "Ông dịch sách của Aristotle từ tiếng Latinh sang tiếng Pháp để nhiều người đọc được hơn.",
      "Tradujo libros de Aristóteles del latín al francés para que más gente pudiera leerlos."],
    portrait: { file: "oresme-portrait.webp", size: [800, 791],
      alt: ["Painting: Nicole Oresme","Tranh vẽ: Nicole Oresme","Pintura: Nicole Oresme"],
      caption: ["Oresme at his desk, painted in one of his own books in the 1300s.",
        "Oresme bên bàn làm việc, vẽ trong một cuốn sách của chính ông vào thế kỷ 14.",
        "Oresme en su mesa, pintado en uno de sus propios libros en el siglo XIV."],
      credit: "Nicole Oresme / Aristotle · Public domain", link: "https://commons.wikimedia.org/wiki/File:Oresme.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Nicole Oresme”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Oresme/" },
      { title: "“Nicole Oresme”, Wikipedia", link: "https://en.wikipedia.org/wiki/Nicole_Oresme" }
    ]
  },

  "madhava": {
    name: ["Madhava of Sangamagrama","Madhava xứ Sangamagrama","Madhava de Sangamagrama"],
    dates: ["About 1340 – 1425 · Kerala, India","Khoảng 1340 – 1425 · Kerala, Ấn Độ","Hacia 1340 – 1425 · Kerala, India"],
    life: [
      ["Madhava started a school of mathematics and astronomy in Kerala, in the south of India. All his books on mathematics are lost. We know his ideas because later teachers in Kerala wrote them down and gave him credit.",
       "Madhava mở ra trường phái toán học và thiên văn ở Kerala, miền nam Ấn Độ. Mọi cuốn sách toán của ông đều đã thất lạc. Ta biết ý tưởng của ông nhờ các thầy giáo Kerala đời sau ghi lại và nhắc tên ông.",
       "Madhava fundó una escuela de matemáticas y astronomía en Kerala, en el sur de la India. Todos sus libros de matemáticas se perdieron. Conocemos sus ideas porque maestros posteriores de Kerala las escribieron y lo nombraron."]
    ],
    works: [
      ["**Endless sums.** He found sums that never stop and give sines, cosines and π, long before mathematicians in Europe.",
       "**Tổng vô hạn.** Ông tìm ra những tổng kéo dài mãi, cho giá trị sin, cos và π, rất lâu trước các nhà toán học châu Âu.",
       "**Sumas infinitas.** Halló sumas que nunca terminan y que dan senos, cosenos y π, mucho antes que los matemáticos de Europa."],
      ["**A value for π.** He had 11 correct decimal places.",
       "**Giá trị của π.** Ông tính đúng 11 chữ số thập phân.",
       "**Un valor de π.** Tenía 11 decimales correctos."]
    ],
    note: ["Some of his texts about astronomy still exist.",
      "Một số tác phẩm thiên văn của ông vẫn còn.",
      "Algunos de sus textos de astronomía todavía existen."],
    portrait: { file: "madhava-portrait.webp", size: [800, 259],
      alt: ["Picture of an old page: Madhava of Sangamagrama","Ảnh một trang sách cổ: Madhava xứ Sangamagrama","Imagen de una página antigua: Madhava de Sangamagrama"],
      caption: ["Palm-leaf pages of Yuktibhasa, a later Kerala book that explains these ideas.",
        "Các trang lá cọ của Yuktibhasa, cuốn sách Kerala đời sau giải thích những ý tưởng này.",
        "Hojas de palma del Yuktibhasa, un libro posterior de Kerala que explica estas ideas."],
      credit: "Jyesthadeva · Public domain", link: "https://commons.wikimedia.org/wiki/File:Pages_from_Yuktibhasa.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Madhava of Sangamagrama”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Madhava/" },
      { title: "“Madhava of Sangamagrama”, Wikipedia", link: "https://en.wikipedia.org/wiki/Madhava_of_Sangamagrama" }
    ]
  },

  "al-kashi": {
    name: ["Jamshid al-Kashi","Jamshid al-Kashi","Jamshid al-Kashi"],
    dates: ["About 1380 – 1429 · Kashan, Persia (now Iran), and Samarkand","Khoảng 1380 – 1429 · Kashan, Ba Tư (nay là Iran), và Samarkand","Hacia 1380 – 1429 · Kashan, Persia (hoy Irán), y Samarcanda"],
    life: [
      ["Al-Kashi was born in Kashan, near the desert. He later worked in Samarkand for Ulugh Beg, a ruler who loved mathematics. Letters he wrote to his father still exist, and they tell us about the scientists and the building of the great observatory there.",
       "Al-Kashi sinh ở Kashan, gần sa mạc. Về sau ông làm việc ở Samarkand cho Ulugh Beg, vị vua yêu toán học. Những lá thư ông viết cho cha vẫn còn, kể về các nhà khoa học và việc xây đài thiên văn lớn ở đó.",
       "Al-Kashi nació en Kashan, cerca del desierto. Después trabajó en Samarcanda para Ulugh Beg, un gobernante que amaba las matemáticas. Se conservan cartas que escribió a su padre; hablan de los científicos y de la construcción del gran observatorio."]
    ],
    works: [
      ["**π to 16 places.** He calculated π to 16 decimal places, a record for his time.",
       "**Số π với 16 chữ số.** Ông tính π đến 16 chữ số thập phân, kỷ lục của thời đó.",
       "**π con 16 cifras.** Calculó π con 16 decimales, un récord en su época."],
      ["**The Key to Arithmetic.** A big textbook for students, builders and merchants, with decimal fractions.",
       "**Chìa khóa số học.** Cuốn sách giáo khoa lớn cho học trò, thợ xây và nhà buôn, có dùng số thập phân.",
       "**La llave de la aritmética.** Un gran libro de texto para estudiantes, constructores y mercaderes, con fracciones decimales."]
    ],
    note: ["He used decimal fractions before Simon Stevin made them popular in Europe.",
      "Ông dùng số thập phân trước khi Simon Stevin phổ biến chúng ở châu Âu.",
      "Usó fracciones decimales antes de que Simon Stevin las popularizara en Europa."],
    portrait: { file: "al-kashi-portrait.webp", size: [800, 620],
      alt: ["Picture of an old page: Jamshid al-Kashi","Ảnh một trang sách cổ: Jamshid al-Kashi","Imagen de una página antigua: Jamshid al-Kashi"],
      caption: ["The Key to Arithmetic, in a copy made in Iran in 1656.",
        "Chìa khóa số học, bản chép ở Iran năm 1656.",
        "La llave de la aritmética, en una copia hecha en Irán en 1656."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Jamshid_bin_Mas%27ud_bin_Mahmud_al-Tabib_al-Kashi,_known_as_Ghiyath_(d._1429);_Miftah_al-Hisab_signed_ibn_Muhammad_Mu%27min_Taj_al-Din_al-Shirazi,_Iran,_dated_31_May_1656.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Jamshid al-Kashi”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Kashi/" },
      { title: "“Jamshid al-Kashi”, Wikipedia", link: "https://en.wikipedia.org/wiki/Jamshid_al-Kashi" }
    ]
  },

  "regiomontanus": {
    name: ["Regiomontanus (Johannes Müller)","Regiomontanus (Johannes Müller)","Regiomontano (Johannes Müller)"],
    dates: ["1436 – 1476 · Königsberg in Bavaria, Germany","1436 – 1476 · Königsberg vùng Bavaria, Đức","1436 – 1476 · Königsberg de Baviera, Alemania"],
    life: [
      ["Johannes Müller worked with his teacher Peurbach in Vienna. In 1461, as Peurbach was dying, he asked Johannes to finish their book about the sky, and he did. He later worked in Italy, Hungary and Nuremberg, and died in Rome at 40.",
       "Johannes Müller làm việc cùng thầy Peurbach ở Vienna. Năm 1461, trước khi mất, thầy nhờ ông hoàn thành cuốn sách về bầu trời, và ông đã làm được. Sau này ông làm việc ở Ý, Hungary và Nuremberg, rồi mất ở Rome khi mới 40 tuổi.",
       "Johannes Müller trabajó con su maestro Peurbach en Viena. En 1461, antes de morir, Peurbach le pidió que terminara su libro sobre el cielo, y lo hizo. Después trabajó en Italia, Hungría y Núremberg, y murió en Roma a los 40 años."]
    ],
    works: [
      ["**Trigonometry.** He made important contributions to the study of triangles.",
       "**Lượng giác.** Ông có những đóng góp quan trọng cho việc nghiên cứu tam giác.",
       "**Trigonometría.** Hizo aportes importantes al estudio de los triángulos."],
      ["**Epitome of the Almagest.** A clear, shorter version of Ptolemy’s great book of astronomy.",
       "**Tóm lược Almagest.** Bản ngắn gọn, dễ hiểu của bộ sách thiên văn lớn của Ptolemy.",
       "**Epítome del Almagesto.** Una versión clara y más corta del gran libro de astronomía de Ptolomeo."]
    ],
    note: ["Königsberg means “king’s mountain”. In Latin that became “Regiomontanus”.",
      "Königsberg nghĩa là “núi của vua”. Dịch sang tiếng Latinh thành “Regiomontanus”.",
      "Königsberg significa “montaña del rey”. En latín quedó “Regiomontanus”."],
    portrait: { file: "regiomontanus-portrait.webp", size: [673, 1100],
      alt: ["Black and white engraving: Regiomontanus (Johannes Müller)","Tranh khắc đen trắng: Regiomontanus (Johannes Müller)","Grabado en blanco y negro: Regiomontano (Johannes Müller)"],
      caption: ["A portrait printed after his time.",
        "Bức chân dung in sau thời ông.",
        "Un retrato impreso después de su época."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Johannes_Regiomontanus.jpg" },
    work: { file: "regiomontanus-work.webp", size: [731, 452],
      alt: ["Picture of an old page: Regiomontanus (Johannes Müller)","Ảnh một trang sách cổ: Regiomontanus (Johannes Müller)","Imagen de una página antigua: Regiomontano (Johannes Müller)"],
      caption: ["Ptolemy and Regiomontanus in the Epitome, printed in 1496.",
        "Ptolemy và Regiomontanus trong cuốn Tóm lược, in năm 1496.",
        "Ptolomeo y Regiomontano en el Epítome, impreso en 1496."],
      credit: "Regiomontanus · Public domain", link: "https://commons.wikimedia.org/wiki/File:Regiomontanus_Epitome_of_the_Almagest_frontispiece.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Regiomontanus (Johannes Müller)”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Regiomontanus/" },
      { title: "“Regiomontanus”, Wikipedia", link: "https://en.wikipedia.org/wiki/Regiomontanus" }
    ]
  },

  "vu-huu": {
    name: ["Vũ Hữu","Vũ Hữu","Vũ Hữu"],
    dates: ["1437 – 1511 · Mộ Trạch village, Vietnam","1437 – 1511 · làng Mộ Trạch, Hải Dương (nay thuộc Hải Phòng)","1437 – 1511 · aldea de Mộ Trạch, Vietnam"],
    life: [
      ["Vũ Hữu came from Mộ Trạch, a village in the north of Vietnam. He passed the royal exam of 1463 and became a high official, including minister of finance, under King Lê Thánh Tông.",
       "Vũ Hữu quê ở làng Mộ Trạch. Ông đỗ Hoàng giáp năm 1463 và làm quan lớn dưới triều vua Lê Thánh Tông, từng giữ chức Thượng thư bộ Hộ.",
       "Vũ Hữu era de Mộ Trạch, una aldea del norte de Vietnam. Aprobó el examen real de 1463 y fue un alto funcionario, incluso ministro de hacienda, con el rey Lê Thánh Tông."]
    ],
    works: [
      ["**Math for building and land.** He is remembered for calculating exactly how many bricks a gate needs, and for ways to measure fields.",
       "**Toán xây dựng và đo ruộng.** Người đời nhớ ông nhờ tài tính đúng số gạch xây cổng thành và các phép đo ruộng đất.",
       "**Matemáticas para construir y medir.** Se le recuerda por calcular cuántos ladrillos necesita una puerta y por sus formas de medir campos."]
    ],
    note: ["People call him “Trạng Toán”, the math champion. Records do not agree about when he was born and died. The brick story is a tale told later.",
      "Người đời gọi ông là “Trạng Toán”. Các tài liệu ghi năm sinh và năm mất của ông không giống nhau. Chuyện tính gạch là giai thoại kể về sau.",
      "Lo llaman “Trạng Toán”, el campeón de matemáticas. Los documentos no coinciden en sus fechas. La historia de los ladrillos se contó más tarde."],
    sources: [
      { title: "“Vũ Hữu”, Wikipedia tiếng Việt", link: "https://vi.wikipedia.org/wiki/V%C5%A9_H%E1%BB%AFu" }
    ]
  },

  "pacioli": {
    name: ["Luca Pacioli","Luca Pacioli","Luca Pacioli"],
    dates: ["About 1447 – 1517 · Sansepolcro, Italy","Khoảng 1447 – 1517 · Sansepolcro, Ý","Hacia 1447 – 1517 · Sansepolcro, Italia"],
    life: [
      ["Luca Pacioli was a Franciscan friar who taught mathematics. In Milan he became a friend of Leonardo da Vinci, and the two left the city together after the French army came in 1499.",
       "Luca Pacioli là một tu sĩ dòng Phanxicô dạy toán. Ở Milan, ông kết bạn với Leonardo da Vinci, và hai người cùng rời thành phố sau khi quân Pháp đến năm 1499.",
       "Luca Pacioli fue un fraile franciscano que enseñaba matemáticas. En Milán se hizo amigo de Leonardo da Vinci, y los dos se fueron juntos después de que llegara el ejército francés en 1499."]
    ],
    works: [
      ["**Summa (1494).** A 600-page book with the arithmetic, algebra and geometry known at that time. Its part about business records made him “the father of accounting”.",
       "**Summa (1494).** Cuốn sách 600 trang về số học, đại số và hình học thời đó. Phần nói về sổ sách buôn bán khiến ông được gọi là “cha đẻ của kế toán”.",
       "**Summa (1494).** Un libro de 600 páginas con la aritmética, el álgebra y la geometría de su época. Su parte sobre las cuentas de los negocios lo hizo “el padre de la contabilidad”."],
      ["**Divina proportione.** A book about the golden ratio, with drawings by Leonardo da Vinci.",
       "**Divina proportione.** Sách về tỉ lệ vàng, có hình vẽ của Leonardo da Vinci.",
       "**Divina proportione.** Un libro sobre la proporción áurea, con dibujos de Leonardo da Vinci."]
    ],
    note: ["He did not claim that the ideas in Summa were new. His gift was to collect and explain.",
      "Phần lớn ý tưởng trong Summa không phải là mới. Cái tài của ông là sưu tập và giải thích.",
      "Casi ninguna idea de la Summa era nueva. Su talento era reunir y explicar."],
    portrait: { file: "pacioli-portrait.webp", size: [800, 667],
      alt: ["Painting: Luca Pacioli","Tranh vẽ: Luca Pacioli","Pintura: Luca Pacioli"],
      caption: ["Pacioli teaching geometry. Painting linked to Jacopo de’ Barbari.",
        "Pacioli đang dạy hình học. Tranh được cho là của Jacopo de’ Barbari.",
        "Pacioli enseñando geometría. Cuadro atribuido a Jacopo de’ Barbari."],
      credit: "Attributed to Jacopo de' Barbari · Public domain", link: "https://commons.wikimedia.org/wiki/File:Pacioli.jpg" },
    work: { file: "pacioli-work.webp", size: [800, 1089],
      alt: ["Picture of an old page: Luca Pacioli","Ảnh một trang sách cổ: Luca Pacioli","Imagen de una página antigua: Luca Pacioli"],
      caption: ["Title page of Summa, in a printing of 1523.",
        "Trang bìa cuốn Summa, bản in năm 1523.",
        "Portada de la Summa, en una edición de 1523."],
      credit: "Luca Pacioli · Public domain", link: "https://commons.wikimedia.org/wiki/File:Pacioli_-_Summa_de_arithmetica_geometria,_1523_-_1363187.jpeg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Luca Pacioli”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Pacioli/" },
      { title: "“Luca Pacioli”, Wikipedia", link: "https://en.wikipedia.org/wiki/Luca_Pacioli" }
    ]
  },

  "leonardo": {
    name: ["Leonardo da Vinci","Leonardo da Vinci","Leonardo da Vinci"],
    dates: ["1452 – 1519 · Vinci, Italy","1452 – 1519 · Vinci, Ý","1452 – 1519 · Vinci, Italia"],
    life: [
      ["Leonardo was a painter, an engineer and a scientist who filled notebooks with drawings and questions. While he worked with Luca Pacioli, he loved geometry so much that people said he forgot his painting. He died in France.",
       "Leonardo là họa sĩ, kỹ sư và nhà khoa học, người ghi đầy những cuốn sổ hình vẽ và câu hỏi. Khi làm việc với Luca Pacioli, ông mê hình học đến mức người ta nói ông quên cả vẽ tranh. Ông mất ở Pháp.",
       "Leonardo fue pintor, ingeniero y científico, y llenó cuadernos con dibujos y preguntas. Cuando trabajaba con Luca Pacioli le gustaba tanto la geometría que, según decían, olvidaba la pintura. Murió en Francia."]
    ],
    works: [
      ["**Notebooks.** Drawings and notes about the body, plants, machines, water and maps.",
       "**Sổ tay.** Hình vẽ và ghi chép về cơ thể, cây cỏ, máy móc, nước và bản đồ.",
       "**Cuadernos.** Dibujos y notas sobre el cuerpo, las plantas, las máquinas, el agua y los mapas."],
      ["**Drawings of solids.** He drew the 3D shapes in Pacioli’s book Divina proportione.",
       "**Hình vẽ các khối.** Ông vẽ các khối 3D cho cuốn Divina proportione của Pacioli.",
       "**Dibujos de cuerpos.** Dibujó las figuras 3D del libro Divina proportione, de Pacioli."]
    ],
    note: ["He is most famous as a painter, but he left thousands of notes about science.",
      "Ông nổi tiếng nhất là họa sĩ, nhưng cũng để lại rất nhiều ghi chép khoa học.",
      "Es más famoso como pintor, pero dejó muchísimas notas de ciencia."],
    portrait: { file: "leonardo-portrait.webp", size: [768, 1100],
      alt: ["Drawing: Leonardo da Vinci","Hình vẽ: Leonardo da Vinci","Dibujo: Leonardo da Vinci"],
      caption: ["Portrait of Leonardo, probably by his student Francesco Melzi.",
        "Chân dung Leonardo, có lẽ do học trò Francesco Melzi vẽ.",
        "Retrato de Leonardo, probablemente de su alumno Francesco Melzi."],
      credit: "Attributed to Francesco Melzi · Public domain", link: "https://commons.wikimedia.org/wiki/File:Francesco_Melzi_-_Portrait_of_Leonardo_(colour_correction).png" },
    work: { file: "leonardo-work.webp", size: [800, 1088],
      alt: ["Drawing: Leonardo da Vinci","Hình vẽ: Leonardo da Vinci","Dibujo: Leonardo da Vinci"],
      caption: ["The “Vitruvian Man”: a person inside a circle and a square.",
        "“Người Vitruvius”: một người nằm trong hình tròn và hình vuông.",
        "El “Hombre de Vitruvio”: una persona dentro de un círculo y un cuadrado."],
      credit: "Leonardo da Vinci · Public domain", link: "https://commons.wikimedia.org/wiki/File:Da_Vinci_Vitruve_Luc_Viatour.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Leonardo da Vinci”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Leonardo/" },
      { title: "“Leonardo da Vinci”, Wikipedia", link: "https://en.wikipedia.org/wiki/Leonardo_da_Vinci" }
    ]
  },

  "durer": {
    name: ["Albrecht Dürer","Albrecht Dürer","Alberto Durero"],
    dates: ["1471 – 1528 · Nuremberg, Germany","1471 – 1528 · Nuremberg, Đức","1471 – 1528 · Núremberg, Alemania"],
    life: [
      ["Dürer was the son of a jeweller. In his twenties he was already famous across Europe for his prints. He studied geometry and perspective because he believed that artists need mathematics.",
       "Dürer là con một người thợ kim hoàn. Mới ngoài hai mươi, ông đã nổi tiếng khắp châu Âu nhờ tranh in. Ông học hình học và phối cảnh vì tin rằng họa sĩ cần toán học.",
       "Durero era hijo de un joyero. Con poco más de veinte años ya era famoso en Europa por sus grabados. Estudió geometría y perspectiva porque creía que los artistas necesitan las matemáticas."]
    ],
    works: [
      ["**Melencolia I (1514).** This print has a 4 × 4 magic square. The year 1514 is hidden in its bottom row.",
       "**Melencolia I (1514).** Bức tranh in có một hình vuông ma thuật 4 × 4. Năm 1514 giấu ở hàng dưới cùng.",
       "**Melancolía I (1514).** Este grabado tiene un cuadrado mágico de 4 × 4. El año 1514 está en la fila de abajo."],
      ["**A geometry book in German (1525).** It teaches measuring with a compass and a ruler.",
       "**Sách hình học tiếng Đức (1525).** Sách dạy cách đo đạc bằng compa và thước.",
       "**Un libro de geometría en alemán (1525).** Enseña a medir con compás y regla."]
    ],
    note: ["His magic square is the first one seen in Europe, says MacTutor.",
      "Theo MacTutor, đây là hình vuông ma thuật đầu tiên xuất hiện ở châu Âu.",
      "Según MacTutor, su cuadrado mágico es el primero que se vio en Europa."],
    portrait: { file: "durer-portrait.webp", size: [780, 1100],
      alt: ["Painting: Albrecht Dürer","Tranh vẽ: Albrecht Dürer","Pintura: Alberto Durero"],
      caption: ["Dürer painted this picture of himself.",
        "Dürer tự vẽ chân dung mình.",
        "Durero pintó este retrato de sí mismo."],
      credit: "Albrecht Dürer · Public domain", link: "https://commons.wikimedia.org/wiki/File:D%C3%BCrer_Alte_Pinakothek.jpg" },
    work: { file: "durer-work.webp", size: [800, 1033],
      alt: ["Black and white engraving: Albrecht Dürer","Tranh khắc đen trắng: Albrecht Dürer","Grabado en blanco y negro: Alberto Durero"],
      caption: ["Melencolia I. The magic square is at the top right.",
        "Melencolia I. Hình vuông ma thuật ở góc trên bên phải.",
        "Melancolía I. El cuadrado mágico está arriba a la derecha."],
      credit: "Albrecht Dürer · CC0", link: "https://commons.wikimedia.org/wiki/File:Melencolia_I_MET_DP815743.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Albrecht Dürer”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Durer/" },
      { title: "“Albrecht Dürer”, Wikipedia", link: "https://en.wikipedia.org/wiki/Albrecht_D%C3%BCrer" }
    ]
  },

  "tartaglia": {
    name: ["Niccolò Tartaglia","Niccolò Tartaglia","Niccolò Tartaglia"],
    dates: ["About 1500 – 1557 · Brescia, Italy","Khoảng 1500 – 1557 · Brescia, Ý","Hacia 1500 – 1557 · Brescia, Italia"],
    life: [
      ["Niccolò grew up very poor. In 1512, when he was about 12, French soldiers attacked his town and a sword cut his jaw. His mother nursed him because she could not pay a doctor. He stammered for the rest of his life, and “Tartaglia” means “the stammerer”.",
       "Niccolò lớn lên rất nghèo. Năm 1512, khi khoảng 12 tuổi, lính Pháp đánh vào thành phố và một nhát kiếm chém vào hàm cậu. Mẹ tự chăm cậu vì không có tiền mời thầy thuốc. Ông nói lắp suốt đời, và “Tartaglia” nghĩa là “người nói lắp”.",
       "Niccolò creció muy pobre. En 1512, con unos 12 años, soldados franceses atacaron su ciudad y una espada le cortó la mandíbula. Lo cuidó su madre, que no podía pagar un médico. Tartamudeó toda su vida, y “Tartaglia” significa “el tartamudo”."]
    ],
    works: [
      ["**Cubic equations.** He found how to solve equations with x³ and won a famous contest with it.",
       "**Phương trình bậc ba.** Ông tìm ra cách giải phương trình có x³ và nhờ đó thắng một cuộc thi nổi tiếng.",
       "**Ecuaciones cúbicas.** Descubrió cómo resolver ecuaciones con x³ y ganó con eso un famoso duelo."],
      ["**Nova Scientia (1537).** He was the first to use mathematics to study the path of a cannonball.",
       "**Nova Scientia (1537).** Ông là người đầu tiên dùng toán để nghiên cứu đường bay của đạn đại bác.",
       "**Nova Scientia (1537).** Fue el primero en usar matemáticas para estudiar el vuelo de una bala de cañón."]
    ],
    note: ["He also made the first Italian translations of Euclid and Archimedes.",
      "Ông cũng là người đầu tiên dịch Euclid và Archimedes sang tiếng Ý.",
      "También hizo las primeras traducciones al italiano de Euclides y Arquímedes."],
    portrait: { file: "tartaglia-portrait.webp", size: [730, 1100],
      alt: ["Black and white engraving: Niccolò Tartaglia","Tranh khắc đen trắng: Niccolò Tartaglia","Grabado en blanco y negro: Niccolò Tartaglia"],
      caption: ["An old printed portrait, now in the Rijksmuseum.",
        "Bức chân dung in cổ, nay ở bảo tàng Rijksmuseum.",
        "Un antiguo retrato impreso, hoy en el Rijksmuseum."],
      credit: "Rijksmuseum · CC0", link: "https://commons.wikimedia.org/wiki/File:Portret_van_Niccolo_Tartaglia_Nicolavs_Tartaglia_Brixianvs_(titel_op_object)_Portretten_van_beroemde_Europese_geleerden_(serietitel)_Virorum_doctorum_de_Disciplinis_benemerentium_effigies_(serietitel),_RP-P-1909-4459.jpg" },
    work: { file: "tartaglia-work.webp", size: [800, 633],
      alt: ["Picture of an old page: Niccolò Tartaglia","Ảnh một trang sách cổ: Niccolò Tartaglia","Imagen de una página antigua: Niccolò Tartaglia"],
      caption: ["Paths of cannonballs in Nova Scientia.",
        "Đường bay của đạn đại bác trong Nova Scientia.",
        "Trayectorias de balas de cañón en Nova Scientia."],
      credit: "Niccolò Tartaglia · Public domain", link: "https://commons.wikimedia.org/wiki/File:Projectile_trajectories_from_Tartaglia%27s_Nova_scientia.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Niccolò Tartaglia”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Tartaglia/" },
      { title: "“Nicolo Tartaglia”, Wikipedia", link: "https://en.wikipedia.org/wiki/Nicolo_Tartaglia" }
    ]
  },

  "cardano": {
    name: ["Gerolamo Cardano","Gerolamo Cardano","Gerolamo Cardano"],
    dates: ["1501 – 1576 · Pavia, Italy","1501 – 1576 · Pavia, Ý","1501 – 1576 · Pavía, Italia"],
    life: [
      ["Cardano was a doctor who also loved dice, cards and chess. He understood chance better than the other players, but gambling became an addiction. He lost so much that he once had to pawn his wife’s jewels.",
       "Cardano là bác sĩ và rất mê xúc xắc, bài và cờ. Ông hiểu về may rủi hơn các người chơi khác, nhưng rồi ông nghiện cờ bạc. Có lần thua nhiều đến mức ông phải cầm cả trang sức của vợ.",
       "Cardano era médico y le encantaban los dados, las cartas y el ajedrez. Entendía el azar mejor que los demás jugadores, pero el juego se volvió una adicción. Perdió tanto que una vez tuvo que empeñar las joyas de su esposa."]
    ],
    works: [
      ["**Ars Magna (1545).** The first book in Latin only about algebra. It shows how to solve equations with x³ and x⁴.",
       "**Ars Magna (1545).** Cuốn sách tiếng Latinh đầu tiên chỉ nói về đại số. Sách chỉ cách giải phương trình có x³ và x⁴.",
       "**Ars Magna (1545).** El primer libro en latín dedicado solo al álgebra. Enseña a resolver ecuaciones con x³ y x⁴."],
      ["**Probability.** He was one of the first people to study the mathematics of chance.",
       "**Xác suất.** Ông là một trong những người đầu tiên nghiên cứu toán học về may rủi.",
       "**Probabilidad.** Fue uno de los primeros en estudiar las matemáticas del azar."]
    ],
    note: ["Playing for money cost him years, money and his good name. That lesson is still true today.",
      "Chơi ăn tiền đã lấy đi của ông nhiều năm, tiền bạc và danh tiếng. Bài học ấy ngày nay vẫn đúng.",
      "Jugar por dinero le costó años, dinero y su buen nombre. Esa lección sigue valiendo hoy."],
    portrait: { file: "cardano-portrait.webp", size: [800, 1031],
      alt: ["Black and white engraving: Gerolamo Cardano","Tranh khắc đen trắng: Gerolamo Cardano","Grabado en blanco y negro: Gerolamo Cardano"],
      caption: ["A printed portrait by R. Cooper, made after his time.",
        "Chân dung in của R. Cooper, làm sau thời ông.",
        "Retrato impreso de R. Cooper, hecho después de su época."],
      credit: "Wellcome Collection · CC BY 4.0", link: "https://commons.wikimedia.org/wiki/File:Girolamo_Cardano._Stipple_engraving_by_R._Cooper._Wellcome_V0001004.jpg", license: "https://creativecommons.org/licenses/by/4.0" },
    work: { file: "cardano-work.webp", size: [722, 1100],
      alt: ["Picture of an old page: Gerolamo Cardano","Ảnh một trang sách cổ: Gerolamo Cardano","Imagen de una página antigua: Gerolamo Cardano"],
      caption: ["Title page of Ars Magna, 1545.",
        "Trang bìa Ars Magna, năm 1545.",
        "Portada de Ars Magna, 1545."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:ArsMagna.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Gerolamo Cardano”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Cardan/" },
      { title: "“Gerolamo Cardano”, Wikipedia", link: "https://en.wikipedia.org/wiki/Gerolamo_Cardano" }
    ]
  },

  "recorde": {
    name: ["Robert Recorde","Robert Recorde","Robert Recorde"],
    dates: ["About 1510 – 1558 · Tenby, Wales","Khoảng 1510 – 1558 · Tenby, xứ Wales","Hacia 1510 – 1558 · Tenby, Gales"],
    life: [
      ["Robert Recorde was a Welsh doctor. He also ran the mint in Bristol, where coins were made, and later the king’s mines. After a fight with a powerful lord he was ordered to pay £1,000. The money was not paid, and he went to prison. He died in 1558.",
       "Robert Recorde là một bác sĩ xứ Wales. Ông từng quản lý xưởng đúc tiền ở Bristol, rồi các mỏ của nhà vua. Sau khi xung đột với một lãnh chúa quyền lực, ông bị buộc trả 1.000 bảng. Tiền không được trả và ông phải vào tù. Ông mất năm 1558.",
       "Robert Recorde fue un médico galés. También dirigió la casa de la moneda de Bristol y después las minas del rey. Tras un conflicto con un lord poderoso, le ordenaron pagar 1000 libras. No se pagaron y fue a la cárcel. Murió en 1558."]
    ],
    works: [
      ["**The equals sign.** He invented = in his book The Whetstone of Witte (1557).",
       "**Dấu bằng.** Ông phát minh ra dấu = trong cuốn The Whetstone of Witte (1557).",
       "**El signo igual.** Inventó el = en su libro The Whetstone of Witte (1557)."],
      ["**Plus and minus.** He also introduced + and − to people who spoke English.",
       "**Dấu cộng và trừ.** Ông cũng giới thiệu dấu + và − cho người nói tiếng Anh.",
       "**Más y menos.** También presentó + y − a quienes hablaban inglés."]
    ],
    note: ["The government owed him about the same amount of money for his work in Ireland, and he had never received it.",
      "Triều đình vốn nợ ông đúng bằng chừng ấy tiền công ở Ireland mà ông chưa từng nhận được.",
      "El gobierno le debía más o menos la misma cantidad por su trabajo en Irlanda, y nunca la había recibido."],
    portrait: { file: "recorde-portrait.webp", size: [490, 194],
      alt: ["Picture of an old page: Robert Recorde","Ảnh một trang sách cổ: Robert Recorde","Imagen de una página antigua: Robert Recorde"],
      caption: ["Recorde explains his new sign in 1557: no two things can be more equal than two parallel lines.",
        "Recorde giải thích dấu mới năm 1557: không có hai thứ nào bằng nhau hơn hai đường thẳng song song.",
        "Recorde explica su signo nuevo en 1557: no hay dos cosas más iguales que dos rectas paralelas."],
      credit: "Robert Recorde · Public domain", link: "https://commons.wikimedia.org/wiki/File:Recorde_-_The_Whetstone_of_Witte_-_equals.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Robert Recorde”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Recorde/" },
      { title: "“Robert Recorde”, Wikipedia", link: "https://en.wikipedia.org/wiki/Robert_Recorde" }
    ]
  },

  "mercator": {
    name: ["Gerardus Mercator","Gerardus Mercator","Gerardus Mercator"],
    dates: ["1512 – 1594 · Rupelmonde (now in Belgium)","1512 – 1594 · Rupelmonde (nay thuộc Bỉ)","1512 – 1594 · Rupelmonde (hoy en Bélgica)"],
    life: [
      ["Mercator made maps, globes and instruments, but he travelled very little. He learned about the world from his library of more than 1,000 books and maps and from letters. In 1544 he was arrested because of his religious beliefs and spent seven months in prison.",
       "Mercator làm bản đồ, quả địa cầu và dụng cụ đo, nhưng ông rất ít đi xa. Ông biết về thế giới nhờ thư viện hơn 1.000 cuốn sách, bản đồ và nhờ thư từ. Năm 1544, ông bị bắt vì niềm tin tôn giáo và ngồi tù bảy tháng.",
       "Mercator hacía mapas, globos e instrumentos, pero viajó muy poco. Conocía el mundo por su biblioteca de más de 1000 libros y mapas y por sus cartas. En 1544 lo arrestaron por sus ideas religiosas y pasó siete meses en prisión."]
    ],
    works: [
      ["**The world map of 1569.** On it, a ship’s path with a constant direction is a straight line. That helped sailors.",
       "**Bản đồ thế giới năm 1569.** Trên bản đồ này, đường đi của tàu theo một hướng cố định là đường thẳng. Điều đó giúp ích cho thủy thủ.",
       "**El mapa del mundo de 1569.** En él, el camino de un barco con dirección constante es una línea recta. Eso ayudó a los marinos."]
    ],
    note: ["He was the first to call a collection of maps an “atlas”.",
      "Ông là người đầu tiên gọi một tập bản đồ là “atlas”.",
      "Fue el primero en llamar “atlas” a una colección de mapas."],
    portrait: { file: "mercator-portrait.webp", size: [779, 1032],
      alt: ["Black and white engraving: Gerardus Mercator","Tranh khắc đen trắng: Gerardus Mercator","Grabado en blanco y negro: Gerardus Mercator"],
      caption: ["Portrait by Frans Hogenberg.",
        "Chân dung của Frans Hogenberg.",
        "Retrato de Frans Hogenberg."],
      credit: "Frans Hogenberg · Public domain", link: "https://commons.wikimedia.org/wiki/File:Gerardo_Mercatore_-_Gerardus_Mercator.jpg" },
    work: { file: "mercator-work.webp", size: [800, 508],
      alt: ["Old world map: Gerardus Mercator","Bản đồ thế giới cổ: Gerardus Mercator","Mapa antiguo del mundo: Gerardus Mercator"],
      caption: ["The world map of 1569, printed on 18 sheets.",
        "Bản đồ thế giới năm 1569, in trên 18 tờ.",
        "El mapa del mundo de 1569, impreso en 18 hojas."],
      credit: "Gerardus Mercator · Public domain", link: "https://commons.wikimedia.org/wiki/File:Mercator_1569_world_map_composite.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Gerardus Mercator”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Mercator_Gerardus/" },
      { title: "“Gerardus Mercator”, Wikipedia", link: "https://en.wikipedia.org/wiki/Gerardus_Mercator" }
    ]
  },

  "viete": {
    name: ["François Viète","François Viète","François Viète"],
    dates: ["1540 – 1603 · Fontenay-le-Comte, France","1540 – 1603 · Fontenay-le-Comte, Pháp","1540 – 1603 · Fontenay-le-Comte, Francia"],
    life: [
      ["Viète was a lawyer who worked for two kings of France, Henry III and Henry IV. Mathematics was only his hobby. In 1590 he broke a secret code of the King of Spain, who then complained to the Pope that the French were using black magic.",
       "Viète là luật sư làm việc cho hai vua Pháp, Henry III và Henry IV. Toán học chỉ là thú vui của ông. Năm 1590, ông giải được mật mã của vua Tây Ban Nha. Vị vua này than phiền với Giáo hoàng rằng người Pháp dùng ma thuật.",
       "Viète era abogado y trabajó para dos reyes de Francia, Enrique III y Enrique IV. Las matemáticas eran su afición. En 1590 descifró un código secreto del rey de España, que se quejó al Papa de que los franceses usaban magia negra."]
    ],
    works: [
      ["**Letters in algebra.** In In artem analyticem isagoge he used vowels for unknown numbers and consonants for known ones.",
       "**Chữ cái trong đại số.** Trong cuốn In artem analyticem isagoge, ông dùng nguyên âm cho số chưa biết và phụ âm cho số đã biết.",
       "**Letras en el álgebra.** En In artem analyticem isagoge usó vocales para los números desconocidos y consonantes para los conocidos."]
    ],
    note: ["In 1593 a mathematician from the Low Countries set a very hard equation for the world. Viète solved it.",
      "Năm 1593, một nhà toán học vùng Flanders đưa ra một phương trình rất khó thách cả thế giới. Viète đã giải được.",
      "En 1593, un matemático de los Países Bajos propuso al mundo una ecuación muy difícil. Viète la resolvió."],
    portrait: { file: "viete-portrait.webp", size: [702, 1100],
      alt: ["Black and white engraving: François Viète","Tranh khắc đen trắng: François Viète","Grabado en blanco y negro: François Viète"],
      caption: ["An old portrait of Viète.",
        "Một bức chân dung cổ của Viète.",
        "Un antiguo retrato de Viète."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Francois_Viete.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “François Viète”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Viete/" },
      { title: "“François Viète”, Wikipedia", link: "https://en.wikipedia.org/wiki/Fran%C3%A7ois_Vi%C3%A8te" }
    ]
  },

  "stevin": {
    name: ["Simon Stevin","Simon Stevin","Simon Stevin"],
    dates: ["1548 – 1620 · Bruges (now in Belgium)","1548 – 1620 · Bruges (nay thuộc Bỉ)","1548 – 1620 · Brujas (hoy en Bélgica)"],
    life: [
      ["Stevin was an engineer who gave advice on windmills, locks and ports. He worked for Prince Maurice in the war against Spain, and found a way to stop an army by opening dikes and flooding the land.",
       "Stevin là kỹ sư, chuyên tư vấn về cối xay gió, cửa cống và bến cảng. Ông làm việc cho Hoàng thân Maurice trong cuộc chiến với Tây Ban Nha, và nghĩ ra cách chặn quân địch bằng cách mở đê cho nước tràn vào.",
       "Stevin era ingeniero y daba consejos sobre molinos, esclusas y puertos. Trabajó para el príncipe Mauricio en la guerra contra España y halló cómo frenar a un ejército abriendo diques para inundar la tierra."]
    ],
    works: [
      ["**De Thiende, “The Tenth” (1585).** A booklet of 29 pages that taught Europe to calculate with decimals.",
       "**De Thiende, “Phần mười” (1585).** Cuốn sách nhỏ 29 trang dạy người châu Âu tính bằng số thập phân.",
       "**De Thiende, “El décimo” (1585).** Un librito de 29 páginas que enseñó a Europa a calcular con decimales."]
    ],
    note: ["He made up new Dutch words for science. The Dutch word for mathematics, “wiskunde”, is one of them.",
      "Ông đặt ra nhiều từ khoa học bằng tiếng Hà Lan. Từ “wiskunde” (toán học) là một trong số đó.",
      "Creó palabras de ciencia en neerlandés. Una es “wiskunde”, que significa matemáticas."],
    portrait: { file: "stevin-portrait.webp", size: [798, 1100],
      alt: ["Painting: Simon Stevin","Tranh vẽ: Simon Stevin","Pintura: Simon Stevin"],
      caption: ["A Dutch portrait from the 1600s.",
        "Chân dung của Hà Lan, thế kỷ 17.",
        "Un retrato neerlandés del siglo XVII."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Simon-stevin.jpeg" },
    work: { file: "stevin-work.webp", size: [765, 1100],
      alt: ["Picture of an old page: Simon Stevin","Ảnh một trang sách cổ: Simon Stevin","Imagen de una página antigua: Simon Stevin"],
      caption: ["Title page of De Thiende.",
        "Trang bìa cuốn De Thiende.",
        "Portada de De Thiende."],
      credit: "Simon Stevin · Public domain", link: "https://commons.wikimedia.org/wiki/File:De_Thiende_(title_page).jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Simon Stevin”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Stevin/" },
      { title: "“Simon Stevin”, Wikipedia", link: "https://en.wikipedia.org/wiki/Simon_Stevin" }
    ]
  },

  "cheng-dawei": {
    name: ["Cheng Dawei","Trình Đại Vị","Cheng Dawei"],
    dates: ["1533 – 1606 · China","1533 – 1606 · Trung Quốc","1533 – 1606 · China"],
    life: [
      ["Cheng Dawei was a working man, not a scholar at court. He travelled to markets and bought every math book he found, without asking the price. He also asked old people to teach him what they knew.",
       "Trình Đại Vị là người đi làm kiếm sống, không phải học giả trong triều. Ông đi khắp các chợ và gặp sách toán nào cũng mua, không hỏi giá. Ông còn nhờ các cụ già dạy lại những điều họ biết.",
       "Cheng Dawei era un hombre de trabajo, no un sabio de la corte. Viajaba por los mercados y compraba todos los libros de matemáticas sin preguntar el precio. También pedía a los ancianos que le enseñaran lo que sabían."]
    ],
    works: [
      ["**Suanfa Tongzong (1592).** A practical book about calculating with the abacus, with many puzzles in verse.",
       "**Toán pháp thống tông (1592).** Cuốn sách thực hành về tính bằng bàn tính, có nhiều câu đố viết thành thơ.",
       "**Suanfa Tongzong (1592).** Un libro práctico sobre cómo calcular con el ábaco, con muchos acertijos en verso."]
    ],
    note: ["Almost all we know about him comes from a few lines that one of his descendants wrote in a later printing of the book.",
      "Hầu hết những gì ta biết về ông đến từ vài dòng của một hậu duệ viết trong lần in lại cuốn sách.",
      "Casi todo lo que sabemos de él viene de unas líneas que escribió un descendiente en una reimpresión del libro."],
    portrait: { file: "cheng-dawei-portrait.webp", size: [697, 1100],
      alt: ["Black and white engraving: Cheng Dawei","Tranh khắc đen trắng: Trình Đại Vị","Grabado en blanco y negro: Cheng Dawei"],
      caption: ["Cheng Dawei, from his own book.",
        "Trình Đại Vị, trích từ cuốn sách của ông.",
        "Cheng Dawei, en su propio libro."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Suanfatongzong-036-036.jpg" },
    work: { file: "cheng-dawei-work.webp", size: [697, 1100],
      alt: ["Picture of an old page: Cheng Dawei","Ảnh một trang sách cổ: Trình Đại Vị","Imagen de una página antigua: Cheng Dawei"],
      caption: ["A magic square in Suanfa Tongzong.",
        "Hình vuông ma thuật trong Toán pháp thống tông.",
        "Un cuadrado mágico en Suanfa Tongzong."],
      credit: "Cheng Dawei · Public domain", link: "https://commons.wikimedia.org/wiki/File:Suanfatongzong-790-790.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Cheng Dawei”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Cheng_Dawei/" },
      { title: "“Cheng Dawei”, Wikipedia", link: "https://en.wikipedia.org/wiki/Cheng_Dawei" }
    ]
  },

  "galileo": {
    name: ["Galileo Galilei","Galileo Galilei (Ga-li-lê)","Galileo Galilei"],
    dates: ["1564 – 1642 · Pisa, Italy","1564 – 1642 · Pisa, Ý","1564 – 1642 · Pisa, Italia"],
    life: [
      ["When Galileo’s father died in 1591, he had to support his whole family. He was a teacher of mathematics. After he heard about a new Dutch instrument, he built better telescopes himself and pointed them at the sky.",
       "Khi cha mất năm 1591, Galileo phải nuôi cả gia đình. Ông là thầy dạy toán. Nghe nói về một dụng cụ mới của Hà Lan, ông tự làm những chiếc kính viễn vọng tốt hơn và hướng chúng lên bầu trời.",
       "Cuando murió su padre en 1591, Galileo tuvo que mantener a toda la familia. Era profesor de matemáticas. Al oír hablar de un nuevo instrumento neerlandés, construyó telescopios mejores y los apuntó al cielo."]
    ],
    works: [
      ["**Falling things.** He rolled balls down a slope to slow the fall, and found the rule for how things speed up.",
       "**Vật rơi.** Ông cho bi lăn xuống mặt nghiêng để làm chậm sự rơi, và tìm ra quy luật vật tăng tốc.",
       "**La caída.** Hizo rodar bolas por una rampa para frenar la caída y halló la regla de cómo se aceleran las cosas."],
      ["**The sky.** With his telescope he saw craters on the moon and four moons of Jupiter.",
       "**Bầu trời.** Qua kính viễn vọng, ông thấy hố trên Mặt Trăng và bốn mặt trăng của Sao Mộc.",
       "**El cielo.** Con su telescopio vio cráteres en la Luna y cuatro lunas de Júpiter."]
    ],
    note: ["He worked out the correct law of falling around 1602 to 1604, but he published it only many years later.",
      "Ông tìm ra đúng quy luật rơi vào khoảng 1602 – 1604, nhưng nhiều năm sau mới công bố.",
      "Encontró la ley correcta de la caída hacia 1602–1604, pero la publicó muchos años después."],
    portrait: { file: "galileo-portrait.webp", size: [800, 1016],
      alt: ["Painting: Galileo Galilei","Tranh vẽ: Galileo Galilei (Ga-li-lê)","Pintura: Galileo Galilei"],
      caption: ["Galileo in old age, a painting linked to Justus Sustermans.",
        "Galileo lúc về già, tranh theo Justus Sustermans.",
        "Galileo ya mayor, cuadro relacionado con Justus Sustermans."],
      credit: "Justus Sustermans · Public domain", link: "https://commons.wikimedia.org/wiki/File:Galileo_Galilei_(1564-1642)_RMG_BHC2700.tiff" },
    work: { file: "galileo-work.webp", size: [800, 533],
      alt: ["Photo of a long wooden ramp: Galileo Galilei","Ảnh một mặt nghiêng dài bằng gỗ: Galileo Galilei (Ga-li-lê)","Foto de una larga rampa de madera: Galileo Galilei"],
      caption: ["A ramp like Galileo’s, made in the early 1800s for a museum in Florence.",
        "Mặt nghiêng giống của Galileo, làm đầu thế kỷ 19, nay ở bảo tàng tại Florence.",
        "Una rampa como la de Galileo, hecha a principios del siglo XIX, hoy en un museo de Florencia."],
      credit: "Zde · CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:Piano_inclinato,_Museo_Galileo,_Florence,_Inv._104,_224108.jpg", license: "https://creativecommons.org/licenses/by-sa/4.0" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Galileo Galilei”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Galileo/" },
      { title: "“Galileo Galilei”, Wikipedia", link: "https://en.wikipedia.org/wiki/Galileo_Galilei" }
    ]
  },

  "napier": {
    name: ["John Napier","John Napier","John Napier"],
    dates: ["1550 – 1617 · Edinburgh, Scotland","1550 – 1617 · Edinburgh, Scotland","1550 – 1617 · Edimburgo, Escocia"],
    life: [
      ["Napier was a Scottish landowner, and mathematics was his hobby. While he worked on his numbers, the noise of a mill sometimes bothered him so much that he asked the miller to stop it.",
       "Napier là một địa chủ Scotland, và toán học là thú vui của ông. Khi ông tính toán, tiếng cối xay đôi khi làm ông khó chịu đến mức ông nhờ người thợ xay cho cối dừng lại.",
       "Napier era un terrateniente escocés y las matemáticas eran su afición. Cuando calculaba, el ruido de un molino a veces lo molestaba tanto que pedía al molinero que lo parara."]
    ],
    works: [
      ["**Logarithms (1614).** They turn hard multiplication into easy addition.",
       "**Logarit (1614).** Logarit biến phép nhân khó thành phép cộng dễ.",
       "**Logaritmos (1614).** Convierten multiplicaciones difíciles en sumas fáciles."],
      ["**Napier’s bones.** Rods with numbers on them that help you multiply.",
       "**Thanh Napier.** Những thanh có ghi số giúp làm phép nhân.",
       "**Los huesos de Napier.** Varillas con números que ayudan a multiplicar."]
    ],
    note: ["He also helped make the decimal point popular.",
      "Ông còn góp phần phổ biến dấu chấm thập phân.",
      "También ayudó a popularizar el punto decimal."],
    portrait: { file: "napier-portrait.webp", size: [800, 893],
      alt: ["Painting: John Napier","Tranh vẽ: John Napier","Pintura: John Napier"],
      caption: ["John Napier, painted in 1616.",
        "John Napier, vẽ năm 1616.",
        "John Napier, pintado en 1616."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:John_Napier_of_Merchiston,_1616.jpg" },
    work: { file: "napier-work.webp", size: [793, 1100],
      alt: ["Picture of an old page: John Napier","Ảnh một trang sách cổ: John Napier","Imagen de una página antigua: John Napier"],
      caption: ["Title page of his book about logarithms, 1614.",
        "Trang bìa cuốn sách về logarit của ông, năm 1614.",
        "Portada de su libro sobre logaritmos, 1614."],
      credit: "John Napier · Public domain", link: "https://commons.wikimedia.org/wiki/File:Mirifici_Logarithmorum_canonis_Descriptio.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “John Napier”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Napier/" },
      { title: "“John Napier”, Wikipedia", link: "https://en.wikipedia.org/wiki/John_Napier" }
    ]
  },

  "descartes": {
    name: ["René Descartes","René Descartes","René Descartes"],
    dates: ["1596 – 1650 · La Haye, France","1596 – 1650 · La Haye, Pháp","1596 – 1650 · La Haye, Francia"],
    life: [
      ["Descartes had poor health at school, so he was allowed to stay in bed until eleven in the morning. He kept this habit for years. He worked for a long time in the Netherlands.",
       "Hồi đi học, Descartes yếu sức khỏe nên được phép nằm trên giường đến mười một giờ sáng. Ông giữ thói quen này nhiều năm. Ông làm việc rất lâu ở Hà Lan.",
       "En la escuela, Descartes tenía mala salud y le permitían quedarse en la cama hasta las once. Mantuvo esa costumbre durante años. Trabajó mucho tiempo en los Países Bajos."],
      ["In 1649 Queen Christina of Sweden invited him to Stockholm. She wanted her lessons at five in the morning. He died there a few months later, in the cold winter.",
       "Năm 1649, nữ hoàng Christina của Thụy Điển mời ông đến Stockholm. Bà muốn học lúc năm giờ sáng. Vài tháng sau, giữa mùa đông lạnh giá, ông qua đời ở đó.",
       "En 1649 la reina Cristina de Suecia lo invitó a Estocolmo. Ella quería sus clases a las cinco de la mañana. Murió allí pocos meses después, en pleno invierno."]
    ],
    works: [
      ["**La Géométrie (1637).** He joined algebra and geometry: an equation can become a line or a curve.",
       "**La Géométrie (1637).** Ông nối đại số với hình học: một phương trình có thể trở thành một đường thẳng hay đường cong.",
       "**La Géométrie (1637).** Unió el álgebra y la geometría: una ecuación puede ser una recta o una curva."],
      ["**A famous sentence.** “I think, therefore I am.” He was one of the great philosophers, too.",
       "**Một câu nổi tiếng.** “Tôi tư duy, vậy tôi tồn tại.” Ông cũng là một triết gia lớn.",
       "**Una frase famosa.** «Pienso, luego existo». También fue un gran filósofo."]
    ],
    note: ["The story of the fly on the ceiling is probably a legend. Pierre de Fermat had a similar idea on his own.",
      "Chuyện con ruồi trên trần nhà có lẽ là truyền thuyết. Pierre de Fermat cũng tự tìm ra ý tưởng tương tự.",
      "La historia de la mosca en el techo probablemente es una leyenda. Pierre de Fermat tuvo una idea parecida por su cuenta."],
    portrait: { file: "descartes-portrait.webp", size: [800, 979],
      alt: ["Painting: René Descartes","Tranh vẽ: René Descartes","Pintura: René Descartes"],
      caption: ["René Descartes, after a painting by Frans Hals.",
        "René Descartes, theo tranh của Frans Hals.",
        "René Descartes, según un cuadro de Frans Hals."],
      credit: "After Frans Hals · Public domain", link: "https://commons.wikimedia.org/wiki/File:Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg" },
    work: { file: "descartes-work.webp", size: [512, 599],
      alt: ["Picture of an old page: René Descartes","Ảnh một trang sách cổ: René Descartes","Imagen de una página antigua: René Descartes"],
      caption: ["A page of La Géométrie, 1637.",
        "Một trang của cuốn La Géométrie, năm 1637.",
        "Una página de La Géométrie, 1637."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:GeometryDescartes.JPG" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “René Descartes”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Descartes/" },
      { title: "“René Descartes”, Wikipedia", link: "https://en.wikipedia.org/wiki/Ren%C3%A9_Descartes" }
    ]
  },

  "fermat": {
    name: ["Pierre de Fermat","Pierre de Fermat","Pierre de Fermat"],
    dates: ["1601 – 1665 · Beaumont-de-Lomagne, France","1601 – 1665 · Beaumont-de-Lomagne, Pháp","1601 – 1665 · Beaumont-de-Lomagne, Francia"],
    life: [
      ["Fermat was a lawyer in Toulouse. Mathematics was what he loved to do in his free time. He told other people about his ideas in letters, and he almost never wanted to turn them into finished books.",
       "Fermat là luật gia ở Toulouse. Toán học là niềm vui của ông lúc rảnh rỗi. Ông kể ý tưởng của mình qua thư từ, và hầu như không bao giờ muốn viết chúng thành sách hoàn chỉnh.",
       "Fermat era jurista en Toulouse. Las matemáticas eran su pasión en el tiempo libre. Contaba sus ideas en cartas y casi nunca quiso convertirlas en libros terminados."]
    ],
    works: [
      ["**The note in the margin.** He wrote that two cubes never make a cube, and that he had no room for the proof. Andrew Wiles proved it in 1994.",
       "**Lời ghi bên lề.** Ông viết rằng hai số lập phương không bao giờ cộng thành một số lập phương, và lề sách không đủ chỗ cho lời chứng minh. Andrew Wiles chứng minh được vào năm 1994.",
       "**La nota en el margen.** Escribió que dos cubos nunca suman un cubo y que no le cabía la demostración. Andrew Wiles lo demostró en 1994."],
      ["**Chance.** His letters with Blaise Pascal helped to start the math of probability.",
       "**Xác suất.** Những lá thư giữa ông và Blaise Pascal góp phần mở đầu cho toán xác suất.",
       "**El azar.** Sus cartas con Blaise Pascal ayudaron a crear las matemáticas de la probabilidad."]
    ],
    note: ["His son Samuel printed the notes in 1670, after Fermat died. Most experts think that Fermat’s own proof had a mistake.",
      "Con trai ông là Samuel in các lời ghi này năm 1670, sau khi ông mất. Đa số chuyên gia cho rằng chứng minh của Fermat có chỗ sai.",
      "Su hijo Samuel publicó las notas en 1670, después de su muerte. La mayoría de los expertos cree que su demostración tenía un error."],
    portrait: { file: "fermat-portrait.webp", size: [299, 400],
      alt: ["Painting: Pierre de Fermat","Tranh vẽ: Pierre de Fermat","Pintura: Pierre de Fermat"],
      caption: ["Pierre de Fermat, painter unknown.",
        "Pierre de Fermat, không rõ họa sĩ.",
        "Pierre de Fermat, pintor desconocido."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Pierre_de_Fermat.jpg" },
    work: { file: "fermat-work.webp", size: [698, 1100],
      alt: ["Picture of an old page: Pierre de Fermat","Ảnh một trang sách cổ: Pierre de Fermat","Imagen de una página antigua: Pierre de Fermat"],
      caption: ["The 1670 book with Fermat’s note about cubes.",
        "Cuốn sách năm 1670 có lời ghi của Fermat về số lập phương.",
        "El libro de 1670 con la nota de Fermat sobre los cubos."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Diophantus-II-8-Fermat.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Pierre de Fermat”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Fermat/" },
      { title: "“Pierre de Fermat”, Wikipedia", link: "https://en.wikipedia.org/wiki/Pierre_de_Fermat" },
      { title: "“Fermat’s Last Theorem”, Wikipedia", link: "https://en.wikipedia.org/wiki/Fermat%27s_Last_Theorem" }
    ]
  },

  "pascal": {
    name: ["Blaise Pascal","Blaise Pascal","Blaise Pascal"],
    dates: ["1623 – 1662 · Clermont, France","1623 – 1662 · Clermont, Pháp","1623 – 1662 · Clermont, Francia"],
    life: [
      ["Pascal’s father taught him at home and wanted him to wait with mathematics. So the boy started on his own. At twelve he found out that the angles of a triangle add up to two right angles. After that, his father gave him a copy of Euclid.",
       "Cha dạy Pascal ở nhà và muốn cậu học toán muộn hơn. Thế là cậu bé tự học. Năm mười hai tuổi, cậu tự tìm ra tổng ba góc của tam giác bằng hai góc vuông. Sau đó cha cho cậu cuốn sách của Euclid.",
       "Su padre le enseñaba en casa y quería que esperara para estudiar matemáticas. Entonces el niño empezó solo. A los doce años descubrió que los ángulos de un triángulo suman dos ángulos rectos. Después su padre le dio un libro de Euclides."]
    ],
    works: [
      ["**The Pascaline.** A machine with wheels that adds and carries the one. He made it to help his father with taxes, and he needed about 50 test machines.",
       "**Máy Pascaline.** Chiếc máy có bánh xe biết cộng và nhớ một. Ông làm máy để giúp cha tính thuế, sau khoảng 50 lần làm thử.",
       "**La Pascalina.** Una máquina con ruedas que suma y lleva una. La hizo para ayudar a su padre con los impuestos, tras unos 50 prototipos."],
      ["**Chance.** He and Pierre de Fermat worked out how to share the prize of a game that stops too early.",
       "**Xác suất.** Ông và Pierre de Fermat tìm cách chia giải thưởng khi một trò chơi phải dừng giữa chừng.",
       "**El azar.** Con Pierre de Fermat resolvió cómo repartir el premio de un juego que se detiene antes de tiempo."]
    ],
    note: ["The number triangle that many people call Pascal’s triangle was known in China and Persia long before him.",
      "Tam giác số mà nhiều người gọi là tam giác Pascal đã được biết ở Trung Quốc và Ba Tư từ rất lâu trước ông.",
      "El triángulo de números que muchos llaman triángulo de Pascal ya se conocía mucho antes en China y Persia."],
    portrait: { file: "pascal-portrait.webp", size: [800, 953],
      alt: ["Painting: Blaise Pascal","Tranh vẽ: Blaise Pascal","Pintura: Blaise Pascal"],
      caption: ["Blaise Pascal, painted around 1690, after his death.",
        "Blaise Pascal, tranh vẽ khoảng năm 1690, sau khi ông mất.",
        "Blaise Pascal, pintado hacia 1690, después de su muerte."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Blaise_Pascal_Versailles,_circa_1690.JPG" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Blaise Pascal”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/" },
      { title: "“Blaise Pascal”, Wikipedia", link: "https://en.wikipedia.org/wiki/Blaise_Pascal" },
      { title: "“Pascal’s calculator”, Wikipedia", link: "https://en.wikipedia.org/wiki/Pascal%27s_calculator" }
    ]
  },

  "newton": {
    name: ["Isaac Newton","Isaac Newton","Isaac Newton"],
    dates: ["1643 – 1727 · Woolsthorpe, England","1643 – 1727 · Woolsthorpe, Anh","1643 – 1727 · Woolsthorpe, Inglaterra"],
    life: [
      ["In 1665 a plague closed the University of Cambridge, and Newton went home. He was not yet 25. In less than two years he had new ideas about mathematics, light and gravity.",
       "Năm 1665, dịch hạch khiến Đại học Cambridge đóng cửa và Newton về nhà. Ông chưa đến 25 tuổi. Trong chưa đầy hai năm, ông có nhiều ý tưởng mới về toán học, ánh sáng và lực hấp dẫn.",
       "En 1665 una peste cerró la Universidad de Cambridge y Newton volvió a casa. Aún no tenía 25 años. En menos de dos años tuvo ideas nuevas sobre las matemáticas, la luz y la gravedad."]
    ],
    works: [
      ["**The Principia (1687).** The same pull makes an apple fall and keeps the moon on its path.",
       "**Principia (1687).** Cùng một lực kéo làm quả táo rơi và giữ Mặt Trăng trên đường đi của nó.",
       "**Los Principia (1687).** La misma fuerza hace caer una manzana y mantiene a la Luna en su camino."],
      ["**Light.** With a glass prism he showed that white light is a mix of colors.",
       "**Ánh sáng.** Bằng lăng kính thủy tinh, ông cho thấy ánh sáng trắng là hỗn hợp của nhiều màu.",
       "**La luz.** Con un prisma de vidrio mostró que la luz blanca es una mezcla de colores."],
      ["**Calculus.** A way to work with things that keep changing. Leibniz found it, too.",
       "**Giải tích.** Cách tính với những thứ luôn thay đổi. Leibniz cũng tìm ra nó.",
       "**El cálculo.** Una forma de trabajar con cosas que cambian sin parar. Leibniz también lo descubrió."]
    ],
    note: ["By the calendar used in England at the time, he was born on Christmas Day, 1642.",
      "Theo lịch dùng ở Anh lúc đó, ông sinh đúng ngày Giáng Sinh năm 1642.",
      "Según el calendario que se usaba entonces en Inglaterra, nació el día de Navidad de 1642."],
    portrait: { file: "newton-portrait.webp", size: [800, 963],
      alt: ["Painting: Isaac Newton","Tranh vẽ: Isaac Newton","Pintura: Isaac Newton"],
      caption: ["Isaac Newton in 1689, painted by Godfrey Kneller.",
        "Isaac Newton năm 1689, tranh của Godfrey Kneller.",
        "Isaac Newton en 1689, pintado por Godfrey Kneller."],
      credit: "Godfrey Kneller · Public domain", link: "https://commons.wikimedia.org/wiki/File:Portrait_of_Sir_Isaac_Newton,_1689_(brightened).jpg" },
    work: { file: "newton-work.webp", size: [794, 1100],
      alt: ["Picture of an old page: Isaac Newton","Ảnh một trang sách cổ: Isaac Newton","Imagen de una página antigua: Isaac Newton"],
      caption: ["Title page of the Principia, 1687.",
        "Trang bìa cuốn Principia, năm 1687.",
        "Portada de los Principia, 1687."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Newton%27s_Principia_title_page.png" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Isaac Newton”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Newton/" },
      { title: "“Isaac Newton”, Wikipedia", link: "https://en.wikipedia.org/wiki/Isaac_Newton" }
    ]
  },

  "leibniz": {
    name: ["Gottfried Wilhelm Leibniz","Gottfried Wilhelm Leibniz","Gottfried Wilhelm Leibniz"],
    dates: ["1646 – 1716 · Leipzig, Germany","1646 – 1716 · Leipzig, Đức","1646 – 1716 · Leipzig, Alemania"],
    life: [
      ["Leibniz’s father was a professor and died when the boy was six. He grew up with his father’s books and learned a lot by himself. Later he worked for dukes and wrote letters to people all over Europe.",
       "Cha của Leibniz là giáo sư và mất khi cậu mới sáu tuổi. Cậu lớn lên cùng tủ sách của cha và tự học rất nhiều. Sau này ông làm việc cho các công tước và viết thư cho mọi người khắp châu Âu.",
       "El padre de Leibniz era profesor y murió cuando él tenía seis años. Creció con los libros de su padre y aprendió mucho por su cuenta. Después trabajó para duques y escribió cartas a gente de toda Europa."]
    ],
    works: [
      ["**Binary.** By 1679 he could write every number with only 0 and 1. Computers work this way today.",
       "**Hệ nhị phân.** Đến năm 1679, ông đã viết được mọi số chỉ bằng 0 và 1. Máy tính ngày nay làm việc theo cách này.",
       "**El sistema binario.** Hacia 1679 ya podía escribir cualquier número solo con 0 y 1. Así funcionan hoy las computadoras."],
      ["**A calculating machine.** It could add, subtract, multiply and divide.",
       "**Máy tính cơ học.** Máy có thể cộng, trừ, nhân và chia.",
       "**Una máquina de calcular.** Podía sumar, restar, multiplicar y dividir."],
      ["**Calculus.** The signs that we still write today come from him.",
       "**Giải tích.** Các ký hiệu mà ngày nay chúng ta còn dùng là của ông.",
       "**El cálculo.** Los signos que todavía usamos son suyos."]
    ],
    note: ["People argued for years about who found calculus first. Today most historians say that Newton and Leibniz each found it on their own.",
      "Người ta tranh cãi nhiều năm xem ai tìm ra giải tích trước. Ngày nay đa số nhà sử học cho rằng Newton và Leibniz tìm ra nó độc lập với nhau.",
      "Durante años se discutió quién descubrió primero el cálculo. Hoy la mayoría de los historiadores dice que Newton y Leibniz lo hallaron cada uno por su cuenta."],
    portrait: { file: "leibniz-portrait.webp", size: [800, 988],
      alt: ["Painting: Gottfried Wilhelm Leibniz","Tranh vẽ: Gottfried Wilhelm Leibniz","Pintura: Gottfried Wilhelm Leibniz"],
      caption: ["Leibniz, painted by Christoph Bernhard Francke.",
        "Leibniz, tranh của Christoph Bernhard Francke.",
        "Leibniz, pintado por Christoph Bernhard Francke."],
      credit: "Christoph Bernhard Francke · Public domain", link: "https://commons.wikimedia.org/wiki/File:Christoph_Bernhard_Francke_-_Bildnis_des_Philosophen_Leibniz_(ca._1695).jpg" },
    work: { file: "leibniz-work.webp", size: [800, 532],
      alt: ["Photo of an old machine with metal wheels: Gottfried Wilhelm Leibniz","Ảnh chiếc máy cũ có bánh xe kim loại: Gottfried Wilhelm Leibniz","Foto de una máquina antigua con ruedas de metal: Gottfried Wilhelm Leibniz"],
      caption: ["His calculating machine.",
        "Chiếc máy tính của ông.",
        "Su máquina de calcular."],
      credit: "Gottfried Wilhelm Leibniz Bibliothek · CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:Leibniz_Calculator.jpg", license: "https://creativecommons.org/licenses/by-sa/4.0" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Gottfried Wilhelm Leibniz”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Leibniz/" },
      { title: "“Gottfried Wilhelm Leibniz”, Wikipedia", link: "https://en.wikipedia.org/wiki/Gottfried_Wilhelm_Leibniz" },
      { title: "“Binary number”, Wikipedia", link: "https://en.wikipedia.org/wiki/Binary_number" }
    ]
  },

  "euler": {
    name: ["Leonhard Euler","Leonhard Euler","Leonhard Euler"],
    dates: ["1707 – 1783 · Basel, Switzerland","1707 – 1783 · Basel, Thụy Sĩ","1707 – 1783 · Basilea, Suiza"],
    life: [
      ["Euler worked in St. Petersburg and Berlin. When he was 59 he went back to St. Petersburg, and soon he was almost blind. He didn’t stop. He worked in his head, his sons and helpers wrote things down, and he still made about half of all his works in those years.",
       "Euler làm việc ở St. Petersburg và Berlin. Năm 59 tuổi ông trở lại St. Petersburg, và chẳng bao lâu gần như mù hẳn. Ông không dừng lại. Ông tính trong đầu, các con trai và người giúp việc ghi lại, và khoảng một nửa số công trình của ông ra đời trong những năm đó.",
       "Euler trabajó en San Petersburgo y Berlín. A los 59 años volvió a San Petersburgo y pronto quedó casi ciego. No se detuvo. Calculaba de memoria, sus hijos y ayudantes escribían, y en esos años produjo cerca de la mitad de toda su obra."]
    ],
    works: [
      ["**The seven bridges (1736).** He proved that a walk over all seven bridges is impossible. This was the start of graph theory.",
       "**Bảy cây cầu (1736).** Ông chứng minh không thể đi qua cả bảy cây cầu, mỗi cầu đúng một lần. Đây là khởi đầu của lý thuyết đồ thị.",
       "**Los siete puentes (1736).** Demostró que es imposible cruzar los siete puentes una sola vez cada uno. Así empezó la teoría de grafos."],
      ["**Signs we use.** He made the letter π popular, and he gave us f(x) and the number e.",
       "**Các ký hiệu quen thuộc.** Ông làm cho chữ π trở nên phổ biến, và cho chúng ta f(x) cùng số e.",
       "**Signos que usamos.** Popularizó la letra π y nos dio f(x) y el número e."]
    ],
    note: ["Euler did not draw the picture with dots and lines. People drew it later to explain his idea.",
      "Euler không vẽ hình có chấm và đường nối. Người đời sau vẽ để giải thích ý tưởng của ông.",
      "Euler no hizo el dibujo con puntos y líneas. Otros lo dibujaron después para explicar su idea."],
    portrait: { file: "euler-portrait.webp", size: [800, 1034],
      alt: ["Painting: Leonhard Euler","Tranh vẽ: Leonhard Euler","Pintura: Leonhard Euler"],
      caption: ["Leonhard Euler, painted by Jakob Emanuel Handmann.",
        "Leonhard Euler, tranh của Jakob Emanuel Handmann.",
        "Leonhard Euler, pintado por Jakob Emanuel Handmann."],
      credit: "Jakob Emanuel Handmann · Public domain", link: "https://commons.wikimedia.org/wiki/File:Leonhard_Euler_-_Jakob_Emanuel_Handmann_(Kunstmuseum_Basel).jpg" },
    work: { file: "euler-work.webp", size: [628, 437],
      alt: ["Old city map with a river and seven bridges: Leonhard Euler","Bản đồ thành phố cổ có sông và bảy cây cầu: Leonhard Euler","Mapa antiguo de una ciudad con un río y siete puentes: Leonhard Euler"],
      caption: ["The seven bridges of Königsberg on an old map.",
        "Bảy cây cầu ở Königsberg trên bản đồ cổ.",
        "Los siete puentes de Königsberg en un mapa antiguo."],
      credit: "Twotwos · CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:Bridges_of_Konigsberg.png", license: "https://creativecommons.org/licenses/by-sa/4.0" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Leonhard Euler”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Euler/" },
      { title: "“Leonhard Euler”, Wikipedia", link: "https://en.wikipedia.org/wiki/Leonhard_Euler" },
      { title: "“Seven Bridges of Königsberg”, Wikipedia", link: "https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg" }
    ]
  },

  "germain": {
    name: ["Sophie Germain","Sophie Germain","Sophie Germain"],
    dates: ["1776 – 1831 · Paris, France","1776 – 1831 · Paris, Pháp","1776 – 1831 · París, Francia"],
    life: [
      ["Germain was thirteen when the French Revolution began. She stayed inside with her father’s books and read about Archimedes. Her parents didn’t like it. They took away her light, her fire and her clothes, but she studied at night, wrapped in blankets.",
       "Germain mười ba tuổi khi Cách mạng Pháp nổ ra. Cô ở trong nhà với tủ sách của cha và đọc về Archimedes. Cha mẹ không thích điều đó. Họ lấy đi đèn, lò sưởi và quần áo của cô, nhưng cô vẫn quấn chăn học ban đêm.",
       "Germain tenía trece años cuando empezó la Revolución francesa. Se quedaba en casa con los libros de su padre y leyó sobre Arquímedes. A sus padres no les gustó. Le quitaron la luz, el fuego y la ropa, pero ella estudiaba de noche, envuelta en mantas."],
      ["Women could not study at the big school for science in Paris. So she wrote to famous mathematicians as “Monsieur LeBlanc.”",
       "Phụ nữ không được học ở trường khoa học lớn của Paris. Vì thế bà viết thư cho các nhà toán học nổi tiếng dưới tên “Monsieur LeBlanc”.",
       "Las mujeres no podían estudiar en la gran escuela de ciencias de París. Por eso escribió a matemáticos famosos como «Monsieur LeBlanc»."]
    ],
    works: [
      ["**Special primes.** Double a prime and add one. If the answer is prime, too, it is a Sophie Germain prime. She used them to work on Fermat’s famous problem.",
       "**Số nguyên tố đặc biệt.** Gấp đôi một số nguyên tố rồi cộng một. Nếu kết quả cũng là số nguyên tố, đó là số nguyên tố Sophie Germain. Bà dùng chúng để nghiên cứu bài toán nổi tiếng của Fermat.",
       "**Primos especiales.** Duplica un primo y suma uno. Si el resultado también es primo, es un primo de Sophie Germain. Los usó para trabajar en el famoso problema de Fermat."],
      ["**How metal plates bend and shake.** Her work on this won a prize in Paris.",
       "**Tấm kim loại uốn và rung như thế nào.** Nghiên cứu này giúp bà giành giải thưởng ở Paris.",
       "**Cómo se doblan y vibran las placas de metal.** Este trabajo ganó un premio en París."]
    ],
    note: ["When French soldiers came to Gauss’s city, she asked a general she knew to keep him safe. That is how Gauss learned who LeBlanc really was.",
      "Khi lính Pháp kéo đến thành phố của Gauss, bà nhờ một vị tướng quen bảo vệ ông. Nhờ vậy Gauss biết LeBlanc thật ra là ai.",
      "Cuando los soldados franceses llegaron a la ciudad de Gauss, ella pidió a un general conocido que lo protegiera. Así supo Gauss quién era LeBlanc en realidad."],
    portrait: { file: "germain-portrait.webp", size: [800, 785],
      alt: ["Drawing: Sophie Germain","Hình vẽ: Sophie Germain","Dibujo: Sophie Germain"],
      caption: ["Sophie Germain, from a book of 1896.",
        "Sophie Germain, trong một cuốn sách năm 1896.",
        "Sophie Germain, de un libro de 1896."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Germain_-_%C5%92uvres_philosophiques,_1896_(Illustration_page_4).jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Sophie Germain”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Germain/" },
      { title: "“Sophie Germain”, Wikipedia", link: "https://en.wikipedia.org/wiki/Sophie_Germain" },
      { title: "“Safe and Sophie Germain primes”, Wikipedia", link: "https://en.wikipedia.org/wiki/Safe_and_Sophie_Germain_primes" }
    ]
  },

  "gauss": {
    name: ["Carl Friedrich Gauss","Carl Friedrich Gauss","Carl Friedrich Gauss"],
    dates: ["1777 – 1855 · Brunswick, Germany","1777 – 1855 · Brunswick, Đức","1777 – 1855 · Brunswick, Alemania"],
    life: [
      ["When Gauss was seven, he started school. The story says that he added all the numbers from 1 to 100 right away: 50 pairs, and every pair makes 101. His teachers saw that he was special and helped him.",
       "Gauss đi học năm bảy tuổi. Người ta kể rằng cậu cộng xong ngay các số từ 1 đến 100: 50 cặp, mỗi cặp là 101. Các thầy nhận ra cậu có tài đặc biệt và giúp đỡ cậu.",
       "Gauss empezó la escuela a los siete años. Se cuenta que sumó al instante los números del 1 al 100: 50 parejas, y cada una da 101. Sus maestros vieron que era especial y lo ayudaron."]
    ],
    works: [
      ["**Finding Ceres (1801).** Astronomers lost a tiny new planet. Gauss, 24, worked out where to look, and they found it again.",
       "**Tìm lại Ceres (1801).** Các nhà thiên văn làm mất dấu một hành tinh nhỏ mới. Gauss, 24 tuổi, tính ra chỗ cần nhìn, và họ tìm thấy nó.",
       "**Encontrar Ceres (1801).** Los astrónomos perdieron un pequeño planeta nuevo. Gauss, con 24 años, calculó dónde mirar y lo encontraron."],
      ["**A great book about numbers (1801).** It is called Disquisitiones Arithmeticae.",
       "**Cuốn sách lớn về các con số (1801).** Sách tên là Disquisitiones Arithmeticae.",
       "**Un gran libro sobre los números (1801).** Se llama Disquisitiones Arithmeticae."],
      ["**A shape with 17 equal sides.** He showed that you can draw it with only a ruler and a compass.",
       "**Hình có 17 cạnh bằng nhau.** Ông chứng tỏ có thể vẽ nó chỉ bằng thước và compa.",
       "**Una figura de 17 lados iguales.** Mostró que se puede dibujar solo con regla y compás."]
    ],
    note: ["People tell the story of 1 to 100 in different ways. Today Ceres is called a dwarf planet.",
      "Chuyện cộng từ 1 đến 100 có nhiều cách kể khác nhau. Ngày nay Ceres được gọi là hành tinh lùn.",
      "La historia del 1 al 100 se cuenta de varias maneras. Hoy Ceres se llama planeta enano."],
    portrait: { file: "gauss-portrait.webp", size: [800, 1019],
      alt: ["Painting: Carl Friedrich Gauss","Tranh vẽ: Carl Friedrich Gauss","Pintura: Carl Friedrich Gauss"],
      caption: ["Gauss in 1840, painted by Christian Albrecht Jensen.",
        "Gauss năm 1840, tranh của Christian Albrecht Jensen.",
        "Gauss en 1840, pintado por Christian Albrecht Jensen."],
      credit: "Christian Albrecht Jensen · Public domain", link: "https://commons.wikimedia.org/wiki/File:Carl_Friedrich_Gauss_1840_by_Jensen.jpg" },
    work: { file: "gauss-work.webp", size: [478, 800],
      alt: ["Picture of an old page: Carl Friedrich Gauss","Ảnh một trang sách cổ: Carl Friedrich Gauss","Imagen de una página antigua: Carl Friedrich Gauss"],
      caption: ["Title page of his book about numbers, 1801.",
        "Trang bìa cuốn sách về số học của ông, năm 1801.",
        "Portada de su libro sobre los números, 1801."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Disqvisitiones-800.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Carl Friedrich Gauss”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Gauss/" },
      { title: "“Carl Friedrich Gauss”, Wikipedia", link: "https://en.wikipedia.org/wiki/Carl_Friedrich_Gauss" }
    ]
  },

  "lovelace": {
    name: ["Ada Lovelace","Ada Lovelace","Ada Lovelace"],
    dates: ["1815 – 1852 · London, England","1815 – 1852 · London, Anh","1815 – 1852 · Londres, Inglaterra"],
    life: [
      ["Ada’s father was the poet Lord Byron. She never really knew him. Her mother did not want her to become a poet like him, so she had her daughter learn a lot of mathematics.",
       "Cha của Ada là nhà thơ Lord Byron. Cô gần như không biết cha mình. Mẹ cô không muốn con thành nhà thơ như cha, nên cho cô học thật nhiều toán.",
       "El padre de Ada era el poeta Lord Byron. Ella casi no lo conoció. Su madre no quería que fuera poeta como él, así que le hizo estudiar muchas matemáticas."],
      ["In 1833 she met Charles Babbage and saw part of his calculating machine. She loved it, and they became friends.",
       "Năm 1833, cô gặp Charles Babbage và xem một phần chiếc máy tính của ông. Cô rất thích, và hai người trở thành bạn.",
       "En 1833 conoció a Charles Babbage y vio una parte de su máquina de calcular. Le encantó, y se hicieron amigos."]
    ],
    works: [
      ["**Her Notes (1843).** She wrote step by step how Babbage’s new machine could work out a list of special numbers. Many people call this the first computer program.",
       "**Bản Ghi chú (1843).** Bà viết từng bước cách chiếc máy mới của Babbage tính ra một dãy số đặc biệt. Nhiều người gọi đây là chương trình máy tính đầu tiên.",
       "**Sus Notas (1843).** Escribió paso a paso cómo la nueva máquina de Babbage podía calcular una lista de números especiales. Muchos lo llaman el primer programa de computadora."],
      ["**A big idea.** She saw that such a machine could work with more than numbers, for example with music.",
       "**Một ý tưởng lớn.** Bà nhận ra chiếc máy như thế có thể làm việc với nhiều thứ hơn là con số, ví dụ như âm nhạc.",
       "**Una gran idea.** Vio que una máquina así podía trabajar con algo más que números, por ejemplo con música."]
    ],
    note: ["The machine was never finished. Historians still discuss how much of the program was her work and how much was Babbage’s.",
      "Chiếc máy không bao giờ được hoàn thành. Các nhà sử học vẫn bàn xem phần nào của chương trình là của bà, phần nào là của Babbage.",
      "La máquina nunca se terminó. Los historiadores aún discuten qué parte del programa era de ella y cuál de Babbage."],
    portrait: { file: "lovelace-portrait.webp", size: [800, 1036],
      alt: ["Black and white photo: Ada Lovelace","Ảnh chụp đen trắng: Ada Lovelace","Foto en blanco y negro: Ada Lovelace"],
      caption: ["Ada Lovelace in 1843, an early photo by Antoine Claudet.",
        "Ada Lovelace năm 1843, một trong những bức ảnh chụp thời đầu, của Antoine Claudet.",
        "Ada Lovelace en 1843, una de las primeras fotografías, de Antoine Claudet."],
      credit: "Antoine Claudet · Public domain", link: "https://commons.wikimedia.org/wiki/File:Ada_Lovelace_daguerreotype_by_Antoine_Claudet_1843_-_cropped.png" },
    work: { file: "lovelace-work.webp", size: [800, 560],
      alt: ["Picture of an old page: Ada Lovelace","Ảnh một trang sách cổ: Ada Lovelace","Imagen de una página antigua: Ada Lovelace"],
      caption: ["Her table with the steps of the program, 1843.",
        "Bảng ghi các bước của chương trình, năm 1843.",
        "Su tabla con los pasos del programa, 1843."],
      credit: "Ada Lovelace · Public domain", link: "https://commons.wikimedia.org/wiki/File:Diagram_for_the_computation_of_Bernoulli_numbers.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Ada Lovelace”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Lovelace/" },
      { title: "“Ada Lovelace”, Wikipedia", link: "https://en.wikipedia.org/wiki/Ada_Lovelace" },
      { title: "“Note G”, Wikipedia", link: "https://en.wikipedia.org/wiki/Note_G" }
    ]
  },

  "nightingale": {
    name: ["Florence Nightingale","Florence Nightingale","Florence Nightingale"],
    dates: ["1820 – 1910 · Florence, Italy","1820 – 1910 · Florence, Ý","1820 – 1910 · Florencia, Italia"],
    life: [
      ["Nightingale was named after the city where she was born. She loved numbers from an early age. In November 1854 she came to a British army hospital with 38 nurses. It was dirty, and far more soldiers died from sickness than from their wounds.",
       "Nightingale được đặt tên theo thành phố nơi bà sinh ra. Bà yêu các con số từ nhỏ. Tháng 11 năm 1854, bà cùng 38 y tá đến một bệnh viện quân đội Anh. Nơi đó rất bẩn, và số lính chết vì bệnh nhiều hơn hẳn số chết vì vết thương.",
       "Nightingale lleva el nombre de la ciudad donde nació. Le gustaban los números desde pequeña. En noviembre de 1854 llegó a un hospital del ejército británico con 38 enfermeras. Estaba sucio, y morían muchos más soldados por enfermedades que por heridas."]
    ],
    works: [
      ["**A graph that people understood.** Each slice is one month, and a bigger slice means more deaths. It helped to make army hospitals cleaner.",
       "**Biểu đồ ai cũng hiểu.** Mỗi miếng là một tháng, miếng càng lớn càng nhiều người chết. Biểu đồ góp phần làm bệnh viện quân đội sạch hơn.",
       "**Un gráfico que todos entendían.** Cada porción es un mes, y una porción más grande significa más muertes. Ayudó a que los hospitales militares fueran más limpios."],
      ["**A school for nurses.** It opened in London in 1860.",
       "**Trường đào tạo y tá.** Trường mở ở London năm 1860.",
       "**Una escuela de enfermeras.** Se abrió en Londres en 1860."]
    ],
    note: ["In 1859 she became the first woman in the Royal Statistical Society.",
      "Năm 1859, bà là người phụ nữ đầu tiên trong Hội Thống kê Hoàng gia Anh.",
      "En 1859 fue la primera mujer en la Real Sociedad de Estadística."],
    portrait: { file: "nightingale-portrait.webp", size: [792, 1100],
      alt: ["Black and white photo: Florence Nightingale","Ảnh chụp đen trắng: Florence Nightingale","Foto en blanco y negro: Florence Nightingale"],
      caption: ["Florence Nightingale, photo by Henry Hering.",
        "Florence Nightingale, ảnh của Henry Hering.",
        "Florence Nightingale, foto de Henry Hering."],
      credit: "Henry Hering · Public domain", link: "https://commons.wikimedia.org/wiki/File:Florence_Nightingale_(H_Hering_NPG_x82368).jpg" },
    work: { file: "nightingale-work.webp", size: [800, 438],
      alt: ["Round graphs with blue, red and black slices: Florence Nightingale","Biểu đồ tròn có các miếng xanh, đỏ và đen: Florence Nightingale","Gráficos redondos con porciones azules, rojas y negras: Florence Nightingale"],
      caption: ["Her real graph. Blue shows deaths from sickness.",
        "Biểu đồ thật của bà. Màu xanh là số người chết vì bệnh.",
        "Su gráfico original. El azul muestra las muertes por enfermedad."],
      credit: "Florence Nightingale · Public domain", link: "https://commons.wikimedia.org/wiki/File:Nightingale-mortality.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Florence Nightingale”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Nightingale/" },
      { title: "“Florence Nightingale”, Wikipedia", link: "https://en.wikipedia.org/wiki/Florence_Nightingale" }
    ]
  },

  "cantor": {
    name: ["Georg Cantor","Georg Cantor","Georg Cantor"],
    dates: ["1845 – 1918 · St. Petersburg, Russia","1845 – 1918 · St. Petersburg, Nga","1845 – 1918 · San Petersburgo, Rusia"],
    life: [
      ["Cantor was born in Russia and grew up in Germany. He taught at the university in Halle for most of his life. His ideas about infinity were so new that some famous mathematicians were strongly against them. He also had times of serious depression.",
       "Cantor sinh ở Nga và lớn lên ở Đức. Phần lớn cuộc đời ông dạy ở đại học tại Halle. Ý tưởng của ông về vô cực mới lạ đến mức một số nhà toán học nổi tiếng phản đối gay gắt. Ông cũng có những thời kỳ trầm cảm nặng.",
       "Cantor nació en Rusia y creció en Alemania. Enseñó casi toda su vida en la universidad de Halle. Sus ideas sobre el infinito eran tan nuevas que algunos matemáticos famosos se opusieron con fuerza. También pasó épocas de depresión grave."]
    ],
    works: [
      ["**Comparing by matching.** If everything has a partner and nothing is left over, there are just as many. So there are as many even numbers as counting numbers.",
       "**So sánh bằng cách ghép đôi.** Nếu cái nào cũng có cặp và không thừa cái nào, thì số lượng bằng nhau. Vì vậy số chẵn nhiều bằng số đếm.",
       "**Comparar por parejas.** Si todo tiene pareja y no sobra nada, hay la misma cantidad. Por eso hay tantos números pares como números de contar."],
      ["**Bigger infinities (1874).** The points on a line can’t be matched with the counting numbers. There are more of them.",
       "**Vô cực lớn hơn (1874).** Các điểm trên một đường thẳng không thể ghép đôi hết với các số đếm. Chúng nhiều hơn.",
       "**Infinitos más grandes (1874).** Los puntos de una recta no se pueden emparejar con los números de contar. Hay más."]
    ],
    note: ["His ideas about sets are used in almost every part of mathematics today.",
      "Ý tưởng của ông về tập hợp ngày nay được dùng trong hầu hết các ngành toán.",
      "Sus ideas sobre los conjuntos se usan hoy en casi todas las ramas de las matemáticas."],
    portrait: { file: "cantor-portrait.webp", size: [800, 1081],
      alt: ["Black and white photo: Georg Cantor","Ảnh chụp đen trắng: Georg Cantor","Foto en blanco y negro: Georg Cantor"],
      caption: ["Georg Cantor.",
        "Georg Cantor.",
        "Georg Cantor."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Georg_Cantor_(Portr%C3%A4t).jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Georg Cantor”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/" },
      { title: "“Georg Cantor”, Wikipedia", link: "https://en.wikipedia.org/wiki/Georg_Cantor" }
    ]
  },

  "ramanujan": {
    name: ["Srinivasa Ramanujan","Srinivasa Ramanujan","Srinivasa Ramanujan"],
    dates: ["1887 – 1920 · Erode, India","1887 – 1920 · Erode, Ấn Độ","1887 – 1920 · Erode, India"],
    life: [
      ["Ramanujan’s family was poor. As a schoolboy he found a book full of math results with almost no explanations, and he taught himself from it. He filled notebooks with his own discoveries. In 1912 he worked as a clerk in an office at the port of Madras.",
       "Gia đình Ramanujan nghèo. Khi còn đi học, cậu tìm được một cuốn sách đầy kết quả toán mà hầu như không giải thích, và tự học từ đó. Cậu ghi kín các cuốn vở bằng những khám phá của mình. Năm 1912, ông làm thư ký ở cảng Madras.",
       "La familia de Ramanujan era pobre. En la escuela encontró un libro lleno de resultados matemáticos casi sin explicaciones y aprendió solo con él. Llenó cuadernos con sus descubrimientos. En 1912 trabajaba como empleado en el puerto de Madrás."],
      ["In 1913 he wrote to G. H. Hardy in England. In 1914 Hardy brought him to Cambridge.",
       "Năm 1913, ông viết thư cho G. H. Hardy ở Anh. Năm 1914, Hardy đưa ông đến Cambridge.",
       "En 1913 escribió a G. H. Hardy, en Inglaterra. En 1914 Hardy lo llevó a Cambridge."]
    ],
    works: [
      ["**1729.** The smallest number that is two positive cubes added together in two ways: 10³ + 9³ and 12³ + 1³.",
       "**1729.** Số nhỏ nhất viết được thành tổng hai số lập phương dương theo hai cách: 10³ + 9³ và 12³ + 1³.",
       "**1729.** El número más pequeño que es suma de dos cubos positivos de dos maneras: 10³ + 9³ y 12³ + 1³."],
      ["**His notebooks.** They are full of formulas. People still study them today.",
       "**Những cuốn vở.** Trong đó đầy các công thức. Đến nay người ta vẫn nghiên cứu chúng.",
       "**Sus cuadernos.** Están llenos de fórmulas. Todavía hoy se estudian."]
    ],
    note: ["He was often ill in England and died in India when he was only 32.",
      "Ở Anh ông thường đau ốm, và ông mất ở Ấn Độ khi mới 32 tuổi.",
      "En Inglaterra estuvo enfermo a menudo, y murió en la India con solo 32 años."],
    portrait: { file: "ramanujan-portrait.webp", size: [800, 1067],
      alt: ["Black and white photo: Srinivasa Ramanujan","Ảnh chụp đen trắng: Srinivasa Ramanujan","Foto en blanco y negro: Srinivasa Ramanujan"],
      caption: ["Ramanujan’s passport photo.",
        "Ảnh hộ chiếu của Ramanujan.",
        "La foto de pasaporte de Ramanujan."],
      credit: "Unknown author, Wikimedia Commons · CC BY 4.0", link: "https://commons.wikimedia.org/wiki/File:Srinivasa_Ramanujan-Add._MS_a94_version2_(cropped).jpg", license: "https://creativecommons.org/licenses/by/4.0" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Srinivasa Ramanujan”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Ramanujan/" },
      { title: "“Srinivasa Ramanujan”, Wikipedia", link: "https://en.wikipedia.org/wiki/Srinivasa_Ramanujan" },
      { title: "“1729 (number)”, Wikipedia", link: "https://en.wikipedia.org/wiki/1729_(number)" }
    ]
  },

  "turing": {
    name: ["Alan Turing","Alan Turing","Alan Turing"],
    dates: ["1912 – 1954 · London, England","1912 – 1954 · London, Anh","1912 – 1954 · Londres, Inglaterra"],
    life: [
      ["In World War Two, Turing worked at Bletchley Park, a secret place where people broke codes. His work helped to read German messages made with the Enigma machine.",
       "Trong Thế chiến thứ hai, Turing làm việc ở Bletchley Park, một nơi bí mật chuyên giải mã. Công việc của ông giúp đọc được các tin nhắn Đức viết bằng máy Enigma.",
       "En la Segunda Guerra Mundial, Turing trabajó en Bletchley Park, un lugar secreto donde se descifraban códigos. Su trabajo ayudó a leer los mensajes alemanes de la máquina Enigma."],
      ["In 1952 he was put on trial for being gay, which was against the law in Britain at that time. He died two years later. In 2009 the British government apologized.",
       "Năm 1952, ông bị đưa ra tòa vì là người đồng tính, điều mà luật Anh khi đó cấm. Hai năm sau ông mất. Năm 2009, chính phủ Anh xin lỗi.",
       "En 1952 lo juzgaron por ser gay, algo que entonces prohibía la ley británica. Murió dos años después. En 2009 el gobierno británico pidió perdón."]
    ],
    works: [
      ["**The idea of a computer (1936).** He described a simple machine that can follow any list of clear steps.",
       "**Ý tưởng về máy tính (1936).** Ông mô tả một chiếc máy đơn giản có thể làm theo bất kỳ dãy bước rõ ràng nào.",
       "**La idea de la computadora (1936).** Describió una máquina sencilla que puede seguir cualquier lista de pasos claros."],
      ["**The Bombe.** A big machine that threw out wrong settings of the Enigma. It built on earlier work from Poland, and Gordon Welchman made it better.",
       "**Máy Bombe.** Chiếc máy lớn loại bỏ các cài đặt sai của Enigma. Nó dựa trên công trình trước đó của Ba Lan, và Gordon Welchman giúp cải tiến.",
       "**La Bombe.** Una gran máquina que descartaba ajustes incorrectos de la Enigma. Se basó en trabajos anteriores de Polonia, y Gordon Welchman la mejoró."],
      ["**Can machines think? (1950)** He wrote about this question long before today’s AI.",
       "**Máy có biết nghĩ không? (1950)** Ông viết về câu hỏi này rất lâu trước khi có AI ngày nay.",
       "**¿Pueden pensar las máquinas? (1950)** Escribió sobre esta pregunta mucho antes de la IA actual."]
    ],
    note: ["Polish mathematicians were the first to break an Enigma code, years before the war.",
      "Các nhà toán học Ba Lan là những người đầu tiên giải được mã Enigma, nhiều năm trước chiến tranh.",
      "Los matemáticos polacos fueron los primeros en descifrar un código Enigma, años antes de la guerra."],
    portrait: { file: "turing-portrait.webp", size: [752, 1002],
      alt: ["Black and white photo: Alan Turing","Ảnh chụp đen trắng: Alan Turing","Foto en blanco y negro: Alan Turing"],
      caption: ["Alan Turing in 1951.",
        "Alan Turing năm 1951.",
        "Alan Turing en 1951."],
      credit: "Elliott & Fry · Public domain", link: "https://commons.wikimedia.org/wiki/File:Alan_turing_header.jpg" },
    work: { file: "turing-work.webp", size: [800, 710],
      alt: ["Black and white photo: Alan Turing","Ảnh chụp đen trắng: Alan Turing","Foto en blanco y negro: Alan Turing"],
      caption: ["A Bombe at Bletchley Park during the war.",
        "Một chiếc máy Bombe ở Bletchley Park trong chiến tranh.",
        "Una Bombe en Bletchley Park durante la guerra."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Wartime_picture_of_a_Bletchley_Park_Bombe.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Alan Turing”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Turing/" },
      { title: "“Alan Turing”, Wikipedia", link: "https://en.wikipedia.org/wiki/Alan_Turing" },
      { title: "“Cryptanalysis of the Enigma”, Wikipedia", link: "https://en.wikipedia.org/wiki/Cryptanalysis_of_the_Enigma" }
    ]
  },

  "johnson": {
    name: ["Katherine Johnson","Katherine Johnson","Katherine Johnson"],
    dates: ["1918 – 2020 · White Sulphur Springs, West Virginia, USA","1918 – 2020 · White Sulphur Springs, West Virginia, Mỹ","1918 – 2020 · White Sulphur Springs, Virginia Occidental, EE. UU."],
    life: [
      ["Johnson loved to count, and she was ready for high school when she was ten. In 1953 she got a job as a “computer.” Back then, that was a person who did calculations by hand. Because of the laws at the time, Black women had to work in a separate office.",
       "Johnson rất thích đếm, và mười tuổi đã sẵn sàng vào trung học. Năm 1953, bà nhận việc làm “máy tính”. Thời đó, đấy là người tính toán bằng tay. Vì luật lúc bấy giờ, phụ nữ da đen phải làm ở văn phòng riêng.",
       "A Johnson le encantaba contar, y a los diez años ya estaba lista para la secundaria. En 1953 consiguió un trabajo de «computadora». Entonces eso era una persona que calculaba a mano. Por las leyes de la época, las mujeres negras trabajaban en una oficina aparte."],
      ["She asked to go to the meetings, where no woman had gone before. She simply said that she had done the work and that she belonged there.",
       "Bà xin vào họp, nơi trước đó chưa có phụ nữ nào. Bà chỉ nói rằng bà đã làm việc ấy, và chỗ của bà là ở đó.",
       "Pidió entrar en las reuniones, donde antes no había ido ninguna mujer. Dijo simplemente que ella había hecho el trabajo y que ese era su lugar."]
    ],
    works: [
      ["**John Glenn’s flight (1962).** Before he circled the Earth, he wanted her to check the electronic computer’s numbers.",
       "**Chuyến bay của John Glenn (1962).** Trước khi bay quanh Trái Đất, ông muốn bà kiểm tra lại các con số của máy tính điện tử.",
       "**El vuelo de John Glenn (1962).** Antes de dar la vuelta a la Tierra, quiso que ella revisara los números de la computadora electrónica."],
      ["**To the moon.** She also worked on the path of Apollo 11 in 1969.",
       "**Lên Mặt Trăng.** Bà cũng góp phần tính đường bay của Apollo 11 năm 1969.",
       "**A la Luna.** También trabajó en la ruta del Apolo 11 en 1969."]
    ],
    note: ["In 2015 she received the Presidential Medal of Freedom. She lived to be 101.",
      "Năm 2015, bà được trao Huân chương Tự do của Tổng thống Mỹ. Bà thọ 101 tuổi.",
      "En 2015 recibió la Medalla Presidencial de la Libertad. Vivió 101 años."],
    portrait: { file: "johnson-portrait.webp", size: [800, 1000],
      alt: ["Black and white photo: Katherine Johnson","Ảnh chụp đen trắng: Katherine Johnson","Foto en blanco y negro: Katherine Johnson"],
      caption: ["Katherine Johnson in 1983.",
        "Katherine Johnson năm 1983.",
        "Katherine Johnson en 1983."],
      credit: "NASA · Public domain", link: "https://commons.wikimedia.org/wiki/File:Katherine_Johnson_1983.jpg" },
    work: { file: "johnson-work.webp", size: [800, 1008],
      alt: ["Black and white photo: Katherine Johnson","Ảnh chụp đen trắng: Katherine Johnson","Foto en blanco y negro: Katherine Johnson"],
      caption: ["At work at NASA, 1966.",
        "Khi làm việc ở NASA, năm 1966.",
        "Trabajando en la NASA, 1966."],
      credit: "Wikimedia Commons · Public domain", link: "https://commons.wikimedia.org/wiki/File:Katherine_Johnson_at_NASA,_in_1966.jpg" },
    sources: [
      { title: "J. J. O’Connor, E. F. Robertson: “Katherine Johnson”, MacTutor, University of St Andrews", link: "https://mathshistory.st-andrews.ac.uk/Biographies/Johnson_Katherine/" },
      { title: "“Katherine Johnson”, Wikipedia", link: "https://en.wikipedia.org/wiki/Katherine_Johnson" }
    ]
  }
};
