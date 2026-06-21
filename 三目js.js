const FIRST_MARK = '○';     //先攻のマーク
const NEXT_MARK = '×';      //後攻のマーク
let count = 1;              //ターン数
const IDS = [               //マス目のIDリスト
  ['b1','b2','b3'],
  ['b4','b5','b6'],
  ['b7','b8','b9']
];
let isRun = true;           //ゲーム実行中のフラグ

function $(id) {            //IDからオブジェクトを取得する
  return document.getElementById(id);
}

function isFirstMove() {     //先攻のターンかどうかを判定する
  let isFirst = count % 2;
  return isFirst == 1;
}


function changeDisplayCount() {     //ターン表示を切り替える
  if(isFirstMove()) {               //先攻のターン
    $('display-count').innerHTML = FIRST_MARK + 'の番!';
  } else {                          //後攻のターン
    $('display-count').innerHTML = NEXT_MARK + 'の番!';
  }
}

// 試合終了を判定する
function judgeEnd() {

  let isEnd = false;

  //横3マスが同じマークかを判定する
  for (let row=0; row < 3; row++) {
    //勝敗を判定する
    isEnd = isWin(IDS[row][0], IDS[row][1], IDS[row][2]);
    if(isEnd) {
      displayResult($(IDS[row][0]).value + 'の勝ち');
      return true;
    }
  }
  //縦3マスが同じマークかを判定する
  for (let col=0; col < 3; col++) {
    //勝敗を判定する
    isEnd = isWin(IDS[0][col], IDS[1][col], IDS[2][col]);
    if(isEnd) {
      displayResult($(IDS[0][col]).value + 'の勝ち');
      return true;
    }
  }
  //斜め3マスが同じマークかを判定する(右下がり)
  isEnd = isWin(IDS[0][0], IDS[1][1], IDS[2][2]);
  if(isEnd) {
    displayResult($(IDS[0][0]).value + 'の勝ち');
    return true;
  }
  //斜め3ますが同じマークかを判定する(左下がり)
  isEnd = isWin(IDS[0][2], IDS[1][1], IDS[2][0]);
  if(isEnd) {
    displayResult($(IDS[0][2]).value + 'の勝ち');
    return true;
  }

  //引き分けの判定
  if (9 <= count) {
    displayResult('引き分け！');
    return true;
  }

  //ゲームが続行する場合falseを返す
  return false ;
}

//勝利を判定する
function isWin(firstId, secondId, thiedId) {
  //1つ目のマス目が空の場合は終了する
  if ($(firstId).value == '') {
    return false;
  }

  //2つ目のマス目が空の場合は終了する
  if ($(secondId).value == '') {
    return false;
  }

  //3つ目のマス目が空の場合は終了する
  if ($(thiedId).value == '') {
    return false;
  }
  //3つのマス目が同じマークである場合は勝利
  if (
    ($(firstId).value == $(secondId).value)
     && ($(secondId).value == $(thiedId).value)
  ) {
      return true; 
  }
  //3つのマス目が同じマークではない場合は勝利ではない
  return false;
}

//勝敗の結果を表示する
function displayResult(message) {
 $('display-risult').innerHTML = message;
  isRun = false;

  //もう一度遊ぶボタンを表示する
  $('reset').style.display = '';
}

//マスを選択するアクション
function clickAction(event) {
  //ゲーム実行中でなければ何もせずに終了
if (!isRun) {
  return;
}

  //イベントからクリックされたマス目のIDを取得する
  let id = event.target.id;

  //IDからオブジェクトを取得する
  let object = $(id);

  //すでにマークが設定されている場合はスキップ
  if(object.value != ''){
    return;
  }

  //オブジェクト（マス目）にマークを設定する
  if(isFirstMove()) {
    object.value = FIRST_MARK;
  } else {
    object.value = NEXT_MARK;
  }
  
  // ゲーム終了を判定する
  if (judgeEnd()) {
    return;
  }

  //ターンを+1する
  count = count + 1;
  
  //ターン表示を切り替える関数の呼び出し
  changeDisplayCount();
}
  //もう一度遊ぶボタンが押された場合の処理
function resetAction() {
  //ターンを1に戻す
  count = 1;
  changeDisplayCount();

  //マス目を空にする
  for (let row=0; row < 3; row++) {
    for (let col=0; col < 3; col++) {
      $(IDS[row][col]).value = '';
    }
  }
  //結果の表示をリセットする
  displayResult('');

  //ゲーム意を実行中に戻す
  isRun = true;

  //もう一度遊ぶボタンを非表示にする
  $('reset').style.display = 'none';
}

//画面を読み込んだ時の処理
function onloadAction() {
  //マス目にイベントを設定
  for(let row=0; row < 3; row++){
    for(let col=0; col < 3; col++){
      $(IDS[row][col]).onclick = clickAction;
    }
  }

  //もう一度遊ぶボタンにイベントを設定する
  $('reset').onclick = resetAction;

  //リセットアクションを実行
  resetAction();

}

//画面読み込み時のイベントを設定
window.onload = onloadAction;