(function () {
  'use strict';

  var STORAGE_KEY = 'hoang_hskk_study_v1';
  var CORE_GRAMMARS = ['除了', '把', '给', '被'];
  var PART_META = {
    opening: { label: 'Mở bài', cn: '开头' },
    body: { label: 'Thân bài', cn: '正文' },
    closing: { label: 'Kết bài', cn: '结尾' }
  };
  var PART_ORDER = ['opening', 'body', 'closing'];

  var LESSONS = [
    {
      id: 'co-hoi',
      indexLabel: 'BÀI 01',
      eyebrow: 'BÀI 01 · HSKK',
      tabTitle: 'Cơ hội chuẩn bị',
      tabCn: '有准备的人',
      promptCn: '机会总是留给有准备的人。',
      promptPinyin: 'Jīhuì zǒngshì liú gěi yǒu zhǔnbèi de rén.',
      promptVi: 'Cơ hội luôn dành cho người có sự chuẩn bị.',
      grammarsUsed: ['除了', '给', '被', '把'],
      sentences: [
        {
          id: 'co-hoi-s1',
          num: '01',
          part: 'opening',
          zh: '您好，老师！今天我想说一说“机会总是留给有准备的人”。',
          py: 'Nín hǎo, lǎoshī! Jīntiān wǒ xiǎng shuō yi shuō “Jīhuì zǒngshì liú gěi yǒu zhǔnbèi de rén”.',
          vi: 'Em chào thầy/cô! Hôm nay em muốn nói một chút về câu “Cơ hội luôn dành cho người có sự chuẩn bị”.',
          grammar: []
        },
        {
          id: 'co-hoi-s2',
          num: '02',
          part: 'opening',
          zh: '对大家来说，在学习和工作中，好机会都非常重要。',
          py: 'Duì dàjiā lái shuō, zài xuéxí hé gōngzuò zhōng, hǎo jīhuì dōu fēicháng zhòngyào.',
          vi: 'Đối với mọi người, trong học tập và công việc, những cơ hội tốt đều vô cùng quan trọng.',
          grammar: []
        },
        {
          id: 'co-hoi-s3',
          num: '03',
          part: 'body',
          zh: '我觉得，除了每天努力学习以外，我们还应该多练习，做好准备。',
          py: 'Wǒ juéde, chúle měitiān nǔlì xuéxí yǐwài, wǒmen hái yīnggāi duō liànxí, zuò hǎo zhǔnbèi.',
          vi: 'Em cảm thấy ngoài việc mỗi ngày chăm chỉ học tập ra, chúng ta còn nên luyện tập nhiều hơn và chuẩn bị thật tốt.',
          grammar: ['除了']
        },
        {
          id: 'co-hoi-s4',
          num: '04',
          part: 'body',
          zh: '做好准备可以给我们带来更多好机会，也能让我们遇到问题的时候更有办法。',
          py: 'Zuò hǎo zhǔnbèi kěyǐ gěi wǒmen dàilái gèng duō hǎo jīhuì, yě néng ràng wǒmen yùdào wèntí de shíhou gèng yǒu bànfǎ.',
          vi: 'Chuẩn bị tốt có thể mang lại cho chúng ta nhiều cơ hội tốt hơn, cũng có thể giúp chúng ta dễ tìm ra cách giải quyết hơn khi gặp vấn đề.',
          grammar: ['给']
        },
        {
          id: 'co-hoi-s5',
          num: '05',
          part: 'body',
          zh: '如果没有做好准备，机会就很容易被别人拿走。',
          py: 'Rúguǒ méiyǒu zuò hǎo zhǔnbèi, jīhuì jiù hěn róngyì bèi biérén ná zǒu.',
          vi: 'Nếu không chuẩn bị tốt, cơ hội sẽ rất dễ bị người khác lấy mất.',
          grammar: ['被']
        },
        {
          id: 'co-hoi-s6',
          num: '06',
          part: 'body',
          zh: '记得上高中的时候，考试以前我每天都很努力，认真地把学过的东西都复习了很多次。',
          py: 'Jìde shàng gāozhōng de shíhou, kǎoshì yǐqián wǒ měitiān dōu hěn nǔlì, rènzhēn de bǎ xué guo de dōngxi dōu fùxí le hěn duō cì.',
          vi: 'Em nhớ hồi học cấp 3, trước kỳ thi ngày nào em cũng rất chăm chỉ, ôn tập kỹ càng nhiều lần những kiến thức đã học.',
          grammar: ['把'],
          note: {
            type: 'grammar',
            title: 'Ghi chú ngữ pháp câu chữ 把',
            body: 'Câu “认真地把学过的东西都复习了很多次” hoàn toàn chuẩn: S (我) + 把 + O (学过的东西) + V (复习) + 了很多次. Chủ ngữ 我 đã nêu ở vế trước (“考试以前我每天都很努力”), còn tân ngữ sau 把 là sự vật xác định (“学过的东西” — kiến thức đã học), không bắt buộc phải là người.'
          }
        },
        {
          id: 'co-hoi-s7',
          num: '07',
          part: 'body',
          zh: '因为准备得很好，后来参加大学考试的时候，我的成绩非常好。',
          py: 'Yīnwèi zhǔnbèi de hěn hǎo, hòulái cānjiā dàxué kǎoshì de shíhou, wǒ de chéngjì fēicháng hǎo.',
          vi: 'Vì chuẩn bị rất tốt, sau đó khi tham gia kỳ thi đại học, thành tích của em rất tốt.',
          grammar: []
        },
        {
          id: 'co-hoi-s8',
          num: '08',
          part: 'closing',
          zh: '所以说，做好准备对每个人的学习和工作都非常重要。',
          py: 'Suǒyǐ shuō, zuò hǎo zhǔnbèi duì měi ge rén de xuéxí hé gōngzuò dōu fēicháng zhòngyào.',
          vi: 'Vì vậy, chuẩn bị tốt vô cùng quan trọng đối với việc học tập và công việc của mỗi người.',
          grammar: []
        },
        {
          id: 'co-hoi-s9',
          num: '09',
          part: 'closing',
          zh: '对我来说，准备和努力都很有帮助，以后我一定会一直努力学习，认真做好每一件事情。谢谢老师！',
          py: 'Duì wǒ lái shuō, zhǔnbèi hé nǔlì dōu hěn yǒu bāngzhù, yǐhòu wǒ yídìng huì yìzhí nǔlì xuéxí, rènzhēn zuò hǎo měi yí jiàn shìqing. Xièxie lǎoshī!',
          vi: 'Đối với em, sự chuẩn bị và nỗ lực đều rất có ích, sau này em nhất định sẽ luôn chăm chỉ học tập và nghiêm túc làm tốt từng việc một. Em cảm ơn thầy/cô!',
          grammar: []
        }
      ],
      vocab: [
        { id: 'ch-01', zh: '留', pinyin: 'liú', meaning: 'để lại, dành cho' },
        { id: 'ch-02', zh: '准备', pinyin: 'zhǔnbèi', meaning: 'chuẩn bị, sự chuẩn bị' },
        { id: 'ch-03', zh: '努力', pinyin: 'nǔlì', meaning: 'chăm chỉ, nỗ lực' },
        { id: 'ch-04', zh: '应该', pinyin: 'yīnggāi', meaning: 'nên, cần phải' },
        { id: 'ch-05', zh: '练习', pinyin: 'liànxí', meaning: 'luyện tập' },
        { id: 'ch-06', zh: '带来', pinyin: 'dàilái', meaning: 'mang lại, đem lại', note: 'Tách chuẩn từ “带来更”' },
        { id: 'ch-07', zh: '更多', pinyin: 'gèng duō', meaning: 'nhiều hơn', note: 'Tách chuẩn từ “带来更”' },
        { id: 'ch-08', zh: '遇到问题', pinyin: 'yùdào wèntí', meaning: 'gặp vấn đề' },
        { id: 'ch-09', zh: '办法', pinyin: 'bànfǎ', meaning: 'cách, biện pháp' },
        { id: 'ch-10', zh: '容易被', pinyin: 'róngyì bèi', meaning: 'dễ bị' },
        { id: 'ch-11', zh: '考试', pinyin: 'kǎoshì', meaning: 'kỳ thi, thi cử' },
        { id: 'ch-12', zh: '复习', pinyin: 'fùxí', meaning: 'ôn tập' },
        { id: 'ch-13', zh: '次', pinyin: 'cì', meaning: 'lần (lượng từ)' },
        { id: 'ch-14', zh: '参加', pinyin: 'cānjiā', meaning: 'tham gia', note: 'Chuẩn hóa từ “参”' },
        { id: 'ch-15', zh: '成绩', pinyin: 'chéngjì', meaning: 'thành tích, điểm số' },
        { id: 'ch-16', zh: '一定', pinyin: 'yídìng', meaning: 'nhất định' },
        { id: 'ch-17', zh: '一直', pinyin: 'yìzhí', meaning: 'luôn luôn, liên tục' },
        { id: 'ch-18', zh: '一件', pinyin: 'yí jiàn', meaning: 'một (việc)' }
      ]
    },
    {
      id: 'giao-vien',
      indexLabel: 'BÀI 02',
      eyebrow: 'BÀI 02 · HSKK',
      tabTitle: 'Làm giáo viên',
      tabCn: '做老师吗',
      promptCn: '你喜欢做老师吗？为什么？',
      promptPinyin: 'Nǐ xǐhuan zuò lǎoshī ma? Wèishénme?',
      promptVi: 'Bạn có thích làm giáo viên không? Tại sao?',
      grammarsUsed: ['给', '除了', '把'],
      sentences: [
        {
          id: 'giao-vien-s1',
          num: '01',
          part: 'opening',
          zh: '您好，老师！今天我想说一说我喜不喜欢做老师。',
          py: 'Nín hǎo, lǎoshī! Jīntiān wǒ xiǎng shuō yi shuō wǒ xǐ bù xǐhuan zuò lǎoshī.',
          vi: 'Em chào thầy/cô! Hôm nay em muốn nói một chút về việc em có thích làm giáo viên không.',
          grammar: []
        },
        {
          id: 'giao-vien-s2',
          num: '02',
          part: 'opening',
          zh: '对我来说，做老师很有意思，也很重要。',
          py: 'Duì wǒ lái shuō, zuò lǎoshī hěn yǒu yìsi, yě hěn zhòngyào.',
          vi: 'Đối với em, làm giáo viên rất thú vị và cũng rất quan trọng.',
          grammar: []
        },
        {
          id: 'giao-vien-s3',
          num: '03',
          part: 'body',
          zh: '如果有机会，我很想做教课的工作，像在网上教课，或者做家教。',
          py: 'Rúguǒ yǒu jīhuì, wǒ hěn xiǎng zuò jiāokè de gōngzuò, xiàng zài wǎngshàng jiāokè, huòzhě zuò jiājiào.',
          vi: 'Nếu có cơ hội, em rất muốn làm những công việc liên quan đến dạy học, như dạy học trên mạng hoặc làm gia sư.',
          grammar: []
        },
        {
          id: 'giao-vien-s4',
          num: '04',
          part: 'body',
          zh: '我很喜欢帮助别人，看到学生学得越来越好，这给我带来了很多快乐。',
          py: 'Wǒ hěn xǐhuan bāngzhù biérén, kàndào xuésheng xué de yuè lái yuè hǎo, zhè gěi wǒ dàilái le hěn duō kuàilè.',
          vi: 'Em rất thích giúp đỡ người khác, nhìn thấy học sinh học ngày càng tiến bộ, điều này mang lại cho em rất nhiều niềm vui.',
          grammar: ['给']
        },
        {
          id: 'giao-vien-s5',
          num: '05',
          part: 'body',
          zh: '除了帮助学生以外，教课的时候，我自己也能学到很多新东西。',
          py: 'Chúle bāngzhù xuésheng yǐwài, jiāokè de shíhou, wǒ zìjǐ yě néng xuédào hěn duō xīn dōngxi.',
          vi: 'Ngoài việc giúp đỡ học sinh ra, khi dạy học, bản thân em cũng có thể học được rất nhiều điều mới.',
          grammar: ['除了']
        },
        {
          id: 'giao-vien-s6',
          num: '06',
          part: 'body',
          zh: '以前我在网上教过国际象棋，我的学生很多都是小学生。',
          py: 'Yǐqián wǒ zài wǎngshàng jiāo guo guójì xiàngqí, wǒ de xuésheng hěn duō dōu shì xiǎoxuéshēng.',
          vi: 'Trước đây em từng dạy cờ vua trên mạng, học sinh của em rất nhiều bạn là học sinh tiểu học.',
          grammar: []
        },
        {
          id: 'giao-vien-s7',
          num: '07',
          part: 'body',
          zh: '那时候，我经常想办法把他们不懂的地方讲清楚，看到他们都懂了，我就非常高兴。',
          py: 'Nà shíhou, wǒ jīngcháng xiǎng bànfǎ bǎ tāmen bù dǒng de dìfang jiǎng qīngchu, kàndào tāmen dōu dǒng le, wǒ jiù fēicháng gāoxìng.',
          vi: 'Lúc đó, em thường nghĩ cách giảng rõ những chỗ các em chưa hiểu, thấy các em đều hiểu rồi thì em vô cùng vui.',
          grammar: ['把']
        },
        {
          id: 'giao-vien-s8',
          num: '08',
          part: 'closing',
          zh: '所以说，老师对每个人的学习都非常重要。',
          py: 'Suǒyǐ shuō, lǎoshī duì měi ge rén de xuéxí dōu fēicháng zhòngyào.',
          vi: 'Vì vậy, giáo viên rất quan trọng đối với việc học của mỗi người.',
          grammar: []
        },
        {
          id: 'giao-vien-s9',
          num: '09',
          part: 'closing',
          zh: '我很喜欢教别人，希望以后有机会能一直做教课的工作。谢谢老师！',
          py: 'Wǒ hěn xǐhuan jiāo biérén, xīwàng yǐhòu yǒu jīhuì néng yìzhí zuò jiāokè de gōngzuò. Xièxie lǎoshī!',
          vi: 'Em rất thích dạy cho người khác, hy vọng sau này có cơ hội có thể tiếp tục làm công việc dạy học. Em cảm ơn thầy/cô!',
          grammar: []
        }
      ],
      vocab: [
        { id: 'gv-01', zh: '意思', pinyin: 'yìsi', meaning: 'thú vị, ý nghĩa (trong 有意思)' },
        { id: 'gv-02', zh: '网上', pinyin: 'wǎngshàng', meaning: 'trên mạng, trực tuyến' },
        {
          id: 'gv-03',
          zh: '教',
          pinyin: 'jiāo',
          meaning: 'dạy (học)',
          note: 'Đọc jiāo (thanh 1) khi là động từ; riêng 家教 đọc jiào',
          skipPrecededBy: ['家']
        },
        { id: 'gv-04', zh: '或者', pinyin: 'huòzhě', meaning: 'hoặc là' },
        { id: 'gv-05', zh: '快乐', pinyin: 'kuàilè', meaning: 'niềm vui, vui vẻ' },
        { id: 'gv-06', zh: '自己', pinyin: 'zìjǐ', meaning: 'bản thân, tự mình' },
        { id: 'gv-07', zh: '国际象棋', pinyin: 'guójì xiàngqí', meaning: 'cờ vua', note: 'Chuẩn hóa từ “际象棋”' },
        { id: 'gv-08', zh: '经常', pinyin: 'jīngcháng', meaning: 'thường xuyên' },
        { id: 'gv-09', zh: '懂', pinyin: 'dǒng', meaning: 'hiểu' },
        { id: 'gv-10', zh: '讲清楚', pinyin: 'jiǎng qīngchu', meaning: 'giảng rõ ràng' },
        { id: 'gv-11', zh: '希望', pinyin: 'xīwàng', meaning: 'hy vọng' }
      ]
    },
    {
      id: 'thoi-quen',
      indexLabel: 'BÀI 03',
      eyebrow: 'BÀI 03 · HSKK',
      tabTitle: 'Thói quen tốt',
      tabCn: '好习惯',
      promptCn: '谈谈一个给你带来好处的习惯。',
      promptPinyin: 'Tántan yí ge gěi nǐ dàilái hǎochu de xíguàn.',
      promptVi: 'Nói về một thói quen đã đem lại lợi ích cho bạn.',
      grammarsUsed: ['给', '除了', '把'],
      sentences: [
        {
          id: 'thoi-quen-s1',
          num: '01',
          part: 'opening',
          zh: '您好，老师！今天我想说一说一个给我带来好处的习惯——每天写下要做的事情。',
          py: 'Nín hǎo, lǎoshī! Jīntiān wǒ xiǎng shuō yi shuō yí ge gěi wǒ dàilái hǎochu de xíguàn —— měitiān xiěxià yào zuò de shìqing.',
          vi: 'Em chào thầy/cô! Hôm nay em muốn nói một chút về một thói quen đã đem lại lợi ích cho em — viết ra những việc cần làm mỗi ngày.',
          grammar: ['给']
        },
        {
          id: 'thoi-quen-s2',
          num: '02',
          part: 'opening',
          zh: '现在大家工作和学习都很忙，很容易忘记一些事情。',
          py: 'Xiànzài dàjiā gōngzuò hé xuéxí dōu hěn máng, hěn róngyì wàngjì yìxiē shìqing.',
          vi: 'Bây giờ công việc và việc học của mọi người đều rất bận, rất dễ quên một số việc.',
          grammar: []
        },
        {
          id: 'thoi-quen-s3',
          num: '03',
          part: 'body',
          zh: '每天早上，我都会在手机上写下今天要做的事情，做完一件再做下一件。',
          py: 'Měitiān zǎoshang, wǒ dōu huì zài shǒujī shang xiěxià jīntiān yào zuò de shìqing, zuò wán yí jiàn zài zuò xià yí jiàn.',
          vi: 'Mỗi buổi sáng, em đều viết lên điện thoại những việc hôm nay cần làm, làm xong một việc rồi mới làm việc tiếp theo.',
          grammar: []
        },
        {
          id: 'thoi-quen-s4',
          num: '04',
          part: 'body',
          zh: '除了工作和学习以外，我也会写下买东西、还书这些小事情。',
          py: 'Chúle gōngzuò hé xuéxí yǐwài, wǒ yě huì xiěxià mǎi dōngxi, huán shū zhèxiē xiǎo shìqing.',
          vi: 'Ngoài công việc và học tập ra, em cũng viết ra những việc nhỏ như mua đồ, trả sách.',
          grammar: ['除了']
        },
        {
          id: 'thoi-quen-s5',
          num: '05',
          part: 'body',
          zh: '这个习惯给我带来了很多帮助，让我每天都很清楚自己要做什么，不会着急。',
          py: 'Zhège xíguàn gěi wǒ dàilái le hěn duō bāngzhù, ràng wǒ měitiān dōu hěn qīngchu zìjǐ yào zuò shénme, bú huì zháojí.',
          vi: 'Thói quen này đã mang lại cho em rất nhiều sự giúp ích, giúp em mỗi ngày đều biết rõ mình cần làm gì, không bị vội vàng lo lắng.',
          grammar: ['给']
        },
        {
          id: 'thoi-quen-s6',
          num: '06',
          part: 'body',
          zh: '以前我经常因为事情太多，忘记买家里要用的东西，或者忘记给朋友回电话。',
          py: 'Yǐqián wǒ jīngcháng yīnwèi shìqing tài duō, wàngjì mǎi jiālǐ yào yòng de dōngxi, huòzhě wàngjì gěi péngyou huí diànhuà.',
          vi: 'Trước đây em thường xuyên vì quá nhiều việc nên quên mua đồ cần dùng trong nhà, hoặc quên gọi điện lại cho bạn bè.',
          grammar: ['给']
        },
        {
          id: 'thoi-quen-s7',
          num: '07',
          part: 'body',
          zh: '后来有了这个习惯，我把要做的事情都写清楚了，现在很少忘记，也觉得放心多了。',
          py: 'Hòulái yǒu le zhège xíguàn, wǒ bǎ yào zuò de shìqing dōu xiě qīngchu le, xiànzài hěn shǎo wàngjì, yě juéde fàngxīn duō le.',
          vi: 'Sau này có thói quen này rồi, em viết rõ ràng hết những việc cần làm, bây giờ rất ít khi quên, cũng cảm thấy yên tâm hơn nhiều.',
          grammar: ['把']
        },
        {
          id: 'thoi-quen-s8',
          num: '08',
          part: 'closing',
          zh: '所以说，每天写下要做的事情对每个人的工作和学习都很有帮助。',
          py: 'Suǒyǐ shuō, měitiān xiěxià yào zuò de shìqing duì měi ge rén de gōngzuò hé xuéxí dōu hěn yǒu bāngzhù.',
          vi: 'Vì vậy, viết ra những việc cần làm mỗi ngày rất có ích cho công việc và học tập của mỗi người.',
          grammar: []
        },
        {
          id: 'thoi-quen-s9',
          num: '09',
          part: 'closing',
          zh: '我觉得这个习惯很简单，也非常好，以后我一定会一直用这个办法。谢谢老师！',
          py: 'Wǒ juéde zhège xíguàn hěn jiǎndān, yě fēicháng hǎo, yǐhòu wǒ yídìng huì yìzhí yòng zhège bànfǎ. Xièxie lǎoshī!',
          vi: 'Em cảm thấy thói quen này rất đơn giản và cũng rất tốt, sau này em nhất định sẽ luôn dùng cách này. Em cảm ơn thầy/cô!',
          grammar: []
        }
      ],
      vocab: [
        { id: 'tq-01', zh: '好处', pinyin: 'hǎochu', meaning: 'lợi ích, điểm tốt', note: 'Chuẩn hóa từ “处”' },
        { id: 'tq-02', zh: '习惯', pinyin: 'xíguàn', meaning: 'thói quen' },
        { id: 'tq-03', zh: '容易', pinyin: 'róngyì', meaning: 'dễ dàng, dễ' },
        { id: 'tq-04', zh: '一件', pinyin: 'yí jiàn', meaning: 'một (việc)' },
        { id: 'tq-05', zh: '再', pinyin: 'zài', meaning: 'rồi mới, sau đó lại' },
        { id: 'tq-06', zh: '买东西', pinyin: 'mǎi dōngxi', meaning: 'mua đồ' },
        { id: 'tq-07', zh: '还书', pinyin: 'huán shū', meaning: 'trả sách', note: '还 đọc huán = trả, không đọc hái' },
        { id: 'tq-08', zh: '清楚', pinyin: 'qīngchu', meaning: 'rõ ràng' },
        { id: 'tq-09', zh: '着急', pinyin: 'zháojí', meaning: 'vội vàng, lo lắng' },
        { id: 'tq-10', zh: '经常', pinyin: 'jīngcháng', meaning: 'thường xuyên' },
        { id: 'tq-11', zh: '用的东西', pinyin: 'yòng de dōngxi', meaning: 'đồ cần dùng' },
        { id: 'tq-12', zh: '简单', pinyin: 'jiǎndān', meaning: 'đơn giản' }
      ]
    },
    {
      id: 'xem-bao',
      indexLabel: 'BÀI 04',
      eyebrow: 'BÀI 04 · HSKK',
      tabTitle: 'Xem báo & 油管',
      tabCn: '看报纸与油管',
      promptCn: '你喜欢看报纸吗？',
      promptPinyin: 'Nǐ xǐhuan kàn bàozhǐ ma?',
      promptVi: 'Bạn có thích xem báo không?',
      grammarsUsed: ['给', '除了', '把'],
      sentences: [
        {
          id: 'xem-bao-s1',
          num: '01',
          part: 'opening',
          zh: '您好，老师！今天我想说一说我喜不喜欢看报纸。',
          py: 'Nín hǎo, lǎoshī! Jīntiān wǒ xiǎng shuō yi shuō wǒ xǐ bu xǐhuan kàn bàozhǐ.',
          vi: 'Em chào thầy/cô! Hôm nay em muốn nói một chút về việc em có thích xem báo không.',
          grammar: []
        },
        {
          id: 'xem-bao-s2',
          num: '02',
          part: 'opening',
          zh: '现在我们每天都会看新闻，因为新闻可以帮助大家了解很多新的事情。',
          py: 'Xiànzài wǒmen měitiān dōu huì kàn xīnwén, yīnwèi xīnwén kěyǐ bāngzhù dàjiā liǎojiě hěn duō xīn de shìqing.',
          vi: 'Bây giờ mỗi ngày chúng ta đều xem tin tức, vì tin tức có thể giúp mọi người hiểu biết thêm rất nhiều điều mới.',
          grammar: []
        },
        {
          id: 'xem-bao-s3',
          num: '03',
          part: 'body',
          zh: '其实，我对看报纸的兴趣一般，很少看报纸。',
          py: 'Qíshí, wǒ duì kàn bàozhǐ de xìngqù yìbān, hěn shǎo kàn bàozhǐ.',
          vi: 'Thật ra, em chỉ có hứng thú ở mức bình thường với việc đọc báo, rất ít khi xem báo.',
          grammar: []
        },
        {
          id: 'xem-bao-s4',
          num: '04',
          part: 'body',
          zh: '我更喜欢在油管上看新闻，因为这样又方便，又有意思，还很容易懂。',
          py: 'Wǒ gèng xǐhuan zài Yóuguǎn shàng kàn xīnwén, yīnwèi zhèyàng yòu fāngbiàn, yòu yǒu yìsi, hái hěn róngyì dǒng.',
          vi: 'Em thích xem tin tức trên YouTube hơn, vì như vậy vừa tiện lợi, vừa thú vị, lại còn rất dễ hiểu.',
          grammar: [],
          note: {
            type: 'culture',
            title: 'Ghi chú cách gọi: 油管 (Yóuguǎn)',
            body: '油管 (Yóuguǎn, nghĩa đen “ống dầu”) là cách người Trung Quốc bản địa thường gọi YouTube (kiểu như Google → 谷歌 Gǔgē). Tên chính thức là 优兔 (Yōutù), nhưng nói 油管 trong giao tiếp và thi HSKK rất tự nhiên.'
          }
        },
        {
          id: 'xem-bao-s5',
          num: '05',
          part: 'body',
          zh: '在油管上看新闻也给我带来了很多帮助。',
          py: 'Zài Yóuguǎn shàng kàn xīnwén yě gěi wǒ dàilái le hěn duō bāngzhù.',
          vi: 'Xem tin tức trên YouTube cũng mang lại cho em rất nhiều lợi ích.',
          grammar: ['给']
        },
        {
          id: 'xem-bao-s6',
          num: '06',
          part: 'body',
          zh: '但是，如果有什么大家都很关心的大新闻，除了看油管，我也会用手机看电子报纸，想了解得更清楚。',
          py: 'Dànshì, rúguǒ yǒu shénme dàjiā dōu hěn guānxīn de dà xīnwén, chúle kàn Yóuguǎn, wǒ yě huì yòng shǒujī kàn diànzǐ bàozhǐ, xiǎng liǎojiě de gèng qīngchu.',
          vi: 'Nhưng mà, nếu có tin tức lớn nào mà mọi người đều rất quan tâm, ngoài xem YouTube ra, em cũng sẽ dùng điện thoại đọc báo điện tử vì muốn hiểu rõ ràng hơn.',
          grammar: ['除了']
        },
        {
          id: 'xem-bao-s7',
          num: '07',
          part: 'body',
          zh: '有一次，有一条大家都在说的大新闻，我先在油管上看了一点儿，但是还不太懂。',
          py: 'Yǒu yí cì, yǒu yì tiáo dàjiā dōu zài shuō de dà xīnwén, wǒ xiān zài Yóuguǎn shàng kàn le yìdiǎnr, dànshì hái bú tài dǒng.',
          vi: 'Có một lần, có một tin tức lớn mà mọi người đều đang bàn tán, em xem qua một chút trên YouTube trước nhưng vẫn chưa hiểu rõ lắm.',
          grammar: []
        },
        {
          id: 'xem-bao-s8',
          num: '08',
          part: 'body',
          zh: '后来，我用手机看了电子报纸，很快就把那条新闻看完了，也更清楚这件事情了。',
          py: 'Hòulái, wǒ yòng shǒujī kàn le diànzǐ bàozhǐ, hěn kuài jiù bǎ nà tiáo xīnwén kàn wán le, yě gèng qīngchu zhè jiàn shìqing le.',
          vi: 'Sau đó, em dùng điện thoại đọc báo điện tử, rất nhanh đã đọc xong bản tin đó và cũng hiểu rõ hơn về sự việc này.',
          grammar: ['把']
        },
        {
          id: 'xem-bao-s9',
          num: '09',
          part: 'closing',
          zh: '所以说，每天看新闻、看报纸对每个人都很有帮助。',
          py: 'Suǒyǐ shuō, měitiān kàn xīnwén, kàn bàozhǐ duì měi ge rén dōu hěn yǒu bāngzhù.',
          vi: 'Vì vậy, mỗi ngày xem tin tức, đọc báo đều rất có ích cho mọi người.',
          grammar: []
        },
        {
          id: 'xem-bao-s10',
          num: '10',
          part: 'closing',
          zh: '我觉得看油管和看电子报纸都很好，以后我打算每天都看一点儿新闻，有重要新闻的时候也会多看看电子报纸。谢谢老师！',
          py: 'Wǒ juéde kàn Yóuguǎn hé kàn diànzǐ bàozhǐ dōu hěn hǎo, yǐhòu wǒ dǎsuàn měitiān dōu kàn yìdiǎnr xīnwén, yǒu zhòngyào xīnwén de shíhou yě huì duō kànkan diànzǐ bàozhǐ. Xièxie lǎoshī!',
          vi: 'Em cảm thấy xem YouTube và đọc báo điện tử đều rất tốt, sau này em dự định mỗi ngày đều xem một chút tin tức, khi có tin quan trọng cũng sẽ đọc báo điện tử nhiều hơn. Em cảm ơn thầy/cô!',
          grammar: []
        }
      ],
      vocab: [
        { id: 'xb-01', zh: '更', pinyin: 'gèng', meaning: 'hơn, càng' },
        { id: 'xb-02', zh: '报纸', pinyin: 'bàozhǐ', meaning: 'báo, tờ báo' },
        { id: 'xb-03', zh: '新闻', pinyin: 'xīnwén', meaning: 'tin tức' },
        { id: 'xb-04', zh: '其实', pinyin: 'qíshí', meaning: 'thật ra, thực ra' },
        { id: 'xb-05', zh: '兴趣一般', pinyin: 'xìngqù yìbān', meaning: 'hứng thú bình thường', note: 'Chuẩn hóa từ “趣一般”' },
        { id: 'xb-06', zh: '容易懂', pinyin: 'róngyì dǒng', meaning: 'dễ hiểu' },
        { id: 'xb-07', zh: '关心', pinyin: 'guānxīn', meaning: 'quan tâm' },
        { id: 'xb-08', zh: '电子', pinyin: 'diànzǐ', meaning: 'điện tử (trong 电子报纸)' },
        { id: 'xb-09', zh: '条', pinyin: 'tiáo', meaning: 'bản, mẩu (lượng từ tin tức)' },
        { id: 'xb-10', zh: '这件事情', pinyin: 'zhè jiàn shìqing', meaning: 'sự việc này', note: 'Chuẩn hóa từ “件事情”' },
        { id: 'xb-11', zh: '清楚', pinyin: 'qīngchu', meaning: 'rõ ràng' },
        { id: 'xb-12', zh: '油管', pinyin: 'Yóuguǎn', meaning: 'YouTube', note: 'Cách gọi phổ biến ở TQ; tên chính thức 优兔 (Yōutù)' },
        { id: 'xb-13', zh: '打算', pinyin: 'dǎsuàn', meaning: 'dự định' }
      ]
    }
  ];

  // Lookup maps
  var LESSON_MAP = {};
  var VOCAB_MAP = {};
  var TOTAL_SENTENCES = 0;
  var TOTAL_VOCAB = 0;

  LESSONS.forEach(function (lesson) {
    LESSON_MAP[lesson.id] = lesson;
    TOTAL_SENTENCES += lesson.sentences.length;
    TOTAL_VOCAB += lesson.vocab.length;
    lesson.vocab.forEach(function (v) {
      VOCAB_MAP[v.id] = v;
    });
  });

  // Persistent state
  var state = loadState();

  // Ephemeral runtime UI state
  var ui = {
    revealedSentences: {}, // sentenceId -> true (when maskHanzi is on)
    customMaskedSentences: {}, // sentenceId -> true (when maskHanzi is off and user manually hides a sentence)
    peekedVocab: {}, // vocabId -> true
    quizSessions: {}, // lessonId -> session object
    resetConfirmTimer: null,
    resetConfirming: false,
    popover: {
      vocabId: null,
      anchorEl: null,
      pinned: false,
      hideTimer: null
    },
    tts: {
      supported: false,
      zhVoice: null,
      mode: null, // 'sentence' | 'all' | 'vocab' | null
      activeSentenceId: null,
      allQueue: [],
      allIndex: 0,
      runToken: 0
    }
  };

  // DOM references
  var dom = {};

  function createDefaultState() {
    var mastered = {};
    var matched = {};
    LESSONS.forEach(function (l) {
      mastered[l.id] = [];
      matched[l.id] = [];
    });
    return {
      activeLessonId: LESSONS[0].id,
      prefs: {
        showPinyin: true,
        showVi: true,
        maskHanzi: false,
        highlightVocab: true,
        onlyUnmastered: false,
        vocabHidePinyin: false,
        vocabHideMeaning: false,
        quizHidePinyin: false,
        speechRate: 1
      },
      masteredSentences: mastered,
      matchedVocab: matched
    };
  }

  function loadState() {
    var fallback = createDefaultState();
    try {
      if (!window.localStorage) return fallback;
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fallback;

      if (parsed.activeLessonId && LESSON_MAP[parsed.activeLessonId]) {
        fallback.activeLessonId = parsed.activeLessonId;
      }
      if (parsed.prefs && typeof parsed.prefs === 'object') {
        Object.keys(fallback.prefs).forEach(function (key) {
          if (typeof parsed.prefs[key] === typeof fallback.prefs[key]) {
            fallback.prefs[key] = parsed.prefs[key];
          }
        });
        if (fallback.prefs.speechRate !== 0.75 && fallback.prefs.speechRate !== 1) {
          fallback.prefs.speechRate = 1;
        }
      }
      LESSONS.forEach(function (lesson) {
        var validSentenceIds = {};
        lesson.sentences.forEach(function (s) { validSentenceIds[s.id] = true; });
        var validVocabIds = {};
        lesson.vocab.forEach(function (v) { validVocabIds[v.id] = true; });

        if (parsed.masteredSentences && Array.isArray(parsed.masteredSentences[lesson.id])) {
          fallback.masteredSentences[lesson.id] = uniqueList(parsed.masteredSentences[lesson.id]).filter(function (id) {
            return validSentenceIds[id];
          });
        }
        if (parsed.matchedVocab && Array.isArray(parsed.matchedVocab[lesson.id])) {
          fallback.matchedVocab[lesson.id] = uniqueList(parsed.matchedVocab[lesson.id]).filter(function (id) {
            return validVocabIds[id];
          });
        }
      });
      return fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveState() {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch (e) {
      // Ignore storage quota / privacy mode errors cleanly on file://
    }
  }

  function uniqueList(arr) {
    var seen = {};
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var item = arr[i];
      if (!seen[item]) {
        seen[item] = true;
        out.push(item);
      }
    }
    return out;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function makeDerangement(items) {
    var n = items.length;
    if (n <= 1) return items.slice();

    for (var attempt = 0; attempt < 24; attempt++) {
      var candidate = shuffleArray(items);
      var hasAligned = false;
      for (var i = 0; i < n; i++) {
        if (candidate[i].id === items[i].id) {
          hasAligned = true;
          break;
        }
      }
      if (!hasAligned) return candidate;
    }

    // Deterministic fallback: cyclic shift by 1 guarantees zero aligned slots when n >= 2
    var shifted = items.slice(1);
    shifted.push(items[0]);
    return shifted;
  }

  function getActiveLesson() {
    return LESSON_MAP[state.activeLessonId] || LESSONS[0];
  }

  function isSentenceMastered(lessonId, sentenceId) {
    var list = state.masteredSentences[lessonId] || [];
    return list.indexOf(sentenceId) !== -1;
  }

  function isVocabMatched(lessonId, vocabId) {
    var list = state.matchedVocab[lessonId] || [];
    return list.indexOf(vocabId) !== -1;
  }

  // Highlight grammar marks inside a string segment
  function wrapGrammarText(text, grammars) {
    if (!grammars || grammars.length === 0) return escapeHtml(text);
    var sorted = grammars.slice().sort(function (a, b) { return b.length - a.length; });
    var out = '';
    var i = 0;
    while (i < text.length) {
      var matched = null;
      for (var g = 0; g < sorted.length; g++) {
        if (text.substr(i, sorted[g].length) === sorted[g]) {
          matched = sorted[g];
          break;
        }
      }
      if (matched) {
        out += '<strong class="grammar-mark" data-grammar="' + escapeHtml(matched) + '">' + escapeHtml(matched) + '</strong>';
        i += matched.length;
      } else {
        out += escapeHtml(text.charAt(i));
        i += 1;
      }
    }
    return out;
  }

  // Render Chinese sentence with inline vocab buttons and grammar marks (nesting grammar-mark inside vocab-inline e.g. 容易被)
  function buildSentenceHanziHtml(sentence, lessonVocab) {
    var text = sentence.zh;
    var grammars = sentence.grammar || [];
    var sortedVocab = lessonVocab.slice().sort(function (a, b) { return b.zh.length - a.zh.length; });
    var sortedGrammars = grammars.slice().sort(function (a, b) { return b.length - a.length; });

    var html = '';
    var i = 0;

    while (i < text.length) {
      var vocabHit = null;
      for (var v = 0; v < sortedVocab.length; v++) {
        var item = sortedVocab[v];
        if (text.substr(i, item.zh.length) === item.zh) {
          if (item.skipPrecededBy && i > 0) {
            var prevChar = text.charAt(i - 1);
            if (item.skipPrecededBy.indexOf(prevChar) !== -1) {
              continue;
            }
          }
          vocabHit = item;
          break;
        }
      }

      if (vocabHit) {
        var inner = wrapGrammarText(vocabHit.zh, grammars);
        html += '<button type="button" class="vocab-inline" data-vocab-id="' + escapeHtml(vocabHit.id) + '" title="' +
          escapeHtml(vocabHit.pinyin + ' · ' + vocabHit.meaning) + '">' + inner + '</button>';
        i += vocabHit.zh.length;
        continue;
      }

      var grammarHit = null;
      for (var g = 0; g < sortedGrammars.length; g++) {
        if (text.substr(i, sortedGrammars[g].length) === sortedGrammars[g]) {
          grammarHit = sortedGrammars[g];
          break;
        }
      }

      if (grammarHit) {
        html += '<strong class="grammar-mark" data-grammar="' + escapeHtml(grammarHit) + '">' + escapeHtml(grammarHit) + '</strong>';
        i += grammarHit.length;
        continue;
      }

      html += escapeHtml(text.charAt(i));
      i += 1;
    }

    return html;
  }

  // ==============================
  // TTS (speechSynthesis)
  // ==============================
  function initTTS() {
    try {
      if (typeof window.speechSynthesis === 'undefined' || typeof window.SpeechSynthesisUtterance === 'undefined') {
        ui.tts.supported = false;
        updateTtsStatusPill();
        return;
      }
      ui.tts.supported = true;
      pickZhVoice();
      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = function () {
          pickZhVoice();
          updateTtsStatusPill();
        };
      }
      updateTtsStatusPill();
    } catch (e) {
      ui.tts.supported = false;
      updateTtsStatusPill();
    }
  }

  function pickZhVoice() {
    try {
      var voices = window.speechSynthesis.getVoices() || [];
      var preferred = null;
      for (var i = 0; i < voices.length; i++) {
        var lang = (voices[i].lang || '').toLowerCase().replace('_', '-');
        if (lang === 'zh-cn') {
          preferred = voices[i];
          break;
        }
      }
      if (!preferred) {
        for (var j = 0; j < voices.length; j++) {
          var l = (voices[j].lang || '').toLowerCase();
          if (l.indexOf('zh') === 0) {
            preferred = voices[j];
            break;
          }
        }
      }
      ui.tts.zhVoice = preferred;
    } catch (e) {
      ui.tts.zhVoice = null;
    }
  }

  function updateTtsStatusPill() {
    if (!dom.ttsStatus) return;
    dom.ttsStatus.classList.remove('is-ready', 'is-fallback', 'is-unavailable');
    if (!ui.tts.supported) {
      dom.ttsStatus.classList.add('is-unavailable');
      dom.ttsStatus.textContent = '🔇 Không có TTS';
      dom.ttsStatus.title = 'Trình duyệt này không hỗ trợ đọc mẫu tự động';
      return;
    }
    if (ui.tts.zhVoice) {
      dom.ttsStatus.classList.add('is-ready');
      dom.ttsStatus.textContent = '🔊 zh-CN';
      dom.ttsStatus.title = 'Giọng đọc: ' + (ui.tts.zhVoice.name || ui.tts.zhVoice.lang);
    } else {
      dom.ttsStatus.classList.add('is-fallback');
      dom.ttsStatus.textContent = '🔊 TTS (zh-CN)';
      dom.ttsStatus.title = 'Chưa thấy gói giọng zh-CN riêng; trình duyệt sẽ thử dùng giọng mặc định';
    }
  }

  function stopSpeech() {
    ui.tts.runToken += 1;
    ui.tts.mode = null;
    ui.tts.activeSentenceId = null;
    ui.tts.allQueue = [];
    ui.tts.allIndex = 0;
    try {
      if (ui.tts.supported && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {
      // Safe fallback
    }
    syncSpeakingUI();
  }

  function createUtterance(text) {
    var utter = new window.SpeechSynthesisUtterance(text);
    utter.lang = 'zh-CN';
    utter.rate = state.prefs.speechRate;
    if (ui.tts.zhVoice) {
      utter.voice = ui.tts.zhVoice;
    }
    return utter;
  }

  function speakTextOnce(text, onDone) {
    if (!ui.tts.supported) {
      if (onDone) onDone();
      return;
    }
    var token = ui.tts.runToken;
    try {
      window.speechSynthesis.cancel();
      var utter = createUtterance(text);
      var finished = false;
      var finish = function () {
        if (finished) return;
        finished = true;
        if (token === ui.tts.runToken && onDone) {
          onDone();
        }
      };
      utter.onend = finish;
      utter.onerror = finish;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      if (onDone) onDone();
    }
  }

  function speakVocab(text) {
    stopSpeech();
    if (!ui.tts.supported) return;
    ui.tts.mode = 'vocab';
    speakTextOnce(text, function () {
      ui.tts.mode = null;
    });
  }

  function toggleSpeakSentence(sentence) {
    if (ui.tts.mode === 'sentence' && ui.tts.activeSentenceId === sentence.id) {
      stopSpeech();
      return;
    }
    stopSpeech();
    if (!ui.tts.supported) return;
    ui.tts.mode = 'sentence';
    ui.tts.activeSentenceId = sentence.id;
    syncSpeakingUI();

    speakTextOnce(sentence.zh, function () {
      ui.tts.mode = null;
      ui.tts.activeSentenceId = null;
      syncSpeakingUI();
    });
  }

  function toggleSpeakAll() {
    if (ui.tts.mode === 'all') {
      stopSpeech();
      return;
    }
    stopSpeech();
    if (!ui.tts.supported) return;
    var lesson = getActiveLesson();
    ui.tts.mode = 'all';
    ui.tts.allQueue = lesson.sentences.slice();
    ui.tts.allIndex = 0;
    playNextInAllQueue(ui.tts.runToken);
  }

  function playNextInAllQueue(token) {
    if (token !== ui.tts.runToken || ui.tts.mode !== 'all') return;
    if (ui.tts.allIndex >= ui.tts.allQueue.length) {
      stopSpeech();
      return;
    }
    var sentence = ui.tts.allQueue[ui.tts.allIndex];
    ui.tts.activeSentenceId = sentence.id;
    syncSpeakingUI();

    // Gently bring active sentence into view if off-screen
    var activeCard = dom.sentenceGroups.querySelector('[data-sentence-id="' + sentence.id + '"]');
    if (activeCard && typeof activeCard.scrollIntoView === 'function') {
      try {
        activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } catch (e) {
        // Ignore
      }
    }

    speakTextOnce(sentence.zh, function () {
      if (token !== ui.tts.runToken || ui.tts.mode !== 'all') return;
      ui.tts.allIndex += 1;
      playNextInAllQueue(token);
    });
  }

  function syncSpeakingUI() {
    if (dom.btnSpeakAll) {
      var playingAll = ui.tts.mode === 'all';
      dom.btnSpeakAll.classList.toggle('is-playing', playingAll);
      dom.btnSpeakAll.textContent = playingAll ? '⏹ Dừng đọc' : '🔊 Đọc toàn bài';
    }
    if (!dom.sentenceGroups) return;
    var cards = dom.sentenceGroups.querySelectorAll('.sentence-card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var sid = card.getAttribute('data-sentence-id');
      var isSpeaking = ui.tts.activeSentenceId === sid;
      card.classList.toggle('is-speaking', isSpeaking);
      var btn = card.querySelector('.btn-speak-sentence');
      if (btn) {
        btn.textContent = isSpeaking && ui.tts.mode === 'sentence' ? '⏹ Dừng' : '🔊 Nghe';
      }
    }
  }

  // ==============================
  // POPOVER
  // ==============================
  function clearPopoverTimer() {
    if (ui.popover.hideTimer) {
      window.clearTimeout(ui.popover.hideTimer);
      ui.popover.hideTimer = null;
    }
  }

  function openPopover(vocabId, anchorEl, pinned) {
    var item = VOCAB_MAP[vocabId];
    if (!item || !dom.popover) return;
    clearPopoverTimer();

    ui.popover.vocabId = vocabId;
    ui.popover.anchorEl = anchorEl;
    ui.popover.pinned = Boolean(pinned);

    dom.popoverHanzi.textContent = item.zh;
    dom.popoverPinyin.textContent = item.pinyin;
    dom.popoverMeaning.textContent = item.meaning;
    if (item.note) {
      dom.popoverNote.textContent = item.note;
      dom.popoverNote.classList.remove('is-hidden');
    } else {
      dom.popoverNote.textContent = '';
      dom.popoverNote.classList.add('is-hidden');
    }

    dom.popover.classList.remove('is-hidden');
    positionPopover(anchorEl);
  }

  function positionPopover(anchorEl) {
    if (!anchorEl || !dom.popover || dom.popover.classList.contains('is-hidden')) return;
    var rect = anchorEl.getBoundingClientRect();
    var popRect = dom.popover.getBoundingClientRect();
    var vw = window.innerWidth || document.documentElement.clientWidth;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var pad = 12;
    var gap = 8;

    var popW = popRect.width || 240;
    var popH = popRect.height || 120;

    var left = rect.left + (rect.width - popW) / 2;
    if (left < pad) left = pad;
    if (left + popW > vw - pad) left = Math.max(pad, vw - popW - pad);

    var top = rect.bottom + gap;
    if (top + popH > vh - pad && rect.top - popH - gap >= pad) {
      top = rect.top - popH - gap;
    } else if (top + popH > vh - pad) {
      top = Math.max(pad, vh - popH - pad);
    }

    var computedPos = 'fixed';
    try {
      computedPos = window.getComputedStyle(dom.popover).position || 'fixed';
    } catch (e) {
      computedPos = 'fixed';
    }

    if (computedPos === 'absolute') {
      var offsetParent = dom.popover.offsetParent;
      if (offsetParent && offsetParent !== document.body && offsetParent !== document.documentElement) {
        var parentRect = offsetParent.getBoundingClientRect();
        dom.popover.style.left = Math.round(left - parentRect.left) + 'px';
        dom.popover.style.top = Math.round(top - parentRect.top) + 'px';
      } else {
        dom.popover.style.left = Math.round(left + window.scrollX) + 'px';
        dom.popover.style.top = Math.round(top + window.scrollY) + 'px';
      }
    } else {
      dom.popover.style.left = Math.round(left) + 'px';
      dom.popover.style.top = Math.round(top) + 'px';
    }
  }

  function closePopover() {
    clearPopoverTimer();
    ui.popover.vocabId = null;
    ui.popover.anchorEl = null;
    ui.popover.pinned = false;
    if (dom.popover) {
      dom.popover.classList.add('is-hidden');
    }
  }

  function schedulePopoverHide() {
    if (ui.popover.pinned) return;
    clearPopoverTimer();
    ui.popover.hideTimer = window.setTimeout(function () {
      if (!ui.popover.pinned) {
        closePopover();
      }
    }, 180);
  }

  // ==============================
  // QUIZ ENGINE (5-PAIR ROLLING REFILL)
  // ==============================
  function clearSessionTimers(session) {
    if (!session || !session.timers) return;
    for (var i = 0; i < session.timers.length; i++) {
      window.clearTimeout(session.timers[i]);
    }
    session.timers = [];
  }

  function createQuizSession(lesson, mode, customPool) {
    var existing = ui.quizSessions[lesson.id];
    if (existing) {
      clearSessionTimers(existing);
    }

    var poolSource = (mode === 'mistakes' && customPool && customPool.length > 0)
      ? customPool.slice()
      : lesson.vocab.slice();
    var shuffled = shuffleArray(poolSource);
    var initialCount = Math.min(5, shuffled.length);
    var leftSlots = shuffled.slice(0, initialCount);
    var rightSlots = makeDerangement(leftSlots);
    var queue = shuffled.slice(initialCount);

    var session = {
      lessonId: lesson.id,
      mode: (mode === 'mistakes' && customPool && customPool.length > 0) ? 'mistakes' : 'all',
      total: shuffled.length,
      matchedCount: 0,
      mistakes: 0,
      mistakeIds: [],
      leftSlots: leftSlots,
      rightSlots: rightSlots,
      queue: queue,
      selectedLeftId: null,
      selectedRightId: null,
      isEvaluating: false,
      evalPair: null, // { viId, zhId, status: 'correct' | 'wrong' }
      enteringIds: {},
      feedbackText: 'Chọn 1 nghĩa tiếng Việt (trái) rồi nối với từ tiếng Trung tương ứng (phải).',
      feedbackType: '',
      timers: []
    };

    ui.quizSessions[lesson.id] = session;
    return session;
  }

  function getOrCreateQuizSession(lesson) {
    if (!ui.quizSessions[lesson.id]) {
      return createQuizSession(lesson, 'all');
    }
    return ui.quizSessions[lesson.id];
  }

  function cancelInFlightEval(session) {
    if (!session || !session.isEvaluating) return;
    clearSessionTimers(session);
    // If a correct match was mid-animation when user switched tabs, complete the transition cleanly
    if (session.evalPair && session.evalPair.status === 'correct') {
      finalizeCorrectMatch(session, session.evalPair.viId, session.evalPair.zhId, true);
    } else {
      session.selectedLeftId = null;
      session.selectedRightId = null;
      session.evalPair = null;
      session.isEvaluating = false;
    }
  }

  function handleQuizTileClick(side, vocabId) {
    var lesson = getActiveLesson();
    var session = getOrCreateQuizSession(lesson);
    if (session.isEvaluating || session.leftSlots.length === 0) return;

    if (side === 'vi') {
      if (session.selectedLeftId === vocabId) {
        session.selectedLeftId = null;
      } else {
        session.selectedLeftId = vocabId;
      }
    } else if (side === 'zh') {
      if (session.selectedRightId === vocabId) {
        session.selectedRightId = null;
      } else {
        session.selectedRightId = vocabId;
      }
    }

    if (session.selectedLeftId && session.selectedRightId) {
      evaluateQuizSelection(session);
    } else {
      renderQuiz();
    }
  }

  function evaluateQuizSelection(session) {
    var viId = session.selectedLeftId;
    var zhId = session.selectedRightId;
    session.isEvaluating = true;

    if (viId === zhId) {
      var matchedItem = VOCAB_MAP[viId];
      session.evalPair = { viId: viId, zhId: zhId, status: 'correct' };
      session.feedbackType = 'ok';
      session.feedbackText = matchedItem
        ? '✓ Chính xác! ' + matchedItem.zh + ' (' + matchedItem.pinyin + ') — ' + matchedItem.meaning
        : '✓ Chính xác!';
      renderQuiz();

      var tCorrect = window.setTimeout(function () {
        finalizeCorrectMatch(session, viId, zhId, false);
        if (state.activeLessonId === session.lessonId) {
          renderQuiz();
          renderTabs();
          renderGlobalSummary();
          syncVocabMatchedStates();
        }
      }, 320);
      session.timers.push(tCorrect);
    } else {
      session.mistakes += 1;
      if (session.mistakeIds.indexOf(viId) === -1) session.mistakeIds.push(viId);
      if (session.mistakeIds.indexOf(zhId) === -1) session.mistakeIds.push(zhId);
      session.evalPair = { viId: viId, zhId: zhId, status: 'wrong' };
      session.feedbackType = 'err';
      session.feedbackText = '✕ Chưa khớp! Thử chọn lại cặp khác nhé.';
      renderQuiz();

      var tWrong = window.setTimeout(function () {
        session.selectedLeftId = null;
        session.selectedRightId = null;
        session.evalPair = null;
        session.isEvaluating = false;
        if (state.activeLessonId === session.lessonId) {
          renderQuiz();
        }
      }, 450);
      session.timers.push(tWrong);
    }
  }

  function finalizeCorrectMatch(session, viId, zhId, silent) {
    session.matchedCount += 1;

    // Persist matched vocab progress
    var list = state.matchedVocab[session.lessonId];
    if (list && list.indexOf(viId) === -1) {
      list.push(viId);
      saveState();
    }

    var leftIdx = -1;
    var rightIdx = -1;
    for (var i = 0; i < session.leftSlots.length; i++) {
      if (session.leftSlots[i].id === viId) leftIdx = i;
    }
    for (var j = 0; j < session.rightSlots.length; j++) {
      if (session.rightSlots[j].id === zhId) rightIdx = j;
    }

    session.selectedLeftId = null;
    session.selectedRightId = null;
    session.evalPair = null;
    session.isEvaluating = false;

    if (leftIdx === -1 || rightIdx === -1) return;

    if (session.queue.length > 0) {
      var nextItem = session.queue.shift();
      session.leftSlots[leftIdx] = nextItem;
      session.rightSlots[rightIdx] = nextItem;

      // Avoid placing the newly added pair symmetrically on the same row
      if (session.rightSlots.length >= 2 && leftIdx === rightIdx) {
        var candidates = [];
        for (var k = 0; k < session.rightSlots.length; k++) {
          if (k !== rightIdx) candidates.push(k);
        }
        var swapIdx = candidates[Math.floor(Math.random() * candidates.length)];
        var tmp = session.rightSlots[rightIdx];
        session.rightSlots[rightIdx] = session.rightSlots[swapIdx];
        session.rightSlots[swapIdx] = tmp;
      }

      if (!silent) {
        session.enteringIds[nextItem.id] = true;
        var enterId = nextItem.id;
        var tEnter = window.setTimeout(function () {
          delete session.enteringIds[enterId];
          if (state.activeLessonId === session.lessonId) {
            var tiles = dom.quizArena.querySelectorAll('.match-tile[data-vocab-id="' + enterId + '"]');
            for (var t = 0; t < tiles.length; t++) {
              tiles[t].classList.remove('is-entering');
            }
          }
        }, 360);
        session.timers.push(tEnter);
      }
    } else {
      // Queue exhausted: shrink board 4 -> 3 -> 2 -> 1 -> 0
      session.leftSlots.splice(leftIdx, 1);
      session.rightSlots.splice(rightIdx, 1);

      // Keep the final 2 pairs non-aligned if shrinking happened to align both
      if (session.leftSlots.length === 2 &&
          session.leftSlots[0].id === session.rightSlots[0].id &&
          session.leftSlots[1].id === session.rightSlots[1].id) {
        var swapTmp = session.rightSlots[0];
        session.rightSlots[0] = session.rightSlots[1];
        session.rightSlots[1] = swapTmp;
      }
    }
  }

  // ==============================
  // RENDERING
  // ==============================
  function renderGlobalSummary() {
    var masteredTotal = 0;
    var matchedTotal = 0;
    LESSONS.forEach(function (l) {
      masteredTotal += (state.masteredSentences[l.id] || []).length;
      matchedTotal += (state.matchedVocab[l.id] || []).length;
    });
    dom.globalProgressText.textContent =
      'Đã thuộc ' + masteredTotal + '/' + TOTAL_SENTENCES + ' câu · ' + matchedTotal + '/' + TOTAL_VOCAB + ' từ';
  }

  function renderTabs() {
    var html = '';
    LESSONS.forEach(function (lesson) {
      var mCount = (state.masteredSentences[lesson.id] || []).length;
      var vCount = (state.matchedVocab[lesson.id] || []).length;
      var sTotal = lesson.sentences.length;
      var vTotal = lesson.vocab.length;
      var pct = Math.round(((mCount + vCount) / (sTotal + vTotal)) * 100);
      var isActive = lesson.id === state.activeLessonId;
      var isComplete = mCount === sTotal && vCount === vTotal;

      var cls = 'lesson-tab';
      if (isActive) cls += ' is-active';
      if (isComplete) cls += ' is-complete';

      html +=
        '<button type="button" class="' + cls + '" role="tab" aria-selected="' + (isActive ? 'true' : 'false') +
        '" aria-controls="lesson-workspace" data-lesson-id="' + escapeHtml(lesson.id) + '">' +
          '<div class="tab-top">' +
            '<span class="tab-index">' + escapeHtml(lesson.indexLabel) + '</span>' +
            '<span class="tab-done-mark">' + (isComplete ? '✓ Hoàn tất' : pct + '%') + '</span>' +
          '</div>' +
          '<div class="tab-title">' + escapeHtml(lesson.tabTitle) + '</div>' +
          '<div class="tab-cn">' + escapeHtml(lesson.tabCn) + '</div>' +
          '<div class="tab-meta">' +
            '<span class="tab-stat-sentences">' + mCount + '/' + sTotal + ' câu</span>' +
            '<span class="tab-stat-vocab">' + vCount + '/' + vTotal + ' từ</span>' +
          '</div>' +
          '<div class="tab-progress-track">' +
            '<div class="tab-progress-fill" style="width:' + pct + '%"></div>' +
          '</div>' +
        '</button>';
    });
    dom.lessonTabs.innerHTML = html;
  }

  function renderHero() {
    var lesson = getActiveLesson();
    dom.heroEyebrow.textContent = lesson.eyebrow;
    dom.promptCn.textContent = lesson.promptCn;
    dom.promptPinyin.textContent = lesson.promptPinyin;
    dom.promptVi.textContent = lesson.promptVi;
    dom.navVocabCount.textContent = String(lesson.vocab.length);
    dom.vocabCountBadge.textContent = lesson.vocab.length + ' từ';

    var grammarHtml = '';
    CORE_GRAMMARS.forEach(function (g) {
      var used = lesson.grammarsUsed.indexOf(g) !== -1;
      grammarHtml += '<span class="grammar-chip ' + (used ? 'is-used' : 'is-unused') +
        '" data-grammar="' + escapeHtml(g) + '" title="' +
        (used ? 'Có dùng cấu trúc ' + g + ' trong bài' : 'Bài này không dùng ' + g) + '">' +
        escapeHtml(g) + '</span>';
    });
    dom.heroGrammarList.innerHTML = grammarHtml;
  }

  function syncToolbarControls() {
    // Preference toggle pills
    var pills = document.querySelectorAll('.toggle-pill[data-pref]');
    for (var i = 0; i < pills.length; i++) {
      var pill = pills[i];
      var prefKey = pill.getAttribute('data-pref');
      var isOn = Boolean(state.prefs[prefKey]);
      pill.classList.toggle('is-on', isOn);
      pill.setAttribute('aria-pressed', isOn ? 'true' : 'false');
    }

    // Speed buttons
    var speedBtns = document.querySelectorAll('.speed-btn[data-rate]');
    for (var j = 0; j < speedBtns.length; j++) {
      var rate = parseFloat(speedBtns[j].getAttribute('data-rate'));
      var active = rate === state.prefs.speechRate;
      speedBtns[j].classList.toggle('is-active', active);
      speedBtns[j].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    // Container modifier classes
    dom.sentenceGroups.classList.toggle('hide-pinyin', !state.prefs.showPinyin);
    dom.sentenceGroups.classList.toggle('hide-vi', !state.prefs.showVi);
    dom.sentenceGroups.classList.toggle('mode-mask', state.prefs.maskHanzi);
    dom.sentenceGroups.classList.toggle('hide-vocab-hl', !state.prefs.highlightVocab);

    dom.vocabGrid.classList.toggle('hide-vocab-pinyin', state.prefs.vocabHidePinyin);
    dom.vocabGrid.classList.toggle('hide-vocab-meaning', state.prefs.vocabHideMeaning);

    dom.quizArena.classList.toggle('hide-quiz-pinyin', state.prefs.quizHidePinyin);

    // Lesson sentence mastery counter
    var lesson = getActiveLesson();
    var mCount = (state.masteredSentences[lesson.id] || []).length;
    dom.lessonMasteryCounter.textContent = mCount + ' / ' + lesson.sentences.length + ' câu';
  }

  function renderSentences() {
    var lesson = getActiveLesson();
    var onlyUnmastered = state.prefs.onlyUnmastered;
    var maskAll = state.prefs.maskHanzi;
    var visibleCount = 0;
    var html = '';

    PART_ORDER.forEach(function (partKey) {
      var partSentences = lesson.sentences.filter(function (s) {
        if (s.part !== partKey) return false;
        if (onlyUnmastered && isSentenceMastered(lesson.id, s.id)) return false;
        return true;
      });

      if (partSentences.length === 0) return;
      visibleCount += partSentences.length;

      var meta = PART_META[partKey];
      html +=
        '<div class="part-group" data-part="' + partKey + '">' +
          '<div class="part-header">' +
            '<span class="part-label">' + escapeHtml(meta.label) + '</span>' +
            '<span class="part-label-cn">' + escapeHtml(meta.cn) + '</span>' +
            '<span class="part-count">' + partSentences.length + ' câu</span>' +
          '</div>' +
          '<div class="sentence-list">';

      partSentences.forEach(function (s) {
        var mastered = isSentenceMastered(lesson.id, s.id);
        var speaking = ui.tts.activeSentenceId === s.id;
        var isMasked = maskAll
          ? !ui.revealedSentences[s.id]
          : Boolean(ui.customMaskedSentences[s.id]);
        var isRevealed = maskAll && Boolean(ui.revealedSentences[s.id]);

        var cardCls = 'sentence-card';
        if (mastered) cardCls += ' is-mastered';
        if (speaking) cardCls += ' is-speaking';
        if (isMasked) cardCls += ' is-masked';
        if (isRevealed) cardCls += ' is-revealed';

        var grammarTagsHtml = '';
        if (s.grammar && s.grammar.length > 0) {
          grammarTagsHtml = '<div class="sentence-grammar-tags">';
          s.grammar.forEach(function (g) {
            grammarTagsHtml += '<span class="grammar-badge" data-grammar="' + escapeHtml(g) + '">' + escapeHtml(g) + '</span>';
          });
          grammarTagsHtml += '</div>';
        }

        var revealLabel = isMasked ? '👁 Lật chữ' : '🙈 Che chữ';
        var masterLabel = mastered ? '✓ Đã thuộc' : '○ Đánh dấu thuộc';
        var speakLabel = speaking && ui.tts.mode === 'sentence' ? '⏹ Dừng' : '🔊 Nghe';

        var noteHtml = '';
        if (s.note) {
          var noteCls = 'inline-note ' + (s.note.type === 'culture' ? 'is-culture' : 'is-grammar');
          noteHtml =
            '<aside class="' + noteCls + '">' +
              '<div class="inline-note-title">' + escapeHtml(s.note.title) + '</div>' +
              '<p class="inline-note-body">' + escapeHtml(s.note.body) + '</p>' +
            '</aside>';
        }

        html +=
          '<article class="' + cardCls + '" data-sentence-id="' + escapeHtml(s.id) + '">' +
            '<div class="sentence-meta">' +
              '<div class="sentence-meta-left">' +
                '<span class="sentence-num">' + escapeHtml(s.num) + '</span>' +
                grammarTagsHtml +
              '</div>' +
              '<div class="sentence-actions">' +
                '<button type="button" class="btn-chip btn-speak-sentence" data-sentence-id="' + escapeHtml(s.id) + '">' + speakLabel + '</button>' +
                '<button type="button" class="btn-chip btn-reveal-sentence" data-sentence-id="' + escapeHtml(s.id) + '" aria-pressed="' + (isMasked ? 'true' : 'false') + '">' + revealLabel + '</button>' +
                '<button type="button" class="btn-chip btn-master-toggle" data-sentence-id="' + escapeHtml(s.id) + '" aria-pressed="' + (mastered ? 'true' : 'false') + '">' + masterLabel + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="sentence-body">' +
              '<div class="sentence-hanzi-wrap">' +
                '<p class="sentence-hanzi">' + buildSentenceHanziHtml(s, lesson.vocab) + '</p>' +
                '<div class="mask-overlay" role="button" tabindex="0" data-sentence-id="' + escapeHtml(s.id) + '">Tự nói lại câu này · Bấm để lật chữ Hán</div>' +
              '</div>' +
              '<p class="sentence-pinyin">' + escapeHtml(s.py) + '</p>' +
              '<p class="sentence-vi">' + escapeHtml(s.vi) + '</p>' +
            '</div>' +
            noteHtml +
          '</article>';
      });

      html += '</div></div>';
    });

    if (visibleCount === 0 && onlyUnmastered) {
      html =
        '<div class="empty-state-box">' +
          '<p>Tuyệt vời! Bạn đã đánh dấu thuộc toàn bộ ' + lesson.sentences.length + ' câu trong bài này.</p>' +
          '<button type="button" class="btn btn-outline btn-show-all-sentences">Hiện lại tất cả các câu</button>' +
        '</div>';
    }

    dom.sentenceGroups.innerHTML = html;
    syncToolbarControls();
  }

  function renderVocabList() {
    var lesson = getActiveLesson();
    var html = '';
    lesson.vocab.forEach(function (item) {
      var matched = isVocabMatched(lesson.id, item.id);
      var peeked = Boolean(ui.peekedVocab[item.id]);
      var cls = 'vocab-card';
      if (matched) cls += ' is-matched';
      if (peeked) cls += ' is-peeked';

      html +=
        '<article class="' + cls + '" data-vocab-id="' + escapeHtml(item.id) + '" tabindex="0">' +
          '<div class="vocab-card-top">' +
            '<span class="vocab-card-hanzi">' + escapeHtml(item.zh) + '</span>' +
            '<div class="vocab-card-tools">' +
              '<span class="vocab-status-dot" title="' + (matched ? 'Đã nối đúng trong bài kiểm tra' : 'Chưa hoàn thành trong bài nối từ') + '"></span>' +
              '<button type="button" class="btn-icon btn-speak-vocab" data-vocab-id="' + escapeHtml(item.id) + '" aria-label="Nghe phát âm ' + escapeHtml(item.zh) + '">🔊</button>' +
            '</div>' +
          '</div>' +
          '<p class="vocab-card-pinyin">' + escapeHtml(item.pinyin) + '</p>' +
          '<p class="vocab-card-meaning">' + escapeHtml(item.meaning) + '</p>' +
          (item.note ? '<p class="vocab-card-note">' + escapeHtml(item.note) + '</p>' : '') +
        '</article>';
    });
    dom.vocabGrid.innerHTML = html;
  }

  function syncVocabMatchedStates() {
    var lesson = getActiveLesson();
    var cards = dom.vocabGrid.querySelectorAll('.vocab-card');
    for (var i = 0; i < cards.length; i++) {
      var vid = cards[i].getAttribute('data-vocab-id');
      var matched = isVocabMatched(lesson.id, vid);
      cards[i].classList.toggle('is-matched', matched);
      var dot = cards[i].querySelector('.vocab-status-dot');
      if (dot) {
        dot.title = matched ? 'Đã nối đúng trong bài kiểm tra' : 'Chưa hoàn thành trong bài nối từ';
      }
    }
  }

  function renderQuiz() {
    var lesson = getActiveLesson();
    var session = getOrCreateQuizSession(lesson);

    var pct = session.total > 0 ? Math.round((session.matchedCount / session.total) * 100) : 0;
    dom.quizProgressFill.style.width = pct + '%';
    dom.quizStatMatched.textContent = session.matchedCount + ' / ' + session.total;
    dom.quizStatQueue.textContent = String(session.queue.length);
    dom.quizStatMistakes.textContent = String(session.mistakes);
    dom.quizStatMode.textContent = session.mode === 'mistakes' ? 'Ôn từ sai' : 'Toàn bộ';

    dom.quizFeedback.textContent = session.feedbackText || '';
    dom.quizFeedback.classList.toggle('is-ok', session.feedbackType === 'ok');
    dom.quizFeedback.classList.toggle('is-err', session.feedbackType === 'err');

    var isFinished = session.leftSlots.length === 0;
    dom.quizArena.classList.toggle('is-hidden', isFinished);
    dom.quizComplete.classList.toggle('is-hidden', !isFinished);

    if (isFinished) {
      dom.quizColVi.innerHTML = '';
      dom.quizColZh.innerHTML = '';
      renderQuizComplete(lesson, session);
      return;
    }

    var viHtml = '';
    session.leftSlots.forEach(function (item) {
      var cls = 'match-tile match-tile-vi';
      if (session.selectedLeftId === item.id) cls += ' is-selected';
      if (session.enteringIds[item.id]) cls += ' is-entering';
      if (session.evalPair && session.evalPair.viId === item.id) {
        cls += session.evalPair.status === 'correct' ? ' is-correct' : ' is-wrong';
      }
      viHtml +=
        '<button type="button" class="' + cls + '" data-side="vi" data-vocab-id="' + escapeHtml(item.id) + '">' +
          '<span class="tile-meaning">' + escapeHtml(item.meaning) + '</span>' +
        '</button>';
    });

    var zhHtml = '';
    session.rightSlots.forEach(function (item) {
      var cls = 'match-tile match-tile-zh';
      if (session.selectedRightId === item.id) cls += ' is-selected';
      if (session.enteringIds[item.id]) cls += ' is-entering';
      if (session.evalPair && session.evalPair.zhId === item.id) {
        cls += session.evalPair.status === 'correct' ? ' is-correct' : ' is-wrong';
      }
      zhHtml +=
        '<button type="button" class="' + cls + '" data-side="zh" data-vocab-id="' + escapeHtml(item.id) + '">' +
          '<span class="tile-hanzi">' + escapeHtml(item.zh) + '</span>' +
          '<span class="tile-pinyin">' + escapeHtml(item.pinyin) + '</span>' +
        '</button>';
    });

    dom.quizColVi.innerHTML = viHtml;
    dom.quizColZh.innerHTML = zhHtml;
  }

  function renderQuizComplete(lesson, session) {
    var totalAttempts = session.total + session.mistakes;
    var accuracy = totalAttempts > 0 ? Math.round((session.total / totalAttempts) * 100) : 100;

    dom.quizCompleteTitle.textContent = session.mode === 'mistakes'
      ? 'Đã ôn xong toàn bộ từ vừa nhầm!'
      : 'Xuất sắc! Đã nối hết từ vựng ' + lesson.indexLabel.toLowerCase();

    dom.quizCompleteSummary.textContent =
      'Hoàn thành ' + session.matchedCount + '/' + session.total + ' cặp từ · ' +
      session.mistakes + ' lỗi sai · Độ chính xác ' + accuracy + '%.';

    var mistakeItems = session.mistakeIds
      .map(function (id) { return VOCAB_MAP[id]; })
      .filter(Boolean);

    if (mistakeItems.length > 0) {
      dom.quizCompleteMistakes.classList.remove('is-hidden');
      dom.btnQuizReviewMistakes.classList.remove('is-hidden');
      var chipsHtml = '';
      mistakeItems.forEach(function (item) {
        chipsHtml +=
          '<button type="button" class="mistake-chip" data-vocab-id="' + escapeHtml(item.id) + '" title="Bấm để nghe phát âm">' +
            '<strong>' + escapeHtml(item.zh) + '</strong> ' +
            '<span>(' + escapeHtml(item.pinyin) + ')</span> · ' +
            escapeHtml(item.meaning) +
          '</button>';
      });
      dom.mistakeChipList.innerHTML = chipsHtml;
    } else {
      dom.quizCompleteMistakes.classList.add('is-hidden');
      dom.btnQuizReviewMistakes.classList.add('is-hidden');
      dom.mistakeChipList.innerHTML = '';
    }
  }

  function renderAll() {
    renderGlobalSummary();
    renderTabs();
    renderHero();
    renderSentences();
    renderVocabList();
    renderQuiz();
    syncToolbarControls();
    syncSpeakingUI();
  }

  // ==============================
  // ACTIONS & EVENT HANDLERS
  // ==============================
  function switchLesson(lessonId) {
    if (!LESSON_MAP[lessonId] || lessonId === state.activeLessonId) return;
    stopSpeech();
    closePopover();
    clearResetConfirm();

    // Ensure current quiz session isn't left mid-evaluation
    var prevSession = ui.quizSessions[state.activeLessonId];
    if (prevSession) {
      cancelInFlightEval(prevSession);
    }

    state.activeLessonId = lessonId;
    saveState();
    renderAll();
  }

  function togglePref(prefKey) {
    if (typeof state.prefs[prefKey] !== 'boolean') return;
    state.prefs[prefKey] = !state.prefs[prefKey];

    // Clear per-card overrides when flipping global mask mode so behavior feels intuitive
    if (prefKey === 'maskHanzi') {
      ui.revealedSentences = {};
      ui.customMaskedSentences = {};
    }
    if (prefKey === 'vocabHidePinyin' || prefKey === 'vocabHideMeaning') {
      ui.peekedVocab = {};
    }

    saveState();
    if (prefKey === 'onlyUnmastered' || prefKey === 'maskHanzi') {
      renderSentences();
    } else if (prefKey === 'vocabHidePinyin' || prefKey === 'vocabHideMeaning') {
      renderVocabList();
      syncToolbarControls();
    } else {
      syncToolbarControls();
    }
  }

  function toggleSentenceMastery(sentenceId) {
    var lesson = getActiveLesson();
    var list = state.masteredSentences[lesson.id];
    var idx = list.indexOf(sentenceId);
    if (idx === -1) {
      list.push(sentenceId);
    } else {
      list.splice(idx, 1);
    }
    saveState();
    renderGlobalSummary();
    renderTabs();
    renderSentences();
  }

  function toggleSentenceMask(sentenceId, forceReveal) {
    if (state.prefs.maskHanzi) {
      if (forceReveal) {
        ui.revealedSentences[sentenceId] = true;
      } else {
        ui.revealedSentences[sentenceId] = !ui.revealedSentences[sentenceId];
      }
    } else {
      if (forceReveal) {
        delete ui.customMaskedSentences[sentenceId];
      } else if (ui.customMaskedSentences[sentenceId]) {
        delete ui.customMaskedSentences[sentenceId];
      } else {
        ui.customMaskedSentences[sentenceId] = true;
      }
    }
    renderSentences();
  }

  function clearResetConfirm() {
    if (ui.resetConfirmTimer) {
      window.clearTimeout(ui.resetConfirmTimer);
      ui.resetConfirmTimer = null;
    }
    ui.resetConfirming = false;
    if (dom.btnResetLesson) {
      dom.btnResetLesson.classList.remove('is-confirming');
      dom.btnResetLesson.textContent = 'Đặt lại bài';
    }
  }

  function handleResetLessonClick() {
    if (!ui.resetConfirming) {
      ui.resetConfirming = true;
      dom.btnResetLesson.classList.add('is-confirming');
      dom.btnResetLesson.textContent = 'Bấm lại để xác nhận';
      ui.resetConfirmTimer = window.setTimeout(clearResetConfirm, 3500);
      return;
    }

    clearResetConfirm();
    stopSpeech();
    closePopover();

    var lesson = getActiveLesson();
    state.masteredSentences[lesson.id] = [];
    state.matchedVocab[lesson.id] = [];
    lesson.sentences.forEach(function (s) {
      delete ui.revealedSentences[s.id];
      delete ui.customMaskedSentences[s.id];
    });
    lesson.vocab.forEach(function (v) {
      delete ui.peekedVocab[v.id];
    });
    createQuizSession(lesson, 'all');
    saveState();
    renderAll();
  }

  function bindEvents() {
    // Tabs
    dom.lessonTabs.addEventListener('click', function (e) {
      var tab = e.target.closest('.lesson-tab[data-lesson-id]');
      if (!tab) return;
      switchLesson(tab.getAttribute('data-lesson-id'));
    });

    // Speed switch
    document.querySelector('.speed-switch').addEventListener('click', function (e) {
      var btn = e.target.closest('.speed-btn[data-rate]');
      if (!btn) return;
      var rate = parseFloat(btn.getAttribute('data-rate'));
      if (rate === 0.75 || rate === 1) {
        state.prefs.speechRate = rate;
        saveState();
        syncToolbarControls();
      }
    });

    // Speak all
    dom.btnSpeakAll.addEventListener('click', toggleSpeakAll);

    // All toggle pills (toolbar, vocab, quiz)
    document.getElementById('app').addEventListener('click', function (e) {
      var pill = e.target.closest('.toggle-pill[data-pref]');
      if (!pill) return;
      togglePref(pill.getAttribute('data-pref'));
    });

    // Reset lesson
    dom.btnResetLesson.addEventListener('click', handleResetLessonClick);

    // Sentence interactions (speak, reveal, master, inline vocab click, mask overlay, empty state)
    dom.sentenceGroups.addEventListener('click', function (e) {
      var vocabBtn = e.target.closest('.vocab-inline[data-vocab-id]');
      if (vocabBtn) {
        e.stopPropagation();
        var vid = vocabBtn.getAttribute('data-vocab-id');
        if (ui.popover.pinned && ui.popover.vocabId === vid && ui.popover.anchorEl === vocabBtn) {
          closePopover();
        } else {
          openPopover(vid, vocabBtn, true);
        }
        return;
      }

      var overlay = e.target.closest('.mask-overlay[data-sentence-id]');
      if (overlay) {
        toggleSentenceMask(overlay.getAttribute('data-sentence-id'), true);
        return;
      }

      var speakBtn = e.target.closest('.btn-speak-sentence[data-sentence-id]');
      if (speakBtn) {
        var sid = speakBtn.getAttribute('data-sentence-id');
        var lesson = getActiveLesson();
        var sent = lesson.sentences.find(function (s) { return s.id === sid; });
        if (sent) toggleSpeakSentence(sent);
        return;
      }

      var revealBtn = e.target.closest('.btn-reveal-sentence[data-sentence-id]');
      if (revealBtn) {
        toggleSentenceMask(revealBtn.getAttribute('data-sentence-id'), false);
        return;
      }

      var masterBtn = e.target.closest('.btn-master-toggle[data-sentence-id]');
      if (masterBtn) {
        toggleSentenceMastery(masterBtn.getAttribute('data-sentence-id'));
        return;
      }

      var showAllBtn = e.target.closest('.btn-show-all-sentences');
      if (showAllBtn) {
        state.prefs.onlyUnmastered = false;
        saveState();
        renderSentences();
      }
    });

    // Keyboard reveal for mask-overlay
    dom.sentenceGroups.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var overlay = e.target.closest('.mask-overlay[data-sentence-id]');
      if (!overlay) return;
      e.preventDefault();
      toggleSentenceMask(overlay.getAttribute('data-sentence-id'), true);
    });

    // Hover preview for .vocab-inline on hover-capable devices
    var canHover = false;
    try {
      canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    } catch (e) {
      canHover = false;
    }

    if (canHover) {
      dom.sentenceGroups.addEventListener('mouseover', function (e) {
        if (ui.popover.pinned) return;
        var vocabBtn = e.target.closest('.vocab-inline[data-vocab-id]');
        if (!vocabBtn) return;
        openPopover(vocabBtn.getAttribute('data-vocab-id'), vocabBtn, false);
      });

      dom.sentenceGroups.addEventListener('mouseout', function (e) {
        if (ui.popover.pinned) return;
        var vocabBtn = e.target.closest('.vocab-inline[data-vocab-id]');
        if (!vocabBtn) return;
        if (e.relatedTarget && (vocabBtn.contains(e.relatedTarget) || dom.popover.contains(e.relatedTarget))) {
          return;
        }
        schedulePopoverHide();
      });

      dom.popover.addEventListener('mouseenter', clearPopoverTimer);
      dom.popover.addEventListener('mouseleave', schedulePopoverHide);
    }

    // Popover controls
    dom.popoverSpeak.addEventListener('click', function (e) {
      e.stopPropagation();
      var item = VOCAB_MAP[ui.popover.vocabId];
      if (item) speakVocab(item.zh);
    });
    dom.popoverClose.addEventListener('click', function (e) {
      e.stopPropagation();
      closePopover();
    });
    dom.popover.addEventListener('click', function (e) {
      e.stopPropagation();
    });

    // Close popover on outside click / Escape / reposition on scroll & resize
    document.addEventListener('click', function () {
      if (!dom.popover.classList.contains('is-hidden')) {
        closePopover();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closePopover();
      }
    });
    window.addEventListener('resize', function () {
      if (!dom.popover.classList.contains('is-hidden') && ui.popover.anchorEl) {
        positionPopover(ui.popover.anchorEl);
      }
    });
    window.addEventListener('scroll', function () {
      if (!dom.popover.classList.contains('is-hidden') && ui.popover.anchorEl) {
        positionPopover(ui.popover.anchorEl);
      }
    }, { passive: true });

    // Vocab cards (speak & peek toggle)
    dom.vocabGrid.addEventListener('click', function (e) {
      var speakBtn = e.target.closest('.btn-speak-vocab[data-vocab-id]');
      if (speakBtn) {
        e.stopPropagation();
        var v = VOCAB_MAP[speakBtn.getAttribute('data-vocab-id')];
        if (v) speakVocab(v.zh);
        return;
      }

      var card = e.target.closest('.vocab-card[data-vocab-id]');
      if (!card) return;
      var vid = card.getAttribute('data-vocab-id');
      ui.peekedVocab[vid] = !ui.peekedVocab[vid];
      card.classList.toggle('is-peeked', Boolean(ui.peekedVocab[vid]));
    });

    dom.vocabGrid.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.vocab-card[data-vocab-id]');
      if (!card || e.target.closest('button')) return;
      e.preventDefault();
      var vid = card.getAttribute('data-vocab-id');
      ui.peekedVocab[vid] = !ui.peekedVocab[vid];
      card.classList.toggle('is-peeked', Boolean(ui.peekedVocab[vid]));
    });

    // Quiz arena tile clicks
    dom.quizArena.addEventListener('click', function (e) {
      var tile = e.target.closest('.match-tile[data-side][data-vocab-id]');
      if (!tile) return;
      handleQuizTileClick(tile.getAttribute('data-side'), tile.getAttribute('data-vocab-id'));
    });

    // Quiz restart / replay / review mistakes / mistake chip TTS
    dom.btnQuizRestart.addEventListener('click', function () {
      createQuizSession(getActiveLesson(), 'all');
      renderQuiz();
    });
    dom.btnQuizReplayAll.addEventListener('click', function () {
      createQuizSession(getActiveLesson(), 'all');
      renderQuiz();
    });
    dom.btnQuizReviewMistakes.addEventListener('click', function () {
      var lesson = getActiveLesson();
      var prev = ui.quizSessions[lesson.id];
      var mistakePool = prev
        ? prev.mistakeIds.map(function (id) { return VOCAB_MAP[id]; }).filter(Boolean)
        : [];
      createQuizSession(lesson, 'mistakes', mistakePool);
      renderQuiz();
    });
    dom.mistakeChipList.addEventListener('click', function (e) {
      var chip = e.target.closest('.mistake-chip[data-vocab-id]');
      if (!chip) return;
      var item = VOCAB_MAP[chip.getAttribute('data-vocab-id')];
      if (item) speakVocab(item.zh);
    });
  }

  function cacheDom() {
    dom.globalProgressText = document.getElementById('global-progress-text');
    dom.ttsStatus = document.getElementById('tts-status');
    dom.lessonTabs = document.getElementById('lesson-tabs');
    dom.heroEyebrow = document.getElementById('hero-eyebrow');
    dom.heroGrammarList = document.getElementById('hero-grammar-list');
    dom.promptCn = document.getElementById('prompt-cn');
    dom.promptPinyin = document.getElementById('prompt-pinyin');
    dom.promptVi = document.getElementById('prompt-vi');
    dom.navVocabCount = document.getElementById('nav-vocab-count');
    dom.btnSpeakAll = document.getElementById('btn-speak-all');
    dom.lessonMasteryCounter = document.getElementById('lesson-mastery-counter');
    dom.btnResetLesson = document.getElementById('btn-reset-lesson');
    dom.sentenceGroups = document.getElementById('sentence-groups');
    dom.vocabCountBadge = document.getElementById('vocab-count-badge');
    dom.vocabGrid = document.getElementById('vocab-grid');
    dom.btnQuizRestart = document.getElementById('btn-quiz-restart');
    dom.quizProgressFill = document.getElementById('quiz-progress-fill');
    dom.quizStatMatched = document.getElementById('quiz-stat-matched');
    dom.quizStatQueue = document.getElementById('quiz-stat-queue');
    dom.quizStatMistakes = document.getElementById('quiz-stat-mistakes');
    dom.quizStatMode = document.getElementById('quiz-stat-mode');
    dom.quizFeedback = document.getElementById('quiz-feedback');
    dom.quizArena = document.getElementById('quiz-arena');
    dom.quizColVi = document.getElementById('quiz-col-vi');
    dom.quizColZh = document.getElementById('quiz-col-zh');
    dom.quizComplete = document.getElementById('quiz-complete');
    dom.quizCompleteTitle = document.getElementById('quiz-complete-title');
    dom.quizCompleteSummary = document.getElementById('quiz-complete-summary');
    dom.quizCompleteMistakes = document.getElementById('quiz-complete-mistakes');
    dom.mistakeChipList = document.getElementById('mistake-chip-list');
    dom.btnQuizReplayAll = document.getElementById('btn-quiz-replay-all');
    dom.btnQuizReviewMistakes = document.getElementById('btn-quiz-review-mistakes');
    dom.popover = document.getElementById('vocab-popover');
    dom.popoverHanzi = document.getElementById('popover-hanzi');
    dom.popoverPinyin = document.getElementById('popover-pinyin');
    dom.popoverMeaning = document.getElementById('popover-meaning');
    dom.popoverNote = document.getElementById('popover-note');
    dom.popoverSpeak = document.getElementById('popover-speak');
    dom.popoverClose = document.getElementById('popover-close');
  }

  function init() {
    cacheDom();
    initTTS();
    bindEvents();
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
