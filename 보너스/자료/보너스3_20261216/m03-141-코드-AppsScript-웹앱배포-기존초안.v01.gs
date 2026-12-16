function doGet() {
  const summary = '[가상뉴스] 해솔 웨이브와 새봄 팔콘스가 3대3 무승부를 기록했다. 다음 경기는 12월 6일 오후 6시로 예정됐다.';
  return HtmlService.createHtmlOutput(
    '<h1>야구뉴스요약</h1><h2>경기</h2><p>' + summary + '</p>'
  ).setTitle('야구뉴스요약');
}
