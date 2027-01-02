import telebot
from telebot import types
import uuid

TOKEN = "9281541604:AAEpUtnrRDFB7VuW5UPgcB0cO57gz7M9JuU"

bot = telebot.TeleBot(9281541604:AAEpUtnrRDFB7VuW5UPgcB0cO57gz7M9JuU )

orders = {}

@bot.message_handler(commands=['start'])
def start(message):
    markup = types.ReplyKeyboardMarkup(
        resize_keyboard=True
    )
    markup.add("📦 New Order", "📋 My Orders")
    bot.send_message(
        message.chat.id,
        "Welcome to TikTok Promotion Bot!",
        reply_markup=markup
    )

@bot.message_handler(func=lambda m: m.text == "📦 New Order")
def new_order(message):
    msg = bot.send_message(
        message.chat.id,
        "Enter your TikTok username:"
    )
    bot.register_next_step_handler(msg, get_username)

def get_username(message):
    username = message.text.replace("@", "")
    orders[message.chat.id] = {
        "username": username
    }

    markup = types.InlineKeyboardMarkup()
    for amount in [1000, 2000, 5000]:
        markup.add(
            types.InlineKeyboardButton(
                f"{amount} Followers",
                callback_data=f"order_{amount}"
            )
        )

    bot.send_message(
        message.chat.id,
        f"Username: @{username}\nChoose package:",
        reply_markup=markup
    )

@bot.callback_query_handler(
    func=lambda call: call.data.startswith("order_")
)
def select_order(call):
    amount = int(call.data.split("_")[1])
    order_id = str(uuid.uuid4())[:8]

    orders[call.message.chat.id]["amount"] = amount
    orders[call.message.chat.id]["order_id"] = order_id

    bot.send_message(
        call.message.chat.id,
        f"Order ID: {order_id}\n"
        f"Username: @{orders[call.message.chat.id]['username']}\n"
        f"Package: {amount}\n\n"
        "Contact admin to arrange payment."
    )

bot.infinity_polling()
