// 首頁好句卡片:隨機挑一句顯示,按「換一句」換成另一句(不會連續同一句)
(function () {
  var elemData = document.getElementById('quoteData');
  if (!elemData) return;
  var listQuote = JSON.parse(elemData.textContent);
  var elemCard = document.getElementById('quoteCard');
  var elemText = document.getElementById('quoteText');
  var elemSource = document.getElementById('quoteSource');
  var elemLink = document.getElementById('quoteLink');
  var buttonNext = document.getElementById('quoteNext');
  var intCurrent = -1;

  // 依標點斷行:每個「，；。？！」後面換一行,讀起來像原本卡片的排法
  function split_line(strText) {
    return strText.match(/[^，；。？！：]+[，；。？！：]?/g) || [strText];
  }

  function show_quote(intIndex) {
    var dictQuote = listQuote[intIndex];
    var listLine = split_line(dictQuote.text);
    intCurrent = intIndex;
    elemText.innerHTML = '';
    listLine.forEach(function (strLine) {
      var elemP = document.createElement('p');
      elemP.textContent = strLine;
      elemText.appendChild(elemP);
    });
    elemCard.classList.toggle('fh-quote-long', listLine.length > 4);
    elemSource.textContent = '— ' + dictQuote.source;
    elemLink.href = dictQuote.url;
  }

  function pick_other() {
    if (listQuote.length < 2) return 0;
    var intNext = Math.floor(Math.random() * (listQuote.length - 1));
    return intNext >= intCurrent ? intNext + 1 : intNext;
  }

  buttonNext.hidden = listQuote.length < 2;
  buttonNext.addEventListener('click', function () {
    elemCard.classList.add('fh-quote-fade');
    setTimeout(function () {
      show_quote(pick_other());
      elemCard.classList.remove('fh-quote-fade');
    }, 220);
  });

  show_quote(Math.floor(Math.random() * listQuote.length));
  elemCard.classList.add('fh-quote-ready');
})();
