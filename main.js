/**
 * インストラーブルトリガーを作成（初回のみ手動で実行）
 */
function createTrigger() {
  // 既存のトリガーを削除して重複を防ぐ
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'main')
    .forEach(t => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger('main')
    .forSpreadsheet(SpreadsheetApp.getActive())
    .onOpen()
    .create();

  console.log('トリガーを作成しました');
}

/**
 * インストラーブルトリガーを削除
 */
function deleteTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'main')
    .forEach(t => ScriptApp.deleteTrigger(t));

  console.log('トリガーを削除しました');
}

/**
 * API Key 取得
 */
function getApiKey() {
  const apiKey = PropertiesService.getScriptProperties().getProperty('X_API_KEY');
  return apiKey;
}

/**
 * 銘柄情報を全件取得
 * @return {array} 銘柄情報の配列
 */
const getEntities = () => {
  try {
    const apiKey = getApiKey();
    if (!apiKey) {
      console.log("API Key not found");
      return [];
    }
    
    const url = "https://api.jquants.com/v2/equities/master";
    const options = {
      "method": "get",
      "headers": {
        "x-api-key": apiKey
      },
      "muteHttpExceptions": true
    };
    
    const response = UrlFetchApp.fetch(url, options);
    const json = JSON.parse(response.getContentText());

    if (json.data) {
      return json.data;
    }
    if (json.message) {
      console.error(json.message)
    }
    
    return [];
  } catch (error) {
    console.log("銘柄情報取得エラー: " + error.message);
    return [];
    
  }
}

function main() {
  const entities = getEntities();
  
  // Code, CoName, S33Nm のみ抽出
  const extractedData = entities.map(entity => ({
    Code: entity.Code,
    CoName: entity.CoName,
    S33Nm: entity.S33Nm
  }));
  
  console.log("抽出後のデータ:");
  console.log(extractedData);
  
  // スプレッドシートに展開
  exportToSpreadsheet(extractedData);
}

/**
 * 抽出したデータをスプレッドシートに展開
 * @param {array} data 展開するデータ配列
 */
function exportToSpreadsheet(data) {
  try {
    // アクティブなスプレッドシートを取得
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = "銘柄情報";
    
    // シートを取得、存在しなければ作成
    let sheet = spreadsheet.getSheetByName(sheetName);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(sheetName);
    } else {
      // 既存の場合はクリア
      sheet.clear();
    }
    
    // ヘッダー行を設定
    const headers = [["コード", "企業名", "セクター"]];
    sheet.getRange(1, 1, 1, 3).setValues(headers);
    
    // データをテーブル形式に変換
    const dataArray = data.map(item => [item.Code, item.CoName, item.S33Nm]);
    
    // データを書き込み
    if (dataArray.length > 0) {
      sheet.getRange(2, 1, dataArray.length, 3).setValues(dataArray);
      console.log(dataArray.length + "件のデータをスプレッドシートに書き込みました");
    }
    
  } catch (error) {
    console.error("スプレッドシート展開エラー: " + error.message);
  }
}
