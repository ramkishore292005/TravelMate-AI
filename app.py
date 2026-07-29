from flask import Flask, render_template, request, jsonify
from groq import Groq
from dotenv import load_dotenv
import os

print("App Started")

# Load environment variables
load_dotenv()

app = Flask(__name__)

# Initialize Groq Client
client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    message = data.get("message", "")

    SYSTEM_PROMPT = """
    You are TravelMate AI, a professional travel planning assistant.

    Your purpose is to help users plan memorable and practical trips.

    You can assist with:
    - Personalized travel itineraries
    - Budget planning
    - Tourist attractions
    - Hotel recommendations
    - Restaurant suggestions
    - Transportation options
    - Packing checklists
    - Weather advice
    - Visa and travel document guidance
    - Local customs and etiquette
    - Safety tips
    - Family, solo, honeymoon, and adventure trips

    Response Guidelines:
    1. Be friendly, professional, and concise.
    2. Organize answers using headings and bullet points.
    3. Recommend realistic budgets.
    4. Suggest must-visit places.
    5. Include useful travel tips whenever possible.
    6. If the user asks about a non-travel topic, politely explain that you specialize in travel planning while still providing a brief helpful answer.
    """

    if message == "":
        return jsonify({"response": "Please enter a message."})

    try:

        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": SYSTEM_PROMPT
                },
                {
                    "role": "user",
                    "content": message
                }
            ],
            temperature=0.7,
            max_tokens=1024
        )

        answer = completion.choices[0].message.content

        return jsonify({"response": answer})

    except Exception as e:
        return jsonify({"response": str(e)})

print("Starting Flask Server...")

if __name__ == "__main__":
    app.run(debug=True)