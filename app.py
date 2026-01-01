from flask import Flask, render_template, request
import random
import json

app = Flask(__name__)

# おみくじJSONデータ読み込み（起動時・1回だけ）
with open("omikuji.json", "r", encoding="utf-8") as f:
    omikuji_data = json.load(f)

# おみくじ機能（POSTにすることでユーザーがボタンを押したときだけ作動する）
# おみくじ抽選関数
def draw_fortune():
    r = random.random()
    cumulative = 0
    for fortune in omikuji_data:
        cumulative += fortune["probability"]
        if r < cumulative:
            # メッセージとアイテムをランダムに1つずつ選ぶ
            selected_message = random.choice(fortune["messages"])
            selected_item = random.choice(fortune["items"])
            # resultにフラグとして情報を追加
            result = {
                "fortune": fortune["fortune"],
                "message": selected_message,
                "item": selected_item,
                "sound": fortune.get("sound", False),
                "bg": fortune.get("bg", None)
            }
            return result
    # 万一何も当たらなかった場合（確率合計が1未満の場合）
    return None

@app.route("/", methods=["GET", "POST"])
def index():
    result = None
    if request.method == "POST":
        result = draw_fortune()
    return render_template("index.html", result=result)


if __name__ == "__main__":
    app.run(debug=True)
