// Đọc hiểu (yomimono) dựa trên từ vựng SE.
// Mỗi bài: { id, u (unit), title, p: [đoạn JP], v: [đoạn VN], qs: [{ q, a (đáp án mẫu), av (nghĩa), h (câu trong bài chứa đáp án), kw: [[từ khóa thay thế]...] }] }
// Trong đoạn văn: {mặt chữ|từ SE gốc} hoặc {từ SE} → tô sáng từ SE.
window.READING = [
{ id:'R1', u:'18', title:'【{振り返り会議事メモ}】',
  p:[
   '{日時}：4月10日（金）16時～17時　場所：会議室B',
   '{目的}：新しいアプリの開発チームの{生産性}を{よくする|〜をよくする}こと。',
   '■今月の{成果}：テストで見つかったバグが、先月の半分になりました。わからないことがあったとき、メンバーが{助け合った|助け合う}からです。',
   '■今月の{問題}：お客さんとの会議の{内容}を、チームのみんなが知らないことがありました。{実際}、お客さんに同じ質問を二回したメンバーもいました。',
   '■{改善策}：会議のあとで、必ずメモをチャットに書きます。そして、次の朝、みんなで確認します。',
   '会議の{やり方}を少し変えて、来月もチームワークを{大切にしたい|〜を大切にする}と思います。'],
  v:[
   'Ngày giờ: thứ Sáu 10/4, 16h–17h. Địa điểm: phòng họp B.',
   'Mục đích: nâng cao năng suất của nhóm phát triển ứng dụng mới.',
   '■ Thành quả tháng này: số lỗi phát hiện khi test chỉ còn một nửa so với tháng trước. Vì khi có điều không hiểu, các thành viên đã giúp đỡ lẫn nhau.',
   '■ Vấn đề tháng này: có lúc cả nhóm không biết nội dung cuộc họp với khách hàng. Thực tế, có thành viên đã hỏi khách cùng một câu hai lần.',
   '■ Biện pháp cải thiện: sau cuộc họp nhất định viết ghi chú lên chat. Rồi sáng hôm sau cả nhóm cùng xác nhận.',
   'Thay đổi một chút cách họp, tháng sau cũng muốn coi trọng tinh thần đồng đội.'],
  qs:[
   { q:'今月の成果は何ですか。どうしてそうなりましたか。', a:'テストで見つかったバグが先月の半分になりました。わからないことがあったとき、メンバーが助け合ったからです。', av:'Số lỗi khi test còn một nửa tháng trước, vì khi không hiểu các thành viên đã giúp đỡ nhau.', h:'テストで見つかったバグが、先月の半分になりました', kw:[['半分','はんぶん'],['助け合','たすけあ']] },
   { q:'今月の問題に対して、どんな改善策を考えましたか。', a:'会議のあとで、必ずメモをチャットに書いて、次の朝、みんなで確認します。', av:'Sau cuộc họp nhất định viết ghi chú lên chat, sáng hôm sau cả nhóm cùng xác nhận.', h:'会議のあとで、必ずメモをチャットに書きます', kw:[['メモ'],['チャット'],['確認','かくにん']] }]},

{ id:'R2', u:'18', title:'【チームの約束】',
  p:[
   '私はプロジェクトリーダーです。私のチームには、ベトナム人と日本人のメンバーがいます。チームの{目的}は、お客さんのシステムを期限までに作ることです。',
   'はじめは、みんな自分の仕事だけをしていました。困ったことがあっても、ほかの人に聞きませんでした。{実際}、一人で三日間同じ{問題}を考えていたメンバーもいました。それで、チームの{生産性}が低くなりました。',
   'そこで、毎週金曜日に振り返り会をすることにしました。その週の{成果}と{問題}を話して、みんなで{改善策}を考えます。この{やり方}にしてから、メンバーがよく{助け合う}ようになりました。',
   '今、私たちのチームが一番{大切にしている|〜を大切にする}ことは、「困ったら、すぐ聞く」です。'],
  v:[
   'Tôi là trưởng dự án. Nhóm tôi có thành viên người Việt và người Nhật. Mục đích của nhóm là làm xong hệ thống cho khách đúng hạn.',
   'Lúc đầu, ai cũng chỉ làm việc của mình. Dù gặp khó khăn cũng không hỏi người khác. Thực tế, có thành viên đã một mình suy nghĩ cùng một vấn đề suốt ba ngày. Vì thế năng suất của nhóm bị giảm.',
   'Do đó, chúng tôi quyết định họp đánh giá mỗi thứ Sáu hằng tuần. Nói về thành quả và vấn đề của tuần đó, rồi cả nhóm cùng nghĩ biện pháp cải thiện. Từ khi làm theo cách này, các thành viên đã hay giúp đỡ lẫn nhau.',
   'Bây giờ điều nhóm chúng tôi coi trọng nhất là: "Gặp khó thì hỏi ngay".'],
  qs:[
   { q:'はじめ、チームの生産性が低くなったのはどうしてですか。', a:'みんな自分の仕事だけをしていて、困ったことがあっても、ほかの人に聞かなかったからです。', av:'Vì ai cũng chỉ làm việc của mình, gặp khó cũng không hỏi người khác.', h:'困ったことがあっても、ほかの人に聞きませんでした', kw:[['聞かな','聞きません','きかな','ききません'],['自分の仕事','じぶんのしごと','一人','ひとり']] },
   { q:'振り返り会では、何をしますか。', a:'その週の成果と問題を話して、みんなで改善策を考えます。', av:'Nói về thành quả và vấn đề của tuần, rồi cả nhóm nghĩ biện pháp cải thiện.', h:'その週の成果と問題を話して、みんなで改善策を考えます', kw:[['成果','せいか'],['問題','もんだい'],['改善策','かいぜんさく']] }]},

{ id:'R3', u:'19', title:'【高知県への出張】',
  p:[
   '来週、私は上司と{高知県}へ出張します。お客さんの会社で、新しいシステムの{打ち合わせ}をするためです。',
   'お客さんは、今のシステムの{画面}が小さくて見にくいと言っています。それで、私たちは新しい{画面}を三つ作りました。{打ち合わせ}では、それをお客さんに見せて、意見を聞くつもりです。',
   '出張の予定が決まったので、昨日、お客さんにメールで{連絡しました|連絡する}。お客さんから「ぜひ{四万十川}も見てください」という返事が来ました。日本で一番きれいな川の一つだそうです。',
   '高知県は{カツオ}が有名です。{藁}で焼いた{カツオ}のたたきを食べるのが、とても楽しみです。'],
  v:[
   'Tuần sau tôi đi công tác Kochi cùng cấp trên. Để họp bàn về hệ thống mới tại công ty khách hàng.',
   'Khách nói màn hình của hệ thống hiện tại nhỏ, khó nhìn. Vì vậy chúng tôi đã làm ba màn hình mới. Trong buổi họp, chúng tôi định cho khách xem và hỏi ý kiến.',
   'Vì lịch công tác đã quyết định nên hôm qua tôi đã liên lạc với khách bằng email. Khách trả lời: "Nhất định hãy ngắm cả sông Shimanto nhé". Nghe nói đó là một trong những con sông đẹp nhất Nhật Bản.',
   'Kochi nổi tiếng về cá ngừ vằn. Tôi rất mong được ăn món cá ngừ vằn nướng bằng rơm (tataki).'],
  qs:[
   { q:'どうして高知県へ出張しますか。', a:'お客さんの会社で、新しいシステムの打ち合わせをするためです。', av:'Để họp bàn về hệ thống mới tại công ty khách hàng.', h:'お客さんの会社で、新しいシステムの打ち合わせをするためです', kw:[['打ち合わせ','うちあわせ'],['お客','おきゃく']] },
   { q:'打ち合わせでは、何をするつもりですか。', a:'新しく作った画面をお客さんに見せて、意見を聞くつもりです。', av:'Định cho khách xem màn hình mới làm và hỏi ý kiến.', h:'それをお客さんに見せて、意見を聞くつもりです', kw:[['画面','がめん'],['見せ','みせ'],['意見','いけん']] }]},

{ id:'R4', u:'19', title:'【使いにくいシステム】',
  p:[
   '{高知県}のお客さんから{連絡|連絡する}がありました。私たちが作った注文のシステムが使いにくいそうです。リモート会議で話を聞きましたが、どこが{問題}か、よくわかりませんでした。',
   'それで、次の会議では、お客さんに{画面}を共有してもらいました。お客さんが{実際}に使っているところを見ると、ボタンが多すぎて、どれを押せばいいかわからないことがわかりました。',
   '来週の{打ち合わせ}までに、ボタンを少なくした新しい{画面}を作ります。できたら、すぐチームのみなさんにメールで{連絡します|連絡する}。'],
  v:[
   'Khách hàng ở Kochi đã liên lạc. Nghe nói hệ thống đặt hàng chúng tôi làm khó dùng. Chúng tôi đã nghe qua họp online nhưng không hiểu rõ vấn đề ở đâu.',
   'Vì thế ở buổi họp sau, chúng tôi nhờ khách chia sẻ màn hình. Nhìn khách thực tế sử dụng, chúng tôi hiểu ra là có quá nhiều nút nên không biết bấm nút nào.',
   'Trước buổi họp tuần sau, chúng tôi sẽ làm màn hình mới ít nút hơn. Làm xong sẽ liên lạc ngay với mọi người trong nhóm bằng email.'],
  qs:[
   { q:'お客さんは、システムについて何と言っていますか。', a:'使いにくいと言っています。', av:'Khách nói hệ thống khó dùng.', h:'私たちが作った注文のシステムが使いにくいそうです', kw:[['使いにく','つかいにく']] },
   { q:'画面を共有してもらって、何がわかりましたか。', a:'ボタンが多すぎて、どれを押せばいいかわからないことがわかりました。', av:'Hiểu ra là có quá nhiều nút nên không biết bấm nút nào.', h:'ボタンが多すぎて、どれを押せばいいかわからないことがわかりました', kw:[['ボタン'],['多','おお']] }]},

{ id:'R5', u:'20', title:'【新人研修で学んだこと】',
  p:[
   '私は四月に入社して、一か月間{新人研修}を受けました。研修で一番{大事な}ことは「報連相」だと教えてもらいました。報告・連絡・相談のことです。',
   '研修の最後の週に、先輩に小さいプログラムを作る仕事を{頼まれました|頼む}。{締切}は金曜日でした。でも、木曜日の夜になっても、まだ終わりませんでした。私は「明日の朝までに頑張ろう」と思って、だれにも言いませんでした。',
   '金曜日、私は{締切}に間に合わなくて、{失敗しました|失敗する}。先輩は「{遅れそうなとき}は、すぐ{報告して|報告する}ください。早く知っていたら、{対策}を考えることができました」と言いました。',
   'その{理由}がよくわかったので、今は毎日、仕事の進み具合を先輩に報告しています。'],
  v:[
   'Tôi vào công ty tháng Tư và tham gia đào tạo nhân viên mới một tháng. Trong khóa đào tạo, tôi được dạy điều quan trọng nhất là "Hō-Ren-Sō": báo cáo, liên lạc, trao đổi.',
   'Tuần cuối khóa, tôi được đàn anh nhờ làm một chương trình nhỏ. Hạn chót là thứ Sáu. Nhưng đến tối thứ Năm vẫn chưa xong. Tôi nghĩ "cố đến sáng mai" nên không nói với ai.',
   'Thứ Sáu, tôi không kịp hạn và đã thất bại. Đàn anh nói: "Khi có vẻ sắp trễ thì hãy báo cáo ngay. Nếu biết sớm thì đã có thể nghĩ đối sách."',
   'Vì hiểu rõ lý do đó nên bây giờ hằng ngày tôi báo cáo tiến độ công việc cho đàn anh.'],
  qs:[
   { q:'先輩に頼まれた仕事は、どうなりましたか。', a:'締切の金曜日までに終わりませんでした。（締切に間に合いませんでした。）', av:'Không xong trước hạn chót thứ Sáu (không kịp hạn).', h:'金曜日、私は締切に間に合わなくて、失敗しました', kw:[['間に合','まにあ','終わりませ','終わらな','おわりませ','おわらな']] },
   { q:'先輩は筆者に何と言いましたか。', a:'遅れそうなときは、すぐ報告してください。早く知っていたら、対策を考えることができたと言いました。', av:'Khi sắp trễ hãy báo cáo ngay; nếu biết sớm thì đã nghĩ được đối sách.', h:'遅れそうなときは、すぐ報告してください', kw:[['報告','ほうこく'],['すぐ','早く','はやく']] }]},

{ id:'R6', u:'20', title:'【信用される人になるために】',
  p:[
   '私の会社に、仕事がとても速い人がいます。でも、その人は約束の時間に{遅れてばかりいます|〜てばかりいる}。会議にも、{打ち合わせ}にも、よく遅れます。それで、みんなはその人に大切な仕事を{頼みません|頼む}。',
   '仕事で一番{大事な}のは{信用|信用する}だと思います。{約束を破る}と、だれにも{信用されません|信用する}。どんなに仕事が速くても、{信用|信用する}がなければ、いい仕事はもらえません。',
   '私も新人のころ、上司に何回もしかられました。でも、上司は私のためにしかってくれたのだと思います。今は上司にとても{感謝して|感謝する}います。'],
  v:[
   'Ở công ty tôi có một người làm việc rất nhanh. Nhưng người đó toàn trễ giờ hẹn. Họp hay họp bàn cũng hay đến muộn. Vì vậy mọi người không giao việc quan trọng cho người đó.',
   'Tôi nghĩ điều quan trọng nhất trong công việc là sự tín nhiệm. Nếu thất hứa thì sẽ không được ai tin. Dù làm nhanh đến đâu, không có tín nhiệm thì không nhận được việc tốt.',
   'Hồi còn là nhân viên mới, tôi cũng bị cấp trên mắng nhiều lần. Nhưng tôi nghĩ cấp trên đã mắng vì muốn tốt cho tôi. Giờ tôi rất biết ơn cấp trên.'],
  qs:[
   { q:'どうして、みんなはその人に大切な仕事を頼みませんか。', a:'その人は約束の時間に遅れてばかりいるからです。', av:'Vì người đó toàn trễ giờ hẹn.', h:'その人は約束の時間に遅れてばかりいます', kw:[['遅れ','おくれ'],['ばかり','よく']] },
   { q:'筆者は、仕事で一番大事なのは何だと思っていますか。', a:'信用だと思っています。', av:'Sự tín nhiệm.', h:'仕事で一番大事なのは信用だと思います', kw:[['信用','しんよう']] }]},

{ id:'R7', u:'21', title:'【初めてのお客さん訪問】',
  p:[
   '{ある日}、上司に「来週から、お客さんの{対応|対応する}もし{てほしい|〜て欲しい}」と言われました。私はプログラム開発を{担当して|担当する}いましたが、お客さんと話したことはありませんでした。',
   '初めてお客さんの会社を{訪問した|訪問する}日、とても{緊張しました|緊張する}。お客さんの質問に、うまく答えられませんでした。でも、お客さんは怒らないで、システムについて{丁寧に説明して|丁寧に説明する}くれました。',
   'その日、わからないことを{そのまま}にしないで、すぐ聞くことが大切だとわかりました。'],
  v:[
   'Một ngày nọ, cấp trên nói: "Từ tuần sau, tôi muốn cậu xử lý cả việc với khách hàng". Tôi phụ trách phát triển chương trình nhưng chưa từng nói chuyện với khách.',
   'Ngày đầu tiên đến thăm công ty khách hàng, tôi rất căng thẳng. Tôi không trả lời tốt được câu hỏi của khách. Nhưng khách không giận mà đã giải thích cẩn thận về hệ thống cho tôi.',
   'Hôm đó tôi hiểu ra rằng quan trọng là không để nguyên điều mình không hiểu mà hỏi ngay.'],
  qs:[
   { q:'上司は筆者に何をしてほしいと言いましたか。', a:'お客さんの対応をしてほしいと言いました。', av:'Muốn tôi xử lý (tiếp) khách hàng.', h:'お客さんの対応もしてほしい', kw:[['対応','たいおう']] },
   { q:'初めて訪問した日、お客さんは筆者に何をしてくれましたか。', a:'システムについて丁寧に説明してくれました。', av:'Đã giải thích cẩn thận về hệ thống.', h:'システムについて丁寧に説明してくれました', kw:[['丁寧','ていねい'],['説明','せつめい']] }]},

{ id:'R8', u:'21', title:'【新人を育てる】',
  p:[
   'IT{業界}では、新しい技術がどんどん出てきます。ですから、どの会社も新人を{育てる}ことを大切にしています。',
   '私の部署では、新人に簡単な仕事だけをさせません。先輩と一緒に、お客さんの{対応|対応する}や会議にも出させます。{こうやって}、新人はいろいろな経験をして、早く成長します。',
   '私も新人のとき、先輩にたくさん助けてもらいました。今は、私が新人の教育を{担当して|担当する}います。新人がわからないことを{そのまま}にしないように、毎日「何か質問はありますか」と聞いています。'],
  v:[
   'Trong ngành IT, công nghệ mới liên tục xuất hiện. Vì vậy công ty nào cũng coi trọng việc đào tạo nhân viên mới.',
   'Ở phòng tôi, không chỉ cho nhân viên mới làm việc đơn giản. Họ được cho đi cùng đàn anh xử lý khách hàng và dự họp. Bằng cách này, nhân viên mới có nhiều kinh nghiệm và trưởng thành nhanh.',
   'Hồi mới vào tôi cũng được đàn anh giúp đỡ nhiều. Giờ tôi phụ trách đào tạo nhân viên mới. Để họ không để nguyên điều chưa hiểu, ngày nào tôi cũng hỏi "Có câu hỏi gì không?".'],
  qs:[
   { q:'どうして、どの会社も新人を育てることを大切にしていますか。', a:'IT業界では、新しい技術がどんどん出てくるからです。', av:'Vì trong ngành IT công nghệ mới liên tục xuất hiện.', h:'新しい技術がどんどん出てきます', kw:[['技術','ぎじゅつ'],['新しい','あたらしい']] },
   { q:'筆者は新人のために、毎日何をしていますか。', a:'新人がわからないことをそのままにしないように、「何か質問はありますか」と聞いています。', av:'Hỏi "Có câu hỏi gì không?" để nhân viên mới không để nguyên điều chưa hiểu.', h:'毎日「何か質問はありますか」と聞いています', kw:[['質問','しつもん'],['聞','き']] }]},

{ id:'R9', u:'22', title:'【{日報}】',
  p:[
   '■今日の仕事：お客さんの事務所の{ネットワーク}{障害対応}',
   '■内容：朝、お客さんから「インターネットが使えません」と電話がありました。ネットワーク担当の先輩は{出張中}だったので、私が一人でお客さんの事務所へ行きました。',
   '事務所では、先輩の{指示}を電話で聞きながら{作業しました|作業する}。まず、どの{機械}が{壊れた|壊れる}か{調べました|調べる}。ルーターのランプが赤くなっていたので、新しいルーターに{交換しました|交換する}。',
   '次に、パソコンを{繋いで|繋ぐ}、{コマンド}を{入力しました|入力する}。最後に、インターネットが使えるか{確認しました|確認する}。',
   '■感想：{ケーブル}がたくさんあって、{繋ぐ}ところを{間違えそう|間違える}になりました。次からは、作業の前に写真を撮っておこうと思います。'],
  v:[
   '■ Công việc hôm nay: xử lý sự cố mạng tại văn phòng khách hàng.',
   '■ Nội dung: Buổi sáng khách gọi điện: "Không dùng được Internet". Đàn anh phụ trách mạng đang đi công tác nên tôi một mình đến văn phòng khách.',
   'Ở văn phòng, tôi vừa nghe chỉ thị của đàn anh qua điện thoại vừa thao tác. Trước tiên tôi kiểm tra xem máy nào bị hỏng. Đèn của router chuyển đỏ nên tôi đã thay router mới.',
   'Tiếp theo, tôi nối máy tính và nhập câu lệnh. Cuối cùng xác nhận xem Internet đã dùng được chưa.',
   '■ Cảm nghĩ: Có nhiều cáp nên tôi suýt cắm nhầm chỗ. Từ lần sau, tôi định chụp ảnh trước khi thao tác.'],
  qs:[
   { q:'どうして、筆者が一人でお客さんの事務所へ行きましたか。', a:'ネットワーク担当の先輩が出張中だったからです。', av:'Vì đàn anh phụ trách mạng đang đi công tác.', h:'ネットワーク担当の先輩は出張中だったので', kw:[['出張','しゅっちょう']] },
   { q:'壊れた機械を、どうしましたか。', a:'新しいルーターに交換しました。', av:'Đã thay bằng router mới.', h:'新しいルーターに交換しました', kw:[['交換','こうかん','替え','かえ']] }]},

{ id:'R10', u:'22', title:'【データセンターでの作業】',
  p:[
   '今日は、データセンターでサーバーの{機械}を{交換する}{作業|作業する}をしました。古いサーバーが{壊れそう|壊れる}になっていたからです。',
   '{作業|作業する}の前に、リーダーから{指示}がありました。「{ケーブル}を抜く前に、必ず写真を撮ってください」「{コマンド}は一つずつ{確認して|確認する}から{入力して|入力する}ください」。',
   '私は{ケーブル}を{繋ぐ}ところを{間違えて|間違える}しまいました。でも、写真があったので、すぐに直すことができました。リーダーの{指示}のおかげで、大きい問題にならなくて、よかったです。',
   '仕事のあとで、{日報}を書いて、上司に送りました。'],
  v:[
   'Hôm nay tôi làm công việc thay máy chủ ở trung tâm dữ liệu. Vì máy chủ cũ sắp hỏng.',
   'Trước khi làm, trưởng nhóm đã chỉ thị: "Trước khi rút cáp nhất định phải chụp ảnh", "Câu lệnh hãy xác nhận từng cái rồi mới nhập".',
   'Tôi đã cắm nhầm chỗ cáp. Nhưng vì có ảnh nên đã sửa được ngay. Nhờ chỉ thị của trưởng nhóm mà không thành vấn đề lớn, thật tốt.',
   'Sau giờ làm, tôi viết báo cáo ngày và gửi cho cấp trên.'],
  qs:[
   { q:'リーダーは、ケーブルを抜く前に何をしてくださいと言いましたか。', a:'必ず写真を撮ってくださいと言いました。', av:'Nhất định phải chụp ảnh.', h:'必ず写真を撮ってください', kw:[['写真','しゃしん']] },
   { q:'ケーブルを繋ぐところを間違えたとき、どうしてすぐに直すことができましたか。', a:'写真があったからです。', av:'Vì đã có ảnh chụp.', h:'写真があったので、すぐに直すことができました', kw:[['写真','しゃしん']] }]},

{ id:'R11', u:'23', title:'【大変なお正月】',
  p:[
   '12月30日の{夕方}、{観光業}のお客さんから電話がありました。「ホテルの予約サイトが開きません」。調べてみると、サイトのサーバーが{ハッキングされて|ハッキングされる}いました。',
   '{お正月}は旅行する人が多いです。サイトが早く{直らない|直る}と、お客さんの会社は大きな{損をする}ことになります。それで、私たちのチームはすぐに{復旧作業}を始めました。',
   '1月2日の朝、やっとサイトが{直りました|直る}。三日間ほとんど寝ませんでした。{お正月}に休めなくて、{運が悪い}と思いましたが、お客さんに「ありがとう」と言われて、うれしかったです。'],
  v:[
   'Chiều tối 30/12, khách hàng ngành du lịch gọi điện: "Trang đặt phòng khách sạn không mở được". Kiểm tra thì thấy máy chủ của trang đã bị hack.',
   'Dịp Tết có nhiều người đi du lịch. Nếu trang không được khôi phục sớm, công ty khách sẽ bị thiệt hại lớn. Vì vậy nhóm chúng tôi bắt đầu khôi phục ngay.',
   'Sáng 2/1, cuối cùng trang cũng hoạt động lại. Ba ngày gần như không ngủ. Không được nghỉ Tết, tôi nghĩ thật xui xẻo, nhưng được khách nói "cảm ơn" nên rất vui.'],
  qs:[
   { q:'どうして、お客さんのサイトが開きませんでしたか。', a:'サイトのサーバーがハッキングされていたからです。', av:'Vì máy chủ của trang đã bị hack.', h:'サイトのサーバーがハッキングされていました', kw:[['ハッキング','はっきんぐ']] },
   { q:'どうして、チームはすぐに復旧作業を始めましたか。', a:'お正月は旅行する人が多いので、サイトが早く直らないと、お客さんの会社が大きな損をするからです。', av:'Vì Tết nhiều người đi du lịch, nếu không sửa sớm công ty khách sẽ thiệt hại lớn.', h:'サイトが早く直らないと、お客さんの会社は大きな損をすることになります', kw:[['損','そん'],['旅行','りょこう','直らな','なおらな']] }]},

{ id:'R12', u:'23', title:'【セキュリティの話】',
  p:[
   '去年の{お正月}、ある{観光業}の会社のホームページが{ハッキングされました|ハッキングされる}。パスワードが簡単だったのが{理由}でした。ホームページが{直る}まで五日かかって、その間、お客さんは予約ができませんでした。その会社はとても{損をしました|損をする}。',
   'この話を聞いて、私の会社でも、パスワードを長くて難しいものに変えました。{運が悪い}から問題が起きるのではありません。毎日の準備が大切です。',
   '{復旧作業}はとても大変ですから、問題が起きる前に{対策}をしておきましょう。'],
  v:[
   'Tết năm ngoái, trang web của một công ty du lịch bị hack. Lý do là mật khẩu quá đơn giản. Mất năm ngày trang mới được khôi phục, trong thời gian đó khách không đặt chỗ được. Công ty đó đã bị thiệt hại rất nhiều.',
   'Nghe chuyện này, công ty tôi cũng đã đổi mật khẩu thành loại dài và khó. Vấn đề xảy ra không phải vì xui xẻo. Sự chuẩn bị hằng ngày mới quan trọng.',
   'Việc khôi phục rất vất vả, nên hãy chuẩn bị đối sách trước khi sự cố xảy ra.'],
  qs:[
   { q:'ホームページがハッキングされた理由は何でしたか。', a:'パスワードが簡単だったからです。', av:'Vì mật khẩu đơn giản.', h:'パスワードが簡単だったのが理由でした', kw:[['パスワード','ぱすわーど'],['簡単','かんたん']] },
   { q:'この話を聞いて、筆者の会社は何をしましたか。', a:'パスワードを長くて難しいものに変えました。', av:'Đổi mật khẩu thành loại dài và khó.', h:'パスワードを長くて難しいものに変えました', kw:[['パスワード','ぱすわーど'],['変え','かえ']] }]},

{ id:'R13', u:'24', title:'【{社内報}{コラム}：ダナン出張の{思い出}】',
  p:[
   '三年前、私はベトナムのダナンの病院に{医療}システムを{導入する}仕事を担当しました。ハノイから飛行機でダナンへ{移動しました|移動する}。',
   'ハノイは車とバイクがとても多い{大都市}で、道を渡るのが{危なかった|危ない}です。ダナンは海や山など{自然}がたくさんあって、とてもきれいな町でした。',
   '仕事で困ったのは、{通訳さん}が{ITにあまり詳しくなかった|ITにあまり詳しくない}ことです。専門の言葉がうまく通訳されなかったので、私は絵を描いて説明しました。',
   '大変でしたが、今はいい{思い出}です。'],
  v:[
   'Ba năm trước, tôi phụ trách việc đưa hệ thống y tế vào một bệnh viện ở Đà Nẵng, Việt Nam. Tôi di chuyển từ Hà Nội đến Đà Nẵng bằng máy bay.',
   'Hà Nội là thành phố lớn rất nhiều ô tô và xe máy, sang đường thật nguy hiểm. Đà Nẵng có nhiều thiên nhiên như biển, núi, là một thành phố rất đẹp.',
   'Điều khó khăn trong công việc là phiên dịch viên không rành lắm về IT. Từ chuyên môn không được dịch tốt nên tôi đã vẽ hình để giải thích.',
   'Tuy vất vả nhưng giờ là một kỷ niệm đẹp.'],
  qs:[
   { q:'筆者はベトナムで、何の仕事を担当しましたか。', a:'ダナンの病院に医療システムを導入する仕事です。', av:'Đưa hệ thống y tế vào bệnh viện ở Đà Nẵng.', h:'ダナンの病院に医療システムを導入する仕事を担当しました', kw:[['医療','いりょう'],['導入','どうにゅう']] },
   { q:'仕事で困ったことは何ですか。筆者はどうしましたか。', a:'通訳さんがITにあまり詳しくなかったことです。それで、絵を描いて説明しました。', av:'Phiên dịch không rành IT; tôi đã vẽ hình để giải thích.', h:'通訳さんがITにあまり詳しくなかったことです', kw:[['通訳','つうやく'],['絵','え']] }]},

{ id:'R14', u:'24', title:'【ホーチミンの夏】',
  p:[
   '去年、私は病院に{医療}ネットワークを{導入する}ために、ホーチミンへ出張しました。',
   'ホーチミンの夏はとても暑いです。昼に長い時間外を歩くと、{危ない}です。それで、昼は外にいる人が少ないです。でも、{夕方}になると、たくさんの人が公園やカフェに集まります。',
   '東京も{大都市}ですが、ホーチミンとは{違う}ところがたくさんあります。例えば、ホーチミンではバイクで{移動する}人がとても多いです。',
   '週末、同僚とメコン川へ行きました。{自然}がたくさんあって、とても気持ちがよかったです。この出張は、私の一番の{思い出}になりました。'],
  v:[
   'Năm ngoái tôi đi công tác TP. Hồ Chí Minh để đưa mạng y tế vào bệnh viện.',
   'Mùa hè ở TP. Hồ Chí Minh rất nóng. Buổi trưa đi bộ ngoài trời lâu thì nguy hiểm. Vì vậy buổi trưa ít người ở ngoài. Nhưng đến chiều tối, rất nhiều người tụ tập ở công viên và quán cà phê.',
   'Tokyo cũng là thành phố lớn nhưng có nhiều điểm khác TP. Hồ Chí Minh. Ví dụ, ở TP. Hồ Chí Minh rất nhiều người di chuyển bằng xe máy.',
   'Cuối tuần tôi cùng đồng nghiệp đi sông Mê Kông. Có nhiều thiên nhiên, rất dễ chịu. Chuyến công tác này đã thành kỷ niệm đẹp nhất của tôi.'],
  qs:[
   { q:'どうして、ホーチミンでは昼に外にいる人が少ないですか。', a:'とても暑くて、昼に長い時間外を歩くと危ないからです。', av:'Vì rất nóng, buổi trưa đi ngoài trời lâu thì nguy hiểm.', h:'昼に長い時間外を歩くと、危ないです', kw:[['暑','あつ'],['危な','あぶな']] },
   { q:'ホーチミンは、東京とどんなところが違いますか。', a:'バイクで移動する人がとても多いところです。', av:'Rất nhiều người di chuyển bằng xe máy.', h:'ホーチミンではバイクで移動する人がとても多いです', kw:[['バイク','ばいく']] }]},

{ id:'R15', u:'Sup', title:'【{ローテーション制度}】',
  p:[
   '私の会社には{ローテーション制度}があります。社員は入社してから五年の間に、一回以上ほかの部署に{異動します|部署異動する}。',
   '先月、私は開発部から{営業}部に{異動する|部署異動する}ことが決まりました。{正直に言うと}、最初は行きたくありませんでした。開発部のみんなと{仲良く}仕事ができていたからです。',
   'でも、上司は「部署が{違う}と、必要なスキルも違います。いろいろな部署を経験すれば、自分の{キャリア}のためになりますよ。それに、{知り合い}もたくさんできます」と言いました。',
   '上司の話を聞いて、今は{営業}の仕事も楽しみになりました。'],
  v:[
   'Công ty tôi có chế độ luân chuyển. Nhân viên trong năm năm từ khi vào công ty sẽ chuyển sang phòng ban khác ít nhất một lần.',
   'Tháng trước, tôi được quyết định chuyển từ phòng phát triển sang phòng kinh doanh. Thành thật mà nói, lúc đầu tôi không muốn đi. Vì tôi đang làm việc hòa thuận với mọi người ở phòng phát triển.',
   'Nhưng cấp trên nói: "Phòng ban khác thì kỹ năng cần thiết cũng khác. Trải nghiệm nhiều phòng ban sẽ có ích cho sự nghiệp của cậu. Hơn nữa cũng có thêm nhiều người quen."',
   'Nghe cấp trên nói, giờ tôi cũng thấy háo hức với công việc kinh doanh.'],
  qs:[
   { q:'最初、筆者はどうして営業部に行きたくなかったのですか。', a:'開発部のみんなと仲良く仕事ができていたからです。', av:'Vì đang làm việc hòa thuận với mọi người ở phòng phát triển.', h:'開発部のみんなと仲良く仕事ができていたからです', kw:[['仲良','なかよ']] },
   { q:'上司は、いろいろな部署を経験すると、どんないいことがあると言いましたか。', a:'自分のキャリアのためになるし、知り合いもたくさんできると言いました。', av:'Có ích cho sự nghiệp và có thêm nhiều người quen.', h:'自分のキャリアのためになりますよ', kw:[['キャリア','きゃりあ'],['知り合い','しりあい']] }]},

{ id:'R16', u:'Sup', title:'【新しい部署の仕事】',
  p:[
   '私の新しい部署では、プログラム開発をベトナムの会社に{業務委託して|業務委託する}います。私の仕事は、日本のお客さんの話を聞いて、それをベトナムのチームに伝えることです。',
   '日本とベトナムでは、仕事の{やり方}が{違う}ところもあります。それで、毎朝ベトナムのチームとオンラインで{打ち合わせ}をして、その日の作業を確認しています。',
   '最初は大変でしたが、今はベトナムのメンバーとも{仲良く}なって、{知り合い}もたくさんできました。この経験は、私の{キャリア}にとって、とても大切だと思います。'],
  v:[
   'Ở phòng mới của tôi, việc phát triển chương trình được thuê ngoài cho một công ty Việt Nam. Công việc của tôi là nghe khách hàng Nhật nói rồi truyền đạt lại cho nhóm Việt Nam.',
   'Giữa Nhật và Việt Nam, cách làm việc có chỗ khác nhau. Vì vậy, sáng nào tôi cũng họp online với nhóm Việt Nam và xác nhận công việc trong ngày.',
   'Lúc đầu vất vả, nhưng giờ tôi đã thân với các thành viên Việt Nam và có thêm nhiều người quen. Tôi nghĩ kinh nghiệm này rất quan trọng cho sự nghiệp của mình.'],
  qs:[
   { q:'筆者の新しい部署では、プログラム開発をどうしていますか。', a:'ベトナムの会社に業務委託しています。', av:'Thuê ngoài (ủy thác) cho công ty Việt Nam.', h:'プログラム開発をベトナムの会社に業務委託しています', kw:[['委託','いたく'],['ベトナム']] },
   { q:'筆者は、毎朝何をしていますか。', a:'ベトナムのチームとオンラインで打ち合わせをして、その日の作業を確認しています。', av:'Họp online với nhóm Việt Nam và xác nhận công việc trong ngày.', h:'毎朝ベトナムのチームとオンラインで打ち合わせをして、その日の作業を確認しています', kw:[['打ち合わせ','うちあわせ','会議','ミーティング'],['確認','かくにん']] }]},
];

// Nghe Đúng/Sai: [câu JP, đúng?, nghĩa VN, dòng lời thoại làm căn cứ]
window.LTF = {
 L1:[
  ['男の人は先週、出張に行きました。',1,'Người nam tuần trước đã đi công tác.',1],
  ['出張のとき、男の人の荷物は少なかったです。',0,'Khi đi công tác, hành lý của người nam ít.',1],
  ['同僚が空港まで荷物を運んでくれました。',1,'Đồng nghiệp đã khiêng hành lý giúp đến sân bay.',2],
  ['同僚が駅まで車で送ってくれました。',0,'Đồng nghiệp đã chở bằng ô tô đến ga.',2],
  ['男の人は、同僚に何もあげませんでした。',0,'Người nam không tặng gì cho đồng nghiệp.',4],
  ['男の人は、大阪でネクタイを買いました。',0,'Người nam đã mua cà vạt ở Osaka.',4],
  ['男の人は、新宿で高級なネクタイを買ってあげました。',1,'Người nam đã mua tặng cà vạt cao cấp ở Shinjuku.',4],
  ['プレゼントは安いネクタイでした。',0,'Món quà là một chiếc cà vạt rẻ.',4],
  ['女の人が同僚にネクタイをあげました。',0,'Người nữ đã tặng cà vạt cho đồng nghiệp.',4],
  ['同僚はプレゼントをもらって、とても嬉しそうでした。',1,'Đồng nghiệp nhận quà trông rất vui.',6],
  ['同僚は「本当にありがとう」と言いました。',1,'Đồng nghiệp đã nói "Thật sự cảm ơn".',6],
  ['男の人は、助け合うのは心強いと思っています。',1,'Người nam thấy giúp đỡ lẫn nhau thật vững tâm.',8]],
 L2:[
  ['男の人は田中さんのアパートに行きました。',1,'Người nam đã đến căn hộ của anh Tanaka.',2],
  ['田中さんの部屋はとてもきれいでした。',0,'Phòng anh Tanaka rất sạch đẹp.',2],
  ['男の人は田中さんの洗濯物を片付けてあげました。',1,'Người nam đã dọn quần áo giặt giúp anh Tanaka.',2],
  ['男の人は田中さんに料理を作ってあげました。',0,'Người nam đã nấu ăn cho anh Tanaka.',2],
  ['田中さんが男の人の部屋を片付けてくれました。',0,'Anh Tanaka đã dọn phòng giúp người nam.',2],
  ['田中さんは嬉しそうで、「本当にありがとう」と言いました。',1,'Anh Tanaka trông vui và nói "Thật sự cảm ơn".',4],
  ['片付けるのに時間がかかって、報告が遅くなりました。',1,'Dọn dẹp mất thời gian nên báo cáo bị muộn.',5],
  ['男の人は報告が早かったので、上司にほめられました。',0,'Người nam báo cáo sớm nên được cấp trên khen.',7],
  ['男の人は、遅かったことを上司に注意されました。',1,'Người nam bị cấp trên nhắc nhở vì muộn.',7],
  ['上司は、何かあったらすぐ連絡するように言いました。',1,'Cấp trên dặn có chuyện gì thì liên lạc ngay.',9],
  ['上司は、毎日日報を書くように言いました。',0,'Cấp trên dặn mỗi ngày viết báo cáo ngày.',9],
  ['女の人は「いい勉強になりましたね」と言いました。',1,'Người nữ nói "Cũng là bài học tốt nhỉ".',10]],
 L3:[
  ['中村さんは新入社員です。',1,'Anh Nakamura là nhân viên mới.',1],
  ['中村さんは、もう同じ質問をしなくなりました。',0,'Anh Nakamura đã không còn hỏi lại cùng một câu nữa.',2],
  ['中村さんは少しずつ成長しています。',1,'Anh Nakamura đang tiến bộ từng chút một.',2],
  ['最初は、中村さんに簡単な資料を読ませていました。',1,'Lúc đầu cho Nakamura đọc tài liệu đơn giản.',3],
  ['今回、部長は中村さんに簡単な資料を読ませました。',0,'Lần này trưởng phòng cho Nakamura đọc tài liệu đơn giản.',3],
  ['難しい資料には、専門用語が多かったです。',1,'Tài liệu khó có nhiều thuật ngữ chuyên môn.',3],
  ['昨日、突然ネットワークが壊れました。',1,'Hôm qua mạng đột nhiên bị hỏng.',5],
  ['ネットワークが壊れても、インターネットで言葉が調べられました。',0,'Dù mạng hỏng vẫn tra được từ trên Internet.',5],
  ['部長が、わからない言葉を何回も説明してくれました。',0,'Trưởng phòng đã giải thích nhiều lần những từ không hiểu.',7],
  ['担当者が、わからない言葉を何回も説明してくれました。',1,'Người phụ trách đã giải thích nhiều lần những từ không hiểu.',7],
  ['中村さんは、資料を最後まで読めませんでした。',0,'Anh Nakamura đã không đọc hết được tài liệu.',7],
  ['「わからないことがあったら、いつでも質問してほしい」と中村さんに伝えています。',1,'Đã dặn Nakamura "có gì không hiểu cứ hỏi bất cứ lúc nào".',9],
  ['中村さんは自信がついたと思います。',1,'(Người nói) nghĩ Nakamura đã tự tin hơn.',9]],
};
