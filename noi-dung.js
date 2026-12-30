/* Nội dung app. Mỗi dòng thoại: người nói|câu tiếng Nga|nghĩa tiếng Việt
   Người nói: m = bạn, a = Anya, n = bác Nina, x = Maxim, o = Olga (khách du lịch)
   Dấu ' đặt sau nguyên âm được nhấn. {nam/nữ} = câu đổi theo giới tính người học. */
const WHO={a:{n:'Anya',f:1},n:{n:'Bác Nina',f:1},x:{n:'Maxim',f:0},o:{n:'Olga',f:1}};
const EPS=[
['Hàng xóm mới','a','Двор','“Очень приятно” là câu lịch sự khi mới quen, giống “rất vui được gặp”. Nói xong thường bắt tay.',`a|Приве'т!|Chào bạn!
m|Приве'т!|Chào bạn!
a|Ты {наш но'вый сосе'д/на'ша но'вая сосе'дка}?|Bạn là hàng xóm mới à?
m|Да. Я из Вьетна'ма.|Ừ. Mình từ Việt Nam.
a|Как здо'рово! Меня' зову'т А'ня.|Hay quá! Mình tên là Anya.
m|О'чень прия'тно!|Rất vui được gặp bạn!
a|Мне то'же! До за'втра!|Mình cũng vậy! Mai gặp nhé!
m|До за'втра!|Mai gặp nhé!`],
['Chén trà nhà bác Nina','n','Чай','Bạn bè, người nhỏ tuổi thì nói “ты” và “привет”. Người lớn tuổi hoặc người lạ thì nói “вы” và “здравствуйте”.',`n|Здра'вствуй! Заходи'!|Chào cháu! Vào nhà đi!
m|Здра'вствуйте! Спаси'бо!|Cháu chào bác! Cảm ơn bác!
n|Чай бу'дешь?|Uống trà nhé?
m|Да, с удово'льствием.|Vâng, cháu rất thích ạ.
n|С са'харом и'ли без?|Có đường hay không?
m|Без са'хара, пожа'луйста.|Không đường ạ.
n|Вот пиро'г. Ку'шай!|Bánh đây. Ăn đi cháu!
m|О'чень вку'сно!|Ngon quá ạ!`],
['Ly cà phê đầu tiên','a','Кофе','Gọi món dễ nhất: “Мне …, пожалуйста” (cho tôi …). Thay chữ кофе bằng món nào cũng được.',`a|Что ты бу'дешь?|Bạn uống gì?
m|Мне ко'фе, пожа'луйста.|Cho mình cà phê nhé.
a|С молоко'м?|Có sữa không?
m|Да, с молоко'м.|Có, có sữa.
a|Что-нибу'дь ещё?|Thêm gì nữa không?
m|Нет, э'то всё.|Không, vậy thôi.
a|Сего'дня я угоща'ю!|Hôm nay mình mời!
m|Пра'вда? Спаси'бо!|Thật à? Cảm ơn bạn!`],
['Chú tài xế vui tính','x','Такси','“Можно …?” là câu xin phép vạn năng: Можно картой? (trả thẻ được không?), Можно войти? (vào được không?).',`x|До'брый день! Куда' е'дем?|Chào bạn! Mình đi đâu?
m|На вокза'л, пожа'луйста.|Cho tôi ra ga tàu.
x|Хорошо'. Вы отку'да?|Được. Bạn từ đâu đến?
m|Я из Вьетна'ма.|Tôi từ Việt Nam.
x|Вы хорошо' говори'те по-ру'сски!|Bạn nói tiếng Nga giỏi đấy!
m|Спаси'бо, я ещё учу'сь.|Cảm ơn, tôi vẫn đang học.
x|Прие'хали! Три'ста рубле'й.|Đến rồi! Ba trăm rúp.
m|Мо'жно ка'ртой?|Trả bằng thẻ được không?`],
['Mặc cả ngoài chợ','n','Рынок','Thêm đuôi -вато cho nhẹ lời: дорого là “đắt”, дороговато là “hơi đắt”, nghe đỡ gắt hơn khi mặc cả.',`n|Попро'буй, я'блоки сла'дкие!|Nếm thử đi, táo ngọt lắm!
m|Ско'лько сто'ят я'блоки?|Táo bao nhiêu tiền ạ?
n|Сто рубле'й кило'.|Một trăm rúp một ký.
m|Дорогова'то. А деше'вле мо'жно?|Hơi đắt. Rẻ hơn được không ạ?
n|Ну ла'дно, во'семьдесят.|Thôi được, tám mươi.
m|Да'йте, пожа'луйста, два кило'.|Bác cho cháu hai ký.
n|Что ещё?|Gì nữa không?
m|Э'то всё, спаси'бо.|Vậy thôi ạ, cảm ơn bác.`],
['Tấm ảnh gia đình','a','Семья','Tiếng Nga không cần chữ “là”: Это моя мама, nguyên văn là “Đây mẹ tôi”.',`a|Э'то твоя' семья'?|Đây là gia đình bạn à?
m|Да, э'то моя' ма'ма.|Ừ, đây là mẹ mình.
a|Кака'я краси'вая! А э'то кто?|Đẹp quá! Còn đây là ai?
m|Э'то мой мла'дший брат.|Đây là em trai mình.
a|Ты скуча'ешь по до'му?|Bạn có nhớ nhà không?
m|Иногда' о'чень скуча'ю.|Có lúc nhớ lắm.
a|Не грусти', я ря'дом!|Đừng buồn, có mình đây!
m|Спаси'бо, ты настоя'щий друг!|Cảm ơn, bạn đúng là bạn tốt!`],
['Rủ nhau đi dạo','a','Парк','“Давай!” là câu đồng ý gọn nhất: “đi!”, “ừ!”, “làm thôi!”. “Договорились!” dùng để chốt hẹn.',`a|Кака'я сего'дня пого'да!|Hôm nay trời đẹp ghê!
m|Да, не хо'лодно и не жа'рко.|Ừ, không lạnh cũng không nóng.
a|Ты {свобо'ден/свобо'дна} в суббо'ту?|Thứ bảy bạn rảnh không?
m|Да, а что?|Rảnh, sao thế?
a|Пойдём гуля'ть в парк!|Mình đi dạo công viên đi!
m|Дава'й! Во ско'лько?|Đi! Mấy giờ?
a|В де'сять, у вхо'да в парк.|Mười giờ, ở cổng công viên.
m|Договори'лись!|Chốt vậy nhé!`],
['Lạc đường','x','Метро','Nghe không kịp thì cứ nói “Повторите, пожалуйста” (làm ơn nhắc lại). Đây là câu cứu nguy số một.',`m|Извини'те, где метро'?|Xin lỗi, ga tàu điện ngầm ở đâu ạ?
x|Иди'те пря'мо, пото'м нале'во.|Đi thẳng, rồi rẽ trái.
m|Э'то далеко'?|Có xa không?
x|Нет, пять мину'т пешко'м.|Không, đi bộ năm phút.
m|Повтори'те, пожа'луйста.|Làm ơn nhắc lại giúp tôi.
x|Дава'йте я вас провожу'.|Để tôi dẫn bạn đi.
m|Большо'е вам спаси'бо!|Cảm ơn bạn nhiều lắm!
x|Не' за что!|Có gì đâu!`],
['Chuyện công việc','x','Работа','“Мне нравится” là “tôi thích”. Chỉ vào thứ gì rồi nói “Мне нравится!” là người ta hiểu ngay.',`x|Кем ты рабо'таешь?|Bạn làm nghề gì?
m|Я рабо'таю в о'фисе.|Mình làm văn phòng.
x|Мно'го рабо'ты?|Nhiều việc không?
m|Да, но мне нра'вится.|Nhiều, nhưng mình thích.
x|Когда' ты зака'нчиваешь?|Khi nào bạn xong việc?
m|В пять часо'в.|Lúc năm giờ.
x|Пойдём пото'м поу'жинаем?|Xong đi ăn tối nhé?
m|Дава'й, я угоща'ю!|Đi, mình mời!`],
['Hôm nay hơi mệt','a','Аптека','Đau ở đâu thì nói chỗ đó rồi thêm “болит”: голова болит (đau đầu), живот болит (đau bụng).',`a|Что с тобо'й? Ты {бле'дный/бле'дная}.|Bạn sao thế? Trông xanh xao quá.
m|Мне пло'хо. Голова' боли'т.|Mình không khỏe. Đau đầu.
a|Температу'ра есть?|Có sốt không?
m|Нет, наве'рное, просту'да.|Không, chắc là cảm lạnh.
a|Пей чай и отдыха'й.|Uống trà rồi nghỉ đi.
m|Хорошо'. Спаси'бо за забо'ту.|Ừ. Cảm ơn bạn đã quan tâm.
a|Я схожу' в апте'ку.|Để mình ra tiệm thuốc.
m|Ты о'чень до'брая!|Bạn tốt bụng quá!`],
['Mua áo ấm','n','Куртка','Khen người ta mặc đẹp: “Тебе идёт!” (hợp với bạn đấy). Nói với người lớn tuổi thì đổi thành “Вам идёт!”.',`m|Здра'вствуйте, я ищу' тёплую ку'ртку.|Cháu chào bác, cháu tìm áo khoác ấm.
n|Како'й у тебя' разме'р?|Cháu mặc cỡ nào?
m|Сре'дний. Мо'жно приме'рить?|Cỡ vừa ạ. Cháu thử được không?
n|Коне'чно! Приме'рочная там.|Tất nhiên! Phòng thử đằng kia.
m|Она' мне велика'.|Cái này rộng quá ạ.
n|Вот разме'р поме'ньше.|Đây, cỡ nhỏ hơn.
m|Э'та хорошо' сиди'т.|Cái này vừa đẹp ạ.
n|Тебе' о'чень идёт!|Hợp với cháu lắm!`],
['Kẹt xe rồi!','x','Пробка','“Ничего” nghĩa đen là “không có gì”, dùng để nói “không sao đâu”. Chữ г đọc thành v: ni-chi-VO.',`x|Алло', ты где?|Alô, bạn đang ở đâu?
m|Я в пути'. Тут про'бка.|Mình đang trên đường. Kẹt xe rồi.
x|Ты ско'ро бу'дешь?|Bạn sắp tới chưa?
m|Мину'т че'рез де'сять.|Khoảng mười phút nữa.
x|Не спеши', всё норма'льно.|Đừng vội, không sao cả.
m|Извини', что опа'здываю.|Xin lỗi, mình đến muộn.
x|Ничего', я пока' сде'лаю зака'з.|Không sao, để mình gọi món trước.
m|Хорошо', до встре'чи!|Ừ, lát gặp!`],
['Khách Nga hỏi đường','o','Пляж','Muốn giúp ai, hỏi “Вам помочь?”. Tiễn khách thì “Хорошего дня!” (chúc một ngày tốt lành).',`o|Извини'те, вы говори'те по-ру'сски?|Xin lỗi, bạn có nói tiếng Nga không?
m|Немно'го. Вам помо'чь?|Một chút. Tôi giúp gì được ạ?
o|Где здесь пляж?|Bãi biển ở đâu vậy?
m|Иди'те пря'мо, две мину'ты.|Đi thẳng, hai phút là tới.
o|А где мо'жно поменя'ть де'ньги?|Còn đổi tiền thì ở đâu?
m|В ба'нке, вон там.|Ở ngân hàng, đằng kia kìa.
o|Спаси'бо, вы о'чень помогли'!|Cảm ơn, bạn giúp tôi nhiều quá!
m|Пожа'луйста! Хоро'шего дня!|Không có gì! Chúc một ngày tốt lành!`],
['Khách Nga mua quà','o','Подарки','“Пожалуйста” vừa là “làm ơn”, vừa là “không có gì”, vừa là “mời bạn”. Một chữ dùng được cả ngày.',`o|Ско'лько э'то сто'ит?|Cái này bao nhiêu tiền?
m|Сто ты'сяч до'нгов.|Một trăm nghìn đồng.
o|А ски'дка есть?|Có giảm giá không?
m|За две шту'ки сде'лаю ски'дку.|Mua hai cái tôi giảm cho.
o|Хорошо', беру' две.|Được, tôi lấy hai cái.
m|Вам ну'жен паке'т?|Bạn cần túi không?
o|Да, пожа'луйста.|Có, cho tôi xin.
m|Спаси'бо! Приходи'те ещё!|Cảm ơn! Lần sau lại ghé nhé!`],
['Mời khách ăn phở','o','Кафе','Khách Nga hay hỏi “Это остро?” (có cay không?). Trả lời: “остро” (cay), “не остро” (không cay).',`o|Что вы посове'туете?|Bạn gợi ý món gì?
m|Попро'буйте фо. Э'то суп с лапшо'й.|Bạn thử phở đi. Món nước có bánh sợi.
o|Э'то о'стро?|Có cay không?
m|Нет, совсе'м не о'стро.|Không, không cay chút nào.
o|Отли'чно! И ко'фе со льдо'м.|Tuyệt! Thêm một cà phê đá.
m|Хорошо'! Одну' мину'ту.|Vâng! Chờ một phút nhé.
o|Всё о'чень вку'сно! Счёт, пожа'луйста.|Món nào cũng ngon! Cho tôi tính tiền.
m|Вот счёт. Прия'тного ве'чера!|Hóa đơn đây ạ. Chúc buổi tối vui vẻ!`],
['Đón năm mới','n','Ёлка','Người Nga ăn năm mới to nhất trong năm: có cây thông, quà và món salad Olivier.',`n|С Но'вым го'дом! Заходи'!|Chúc mừng năm mới! Vào nhà đi!
m|С Но'вым го'дом! Э'то вам пода'рок.|Chúc mừng năm mới! Cháu có quà cho bác.
n|Ой, спаси'бо! Сади'сь за стол!|Ôi, cảm ơn cháu! Ngồi vào bàn đi!
m|Как краси'во! Что э'то?|Đẹp quá! Món gì đây ạ?
n|Э'то сала'т оливье'. Попро'буй!|Salad Olivier đấy. Nếm thử đi!
m|Мо'жно ещё немно'го?|Cho cháu thêm một chút được không?
n|Коне'чно! Сча'стья и здоро'вья!|Tất nhiên! Chúc cháu hạnh phúc, mạnh khỏe!
m|И вам всего' са'мого лу'чшего!|Cháu cũng chúc bác mọi điều tốt đẹp nhất!`]
];
/* Nhạc, thơ: chỉ dùng tác phẩm hết bản quyền. syl: âm tiết khớp từng nốt của tune */
const PCS=[
['korob','Коробушка','Dân ca Nga, lời thơ Nekrasov (1861). Bạn sẽ nhận ra ngay: đây là nhạc của trò xếp hình Tetris','x',`Ой, полна', полна' коро'бушка,|Ôi, đầy ắp, đầy ắp chiếc thùng hàng,
Есть и си'тцы и парча'.|Có vải hoa và cả gấm thêu.
Пожале'й, душа'-зазно'бушка,|Hỡi người thương, xin em thương lấy
Молоде'цкого плеча'!|Bờ vai chàng trai gánh nặng này!`,
{b:.42,n:"3 7.:.5+1:.5 2 1:.5+7.:.5 6. 6.:.5+1:.5 3 2:.5 1:.5 7.:1.5 1:.5 2 3 1 6. 6.:2 2:1.5 4:.5 6 5:.5+4:.5 3:1.5 1:.5 3 2:.5 1:.5 7. 7.:.5+1:.5 2 3 1 6. 6.:2",
syl:"Ой,_|пол|на,_|пол|на_|ко|ро|буш|ка,/Есть_|и_|сит|цы_|и_|пар|ча./По|жа|лей,_|ду|ша-|за|зно|буш|ка,/Мо|ло|дец|ко|го_|пле|ча!"}],
['pushkin','Я помню чудное мгновенье','Pushkin, 1825. Bài thơ tình người Nga nào cũng thuộc','a',`Я по'мню чу'дное мгнове'нье:|Tôi nhớ giây phút diệu kỳ:
Передо мно'й яви'лась ты,|Em hiện ra trước mắt tôi,
Как мимолётное виде'нье,|Như một ảo ảnh thoáng qua,
Как ге'ний чи'стой красоты'.|Như thần linh của vẻ đẹp trong ngần.`],
['esenin','Не жалею, не зову, не плачу','Yesenin, 1921. Bài thơ về tuổi trẻ đã qua','x',`Не жале'ю, не зову', не пла'чу,|Tôi không tiếc, không gọi, không khóc,
Всё пройдёт, как с бе'лых я'блонь дым.|Rồi tất cả sẽ qua, như khói trắng hoa táo.
Увяда'нья зо'лотом охва'ченный,|Sắc vàng tàn úa đã phủ lên tôi,
Я не бу'ду бо'льше молоды'м.|Tôi sẽ chẳng còn trẻ lại nữa.`],
['tucngu','Ba câu tục ngữ hay dùng','Nói đúng lúc, người Nga sẽ rất khoái','n',`Ти'ше е'дешь, да'льше бу'дешь.|Đi chậm thì đi được xa. (dục tốc bất đạt)
Без труда' не вы'тащишь и ры'бку из пруда'.|Không chịu khó thì cá trong ao cũng chẳng kéo lên được.
Не име'й сто рубле'й, а име'й сто друзе'й.|Đừng có trăm rúp, hãy có trăm người bạn.`]
];
const HITS=[['Подмоско\'вные вечера\'','Chiều Mát-xcơ-va','Vladimir Troshin','Подмосковные вечера Трошин'],['Катю\'ша','Cachiusa','bài hát thời chiến, 1938','Катюша песня'],['Миллио\'н а\'лых роз','Triệu bông hồng','Alla Pugacheva','Миллион алых роз Пугачева'],['Гру\'ппа кро\'ви','Nhóm máu','ban nhạc rock Kino','Группа крови Кино']];
/* chữ|đọc gần giống|từ ví dụ|nghĩa */
const ABC=[
['Đọc gần như chữ mình','Thấy sao đọc vậy, học trong một phút.',`А а|a|ма'ма|mẹ
О о|ô (không nhấn thì thành a)|о'кна|những cửa sổ
К к|k|кот|con mèo
М м|m|мёд|mật ong
Т т|t|там|ở kia
Е е|ye|е'сли|nếu`],
['Chữ lừa mắt','Nhìn giống chữ mình nhưng đọc khác. Nhớ kỹ sáu chữ này là đỡ nhầm nhất.',`В в|v (không phải b)|вода'|nước
Н н|n (không phải h)|нет|không
Р р|r rung lưỡi (không phải p)|ры'ба|cá
С с|x (không phải c)|суп|món canh
У у|u (không phải y)|у'тро|buổi sáng
Х х|kh (không phải x)|хлеб|bánh mì`],
['Chữ mới, âm quen','Hình lạ nhưng tiếng Việt có sẵn âm.',`Б б|b|брат|anh, em trai
Г г|g|го'род|thành phố
Д д|đ|дом|ngôi nhà
З з|d miền Bắc, rung hơn|зима'|mùa đông
И и|i|и'мя|tên
Й й|i ngắn|чай|trà
Л л|l|ла'мпа|cái đèn
П п|p|парк|công viên
Ф ф|ph|фо'то|tấm ảnh
Ч ч|ch|час|giờ
Э э|e|э'то|đây là
Ы ы|gần giống ưi, nói thật gọn|сыр|phô mai`],
['Chữ mới, âm mới','Bấm nghe vài lần rồi bắt chước miệng.',`Ё ё|yo|ёлка|cây thông
Ю ю|yu|юг|phía nam
Я я|ya|я'блоко|quả táo
Ж ж|như r miền Bắc nhưng cong lưỡi, rung|жа'рко|nóng
Ш ш|s cong lưỡi|шко'ла|trường học
Щ щ|s mềm, kéo dài|борщ|canh củ dền
Ц ц|ts, bật nhanh|цена'|giá tiền
Ь ь|dấu mềm: không đọc, làm mềm chữ trước|день|ngày
Ъ ъ|dấu cứng: ngắt nhẹ giữa hai âm|объе'кт|vật thể`]
];
