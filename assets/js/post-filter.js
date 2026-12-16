// 文章頁:依主題 tag 篩選,網址帶 ?tag=主題 時預先選好(首頁主題卡片會這樣連過來)
(function () {
  var listButton = Array.prototype.slice.call(document.querySelectorAll('#postTags .fh-tag'));
  var listPost = Array.prototype.slice.call(document.querySelectorAll('.fh-post-wrap'));
  var pEmpty = document.getElementById('postEmpty');

  function select_tag(strTag) {
    var intShown = 0;
    listButton.forEach(function (button) {
      button.setAttribute('aria-pressed', button.dataset.tag === strTag ? 'true' : 'false');
    });
    listPost.forEach(function (post) {
      post.hidden = strTag !== '' && post.dataset.tags.split('|').indexOf(strTag) === -1;
      if (!post.hidden) intShown++;
    });
    pEmpty.hidden = intShown > 0;
    var url = new URL(location.href);
    if (strTag) { url.searchParams.set('tag', strTag); } else { url.searchParams.delete('tag'); }
    history.replaceState(null, '', url);
  }

  listButton.forEach(function (button) {
    button.addEventListener('click', function () { select_tag(button.dataset.tag); });
  });

  var strStart = new URLSearchParams(location.search).get('tag') || '';
  var boolKnown = listButton.some(function (button) { return button.dataset.tag === strStart; });
  select_tag(boolKnown ? strStart : '');
})();
