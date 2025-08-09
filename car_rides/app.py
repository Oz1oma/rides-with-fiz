from flask import Flask, render_template#imports Flask(web app builder) from flask library

app = Flask(__name__)#create an app object basically, __name__ == where Flask looks for files and templates.

@app.route("/")#route director

#homepage
def home():
    return render_template("index.html")

#only runs app if file is being run directly
if __name__=="__main__":
    app.run(debug=True)#starts the local server and auto-reload(shows helpful error messages too)
