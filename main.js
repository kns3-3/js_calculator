const buttons = document.querySelectorAll('.buttons button'); //HTMLからすべてのボタンを取得
const display = document.querySelector('.display'); //HTMLから表示部分を取得
//▲実際に画面に表示されるHTML要素を取得。ここに文字列をセットすることで、ブラウザに数字や演算式が見えるようになる

let displayValue = "0"; //画面に表示する数字等を保持する変数
//▲画面に出す前のデータそのもの

buttons.forEach(function(button) {
 button.addEventListener('click', function() {
    const value = button.textContent; //押されたボタンの値をvalueという変数に入れる

    if(value==="AC") { //押されたボタンがACだった場合
       displayValue = "0"; //表示する値を0に戻す
       display.textContent = displayValue; //画面に表示する
       return; //ここでクリック処理を終了して、下の処理を実行しないようにする
    }


    if(value==="="){ //押されたボタンが=だった場合
    if (["+", "-", "*", "/"].includes(displayValue.slice(-1))) { // 画面に表示されている値の最後の文字が + - * / のいずれかだった場合
    return; // クリック処理を終了して、下の処理を実行しないようにする
} else {
    displayValue = eval(displayValue);
    display.textContent = displayValue; // 画面に表示する
    return; // ここでクリック処理を終了して、下の処理を実行しないようにする(今後機能を追加していく可能性を踏まえて)
}}

    if(value===".") { //押されたボタンが.だった場合
       let lastOpIndex = Math.max( //最後に出現した(数値の大きい)演算子のインデックスを取得
        displayValue.lastIndexOf("+"), //+の最後の出現位置
        displayValue.lastIndexOf("-"), //-の最後の出現位置
        displayValue.lastIndexOf("*"), //*の最後の出現位置
        displayValue.lastIndexOf("/"), // /の最後の出現位置
        ); 

       let currentNumber = displayValue.slice(lastOpIndex + 1); //最後に出現した演算子の次の位置から画面に表示されている値の最後までを取得

    if(currentNumber === "" || currentNumber.includes(".")) { //演算子直後が空、または現在の数値に.が含まれている場合
       return; //クリック処理を終了して、下の処理を実行しないようにする(小数点を追加しない)
    } else { //現在の数値に.が含まれていない場合
      displayValue = displayValue + "."; //画面に.を追加する
      display.textContent = displayValue; //画面に表示する
    return;
   }
   }

    if (
       ["+", "-", "*", "/"].includes(value) && //押されたボタンが+、-、*、/のいずれかだった場合、かつ
       ["+", "-", "*", "/"].includes(displayValue.slice(-1)) //画面に表示されている値の最後の文字が+、-、*、/のいずれかだった場合
    ){
        return; //クリック処理を終了して、下の処理を実行しないようにする(連続で記号を押せないようにする,演算子を追加する処理の前で処理を終える)
    }


    if (["+", "-", "*", "/"].includes(value)) { //押されたボタンが+、-、*、/のいずれかだった場合
        displayValue = displayValue + value; //押された記号を画面に追加する
        display.textContent = displayValue; //画面に表示する
    }

    if(value ==="00") { //押されたボタンが００だった場合
        if(displayValue ==="0") { //画面に表示されている値が0の場合
            return; //クリック処理を終了して、下の処理を実行しないようにする(00を追加しない)
        } else { //画面に表示されている値が0以外の場合
            displayValue = displayValue + "00"; //画面に00を追加する
            display.textContent = displayValue; //画面に表示する
            return;
        }
    }

    if(value >= '0' && value <= '9') { //押されたボタンが0~9の数字だった場合
        if(displayValue == "0") { //画面に表示されている値が0の場合 
            displayValue = value; //押された数字で上書きする
        } else { //画面に表示されている値が0以外の場合  
            displayValue = displayValue + value; //押された数字を画面に追加する
        }
        display.textContent = displayValue; //画面に表示する
    }


    
 });
});

