from flask import Flask , render_template 
app=Flask(__name__)


#these are end points
@app.route("/")
def index():
    return render_template("index.html")

@app.route("/easy")
def easy():
    return render_template("easy.html")

@app.route("/medium")
def medium():
    return render_template("medium.html")

@app.route("/hard")
def hard():
    return render_template("hard.html")

if __name__ == "__main__" :
    app.run(debug=True)