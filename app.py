from flask import Flask, render_template, request#imports Flask(web app builder) from flask library
from pyngrok import ngrok
from datetime import datetime
import random


app = Flask(__name__)#create an app object basically, __name__ == where Flask looks for files and templates.

#the random welcome messgaes for the homepage in a table
messages = [
    "Yo, it's car ride w Fiz 🚗💕",
    "Time to ride with Fiz, strapped in???!",
    "Lock in for a chill car time W F!!!🚗",
    "Buckle your seatbelt, it's passenger princess time. yayy!!!"
]

#destinations
destinations=[
    "Park 'n chill on my street.",
    "Drive around channels' road.",
    "Let Oma drive😂",
    "Drive towards OPIC.",
    "Let fiz make a choice..."
]

#spots
snack_spots=[
    "Kiligrils",
    "Buymore",
    "Furst cafe",
    "Any nice spot fiz knows",
    "OPIC store"
]

#homepage
@app.route('/')#route director
def home():
    current_time=datetime.now().strftime("%H:%M:%S")
    message = random.choice(messages)
    return render_template('home.html',
                           time=current_time,
                           message=message)

#gpspage
@app.route('/gps', methods=['GET', 'POST'])
def gps():
    choice=None

    if request.method == 'POST':
        choice=random.choice(destinations)

    return render_template('gps.html',
                           choice=choice)

#snackspage
@app.route('/snacks')
def snacks():
    return render_template('snacks.html',
                           snack=random.choice(snack_spots))

@app.route('/endpage')
def endpage():
    return render_template('endpage.html')

if __name__=="__main__":
    from waitress import serve
    serve(app, host="0.0.0.0", port=8080)

