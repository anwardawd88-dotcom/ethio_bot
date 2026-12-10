import telebot
from telebot import types
import sqlite3
import time
import random

TOKEN = "9281541604:AAEpUtnrRDFB7VuW5UPgcB0cO57gz7M9JuU"
ADMIN_ID = 8701614841

CBE_ACCOUNT = "1000721893538"
CBE_NAME = "አኗር ዳውድ"
TELEBIRR_NUMBER = "0989367438"

THIRTY_DAYS_SEC = 30 * 24 * 3600
ONE_DAY_SEC = 24 * 3600
MIN_WITHDRAW_COINS = 1_000_000

VIP_TIERS = {
    1: {"cost": 500_000, "badge": "VIP 1"},
    2: {"cost": 1_000_000, "badge": "VIP 2"},
    3: {"cost": 2_000_000, "badge": "VIP 3"},
    4: {"cost": 3_500_000, "badge": "VIP 4"},
    5: {"cost": 5_000_000, "badge": "VIP 5"},
    6: {"cost": 8_000_000, "badge": "VIP 6"},
    7: {"cost": 12_000_000, "badge": "VIP 7"},
    8: {"cost": 18_000_000, "badge": "VIP 8"},
}

bot = telebot.TeleBot(TOKEN)

db = sqlite3.connect("ethio_casino.db", check_same_thread=False)
cur = db.cursor()

cur.execute("""
CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY,
    name TEXT,
    coins INTEGER DEFAULT 1000,
    diamonds INTEGER DEFAULT 100,
    vip INTEGER DEFAULT 0,
    vip_expires_at INTEGER DEFAULT 0,
    last_bonus_at INTEGER DEFAULT 0
)
""")
db.commit()

cur.execute("PRAGMA table_info(users)")
existing_cols = {row[1] for row in cur.fetchall()}
if "diamonds" not in existing_cols:
    cur.execute("ALTER TABLE users ADD COLUMN diamonds INTEGER DEFAULT 100")
if "vip_expires_at" not in existing_cols:
    cur.execute("ALTER TABLE users ADD COLUMN vip_expires_at INTEGER DEFAULT 0")
if "last_bonus_at" not in existing_cols:
    cur.execute("ALTER TABLE users ADD COLUMN last_bonus_at INTEGER DEFAULT 0")
db.commit()

recharge_state = {}
withdraw_state = {}
admin_state = {}


def is_admin(uid: int) -> bool:
    return uid == ADMIN_ID


def ensure_user(uid: int, name: str) -> None:
    cur.execute(
        "INSERT OR IGNORE INTO users(id, name) VALUES(?, ?)",
        (uid, name or "Player")
    )
    if name:
        cur.execute("UPDATE users SET name=? WHERE id=?", (name, uid))
    db.commit()


def get_active_vip(uid: int):
    cur.execute("SELECT vip, vip_expires_at FROM users WHERE id=?", (uid,))
    row = cur.fetchone()
    if not row:
        return 0, 0
    vip_lvl, exp_at = row[0] or 0, row[1] or 0
    now = int(time.time())
    if vip_lvl > 0 and exp_at > 0 and now > exp_at:
        cur.execute("UPDATE users SET vip=0, vip_expires_at=0 WHERE id=?", (uid,))
        db.commit()
        return 0, 0
    return vip_lvl, exp_at


def get_user_coins(uid: int) -> int:
    if is_admin(uid):
        return 10**18
    cur.execute("SELECT coins FROM users WHERE id=?", (uid,))
    row = cur.fetchone()
    return row[0] if row else 1000


def get_user_diamonds(uid: int) -> int:
    if is_admin(uid):
        return 10**18
    cur.execute("SELECT diamonds FROM users WHERE id=?", (uid,))
    row = cur.fetchone()
    return row[0] if row and row[0] is not None else 100


def add_coins_silently(uid: int, amount: int) -> int:
    ensure_user(uid, f"User_{uid}")
    cur.execute("UPDATE users SET coins = coins + ? WHERE id=?", (amount, uid))
    db.commit()
    cur.execute("SELECT coins FROM users WHERE id=?", (uid,))
    return cur.fetchone()[0]


def parse_coin_amount(raw: str):
    s = raw.strip().lower().replace(",", "").replace("_", "")
    mult = 1
    if s.endswith("m"):
        mult = 1_000_000
        s = s[:-1].strip()
    elif s.endswith("k"):
        mult = 1_000
        s = s[:-1].strip()
    try:
        val = float(s)
        amt = int(round(val * mult))
        return amt if amt > 0 else None
    except ValueError:
        return None


def fmt_bal(uid: int, coins: int) -> str:
    if is_admin(uid):
        return "Unlimited"
    return f"{coins:,} Coins"


def fmt_diamonds(uid: int, d: int) -> str:
    if is_admin(uid):
        return "Unlimited"
    return f"{d:,}"


def fmt_short_coins(n: int) -> str:
    if n >= 1_000_000:
        v = n / 1_000_000
        return f"{v:.1f}M".replace(".0M", "M")
    if n >= 1_000:
        v = n / 1_000
        return f"{v:.1f}K".replace(".0K", "K")
    return str(n)


def start_screen_html(name: str, coins: int) -> str:
    return (
        "<b>ETHIO CASINO</b>\n"
        f"Welcome <b><u>{name}</u></b> 👋\n"
        f"Welcome Bonus: <b>{coins:,} Coins</b>\n"
        "Play • Enjoy • Win Virtual Coins"
    )


def menu(uid: int) -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=2)
    m.add(
        types.InlineKeyboardButton("Casino Games", callback_data="games"),
        types.InlineKeyboardButton("My Wallet", callback_data="wallet"),
        types.InlineKeyboardButton("Recharge", callback_data="recharge"),
        types.InlineKeyboardButton("Withdraw", callback_data="withdraw"),
        types.InlineKeyboardButton("My Profile", callback_data="profile"),
        types.InlineKeyboardButton("VIP Club", callback_data="vip"),
        types.InlineKeyboardButton("Leaderboard", callback_data="top"),
        types.InlineKeyboardButton("Daily Bonus", callback_data="bonus"),
        types.InlineKeyboardButton("Support", callback_data="support"),
    )
    if is_admin(uid):
        m.add(
            types.InlineKeyboardButton("Send Coins (Admin)", callback_data="admin_send")
        )
    return m


def party_ui_keyboard() -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=3)
    m.add(
        types.InlineKeyboardButton("Party", callback_data="party_room"),
        types.InlineKeyboardButton("Game", callback_data="solo_game"),
        types.InlineKeyboardButton("Profile", callback_data="party_profile"),
    )
    m.add(types.InlineKeyboardButton("Back", callback_data="back_menu"))
    return m


def party_room_keyboard() -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=1)
    m.add(
        types.InlineKeyboardButton("Open Party Room", callback_data="open_party_room"),
        types.InlineKeyboardButton("Back to Party UI", callback_data="games"),
    )
    return m


def solo_game_keyboard() -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=2)
    m.add(
        types.InlineKeyboardButton("Dice", callback_data="play_dice"),
        types.InlineKeyboardButton("Lucky Number", callback_data="play_lucky"),
    )
    m.add(types.InlineKeyboardButton("Back to Party UI", callback_data="games"))
    return m


def party_profile_keyboard() -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=2)
    m.add(
        types.InlineKeyboardButton("VIP", callback_data="vip"),
        types.InlineKeyboardButton("Daily Bonus", callback_data="bonus"),
    )
    m.add(types.InlineKeyboardButton("Back to Party UI", callback_data="games"))
    return m


def vip_menu(current_vip: int) -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=2)
    for lvl in range(1, 9):
        info = VIP_TIERS[lvl]
        cost_str = fmt_short_coins(info["cost"])
        daily_return = int(round(info["cost"] * 0.30))
        ret_str = fmt_short_coins(daily_return)
        mark = " [Active]" if current_vip == lvl else ""
        m.add(
            types.InlineKeyboardButton(
                f"{info['badge']} ({cost_str} | +30% {ret_str}/d){mark}",
                callback_data=f"buy_vip_{lvl}",
            )
        )
    m.add(types.InlineKeyboardButton("Back", callback_data="back_menu"))
    return m


def recharge_menu() -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=1)
    m.add(
        types.InlineKeyboardButton("1,000,000 Coins (1M) = 100 Birr", callback_data="rc_1M_100"),
        types.InlineKeyboardButton("2,000,000 Coins (2M) = 200 Birr", callback_data="rc_2M_200"),
        types.InlineKeyboardButton("3,000,000 Coins (3M) = 300 Birr", callback_data="rc_3M_300"),
        types.InlineKeyboardButton("4,000,000 Coins (4M) = 400 Birr", callback_data="rc_4M_400"),
        types.InlineKeyboardButton("5,000,000 Coins (5M) = 500 Birr", callback_data="rc_5M_500"),
        types.InlineKeyboardButton("Back", callback_data="back_menu"),
    )
    return m


def recharge_submit_markup() -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=1)
    m.add(
        types.InlineKeyboardButton("Submit", callback_data="rc_submit_now"),
        types.InlineKeyboardButton("Back", callback_data="back_menu"),
    )
    return m


def withdraw_menu() -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=1)
    m.add(
        types.InlineKeyboardButton("አቢሲኒያ ባንክ", callback_data="wd_abyssinia"),
        types.InlineKeyboardButton("ኮሜርሻል ባንክ ኦፍ ኢትዮጵያ (CBE)", callback_data="wd_cbe"),
        types.InlineKeyboardButton("ቴሌብር (Telebirr)", callback_data="wd_telebirr"),
        types.InlineKeyboardButton("ባይናንስ UID / USDT", callback_data="wd_binance"),
        types.InlineKeyboardButton("Back", callback_data="back_menu"),
    )
    return m


def admin_confirm_markup() -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=1)
    m.add(
        types.InlineKeyboardButton("Submit (Send Coins)", callback_data="adm_submit_send"),
        types.InlineKeyboardButton("Back", callback_data="back_menu"),
    )
    return m


def back_only_markup() -> types.InlineKeyboardMarkup:
    m = types.InlineKeyboardMarkup(row_width=1)
    m.add(types.InlineKeyboardButton("Back", callback_data="back_menu"))
    return m


@bot.message_handler(commands=["start"])
def start(message):
    try:
        uid = message.from_user.id
        name = message.from_user.first_name or "Player"
        ensure_user(uid, name)
        get_active_vip(uid)

        recharge_state.pop(uid, None)
        withdraw_state.pop(uid, None)
        admin_state.pop(uid, None)

        coins = get_user_coins(uid)
        bot.send_message(
            uid,
            start_screen_html(name, coins),
            parse_mode="HTML",
            reply_markup=menu(uid)
        )
    except Exception as e:
        print(f"Error in /start: {e}")


@bot.callback_query_handler(func=lambda c: True)
def callbacks(call):
    try:
        uid = call.from_user.id
        name = call.from_user.first_name or "Player"
        username = call.from_user.username or "no_username"
        ensure_user(uid, name)
        active_vip, vip_exp = get_active_vip(uid)

        if call.data == "back_menu":
            recharge_state.pop(uid, None)
            withdraw_state.pop(uid, None)
            admin_state.pop(uid, None)
            coins = get_user_coins(uid)
            bot.edit_message_text(
                start_screen_html(name, coins),
                parse_mode="HTML",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=menu(uid)
            )

        elif call.data == "games":
            bot.edit_message_text(
                "<b>PARTY UI</b>\n"
                "Party • Game • Profile",
                parse_mode="HTML",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=party_ui_keyboard()
            )

        elif call.data == "party_room":
            bot.edit_message_text(
                "<b>PARTY ROOM</b>\n"
                "Create or join a live party room.",
                parse_mode="HTML",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=party_room_keyboard()
            )

        elif call.data == "open_party_room":
            room_code = random.randint(10000, 99999)
            bot.answer_callback_query(call.id, f"Party Room #{room_code} ready")
            bot.edit_message_text(
                f"<b>PARTY ROOM #{room_code}</b>\n"
                f"Host: <b>{name}</b>\n"
                "Status: Live Room Ready",
                parse_mode="HTML",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=party_room_keyboard()
            )

        elif call.data == "solo_game":
            bot.edit_message_text(
                "<b>SOLO GAME</b>\n"
                "Select a game to play:",
                parse_mode="HTML",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=solo_game_keyboard()
            )

        elif call.data == "play_dice":
            roll = random.randint(1, 6)
            bot.edit_message_text(
                f"<b>SOLO GAME — DICE</b>\n"
                f"Result: <b>{roll}</b>",
                parse_mode="HTML",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=solo_game_keyboard()
            )

        elif call.data == "play_lucky":
            num = random.randint(1, 100)
            bot.edit_message_text(
                f"<b>SOLO GAME — LUCKY NUMBER</b>\n"
                f"Result: <b>{num}</b>",
                parse_mode="HTML",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=solo_game_keyboard()
            )

        elif call.data == "party_profile":
            coins = get_user_coins(uid)
            diamonds = get_user_diamonds(uid)
            badge_str = VIP_TIERS[active_vip]["badge"] if active_vip in VIP_TIERS else "None"
            bot.edit_message_text(
                f"<b>PARTY PROFILE</b>\n"
                f"Name: <b>{name}</b>\n"
                f"Coins: <b>{fmt_bal(uid, coins)}</b>\n"
                f"Diamonds: <b>{fmt_diamonds(uid, diamonds)}</b>\n"
                f"VIP: <b>{badge_str}</b>\n"
                "Daily Bonus: Available in Daily Bonus",
                parse_mode="HTML",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=party_profile_keyboard()
            )

        elif call.data == "wallet":
            coins = get_user_coins(uid)
            bot.edit_message_text(
                f"YOUR WALLET\n\nBalance: {fmt_bal(uid, coins)}",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=back_only_markup()
            )

        elif call.data == "recharge":
            bot.edit_message_text(
                f"RECHARGE COINS\n\n"
                f"• 1M Coins = 100 Birr\n"
                f"• 2M Coins = 200 Birr\n"
                f"• 3M Coins = 300 Birr\n"
                f"• 4M Coins = 400 Birr\n"
                f"• 5M Coins = 500 Birr\n\n"
                f"CBE: {CBE_ACCOUNT} ({CBE_NAME})\n"
                f"Telebirr: {TELEBIRR_NUMBER}\n\n"
                f"Select a package below:",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=recharge_menu()
            )

        elif call.data.startswith("rc_") and call.data != "rc_submit_now":
            pkg_map = {
                "rc_1M_100": "1M Coins (100 Birr)",
                "rc_2M_200": "2M Coins (200 Birr)",
                "rc_3M_300": "3M Coins (300 Birr)",
                "rc_4M_400": "4M Coins (400 Birr)",
                "rc_5M_500": "5M Coins (500 Birr)",
            }
            pkg = pkg_map.get(call.data, "1M Coins (100 Birr)")
            recharge_state[uid] = {
                "package": pkg,
                "photo_id": None,
                "step": "awaiting_photo",
            }
            withdraw_state.pop(uid, None)

            bot.edit_message_text(
                f"Selected: {pkg}\n\n"
                f"CBE Account: {CBE_ACCOUNT}\n"
                f"Account Name: {CBE_NAME}\n"
                f"Telebirr: {TELEBIRR_NUMBER}\n\n"
                f"Please send your payment screenshot photo now.\n"
                f"Once you send photo, it will be submitted to Admin.",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=back_only_markup()
            )

        elif call.data == "rc_submit_now":
            st = recharge_state.get(uid)
            if not st or not st.get("photo_id"):
                bot.answer_callback_query(call.id, "Please send your screenshot photo first.")
                return

            pkg = st["package"]
            photo_id = st["photo_id"]
            recharge_state.pop(uid, None)

            caption = (
                f"NEW RECHARGE REQUEST\n\n"
                f"Name: {name} (@{username})\n"
                f"User ID: {uid}\n"
                f"Package: {pkg}"
            )
            try:
                bot.send_photo(ADMIN_ID, photo_id, caption=caption)
            except Exception as e:
                print(f"Error sending recharge photo to admin: {e}")

            bot.edit_message_text(
                "Submitted privately to Admin.",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=menu(uid)
            )

        elif call.data == "withdraw":
            bot.edit_message_text(
                f"WITHDRAW\n"
                f"Minimum withdraw: {MIN_WITHDRAW_COINS:,} Coins (1M)\n"
                f"Rate aligned with recharge (1M = 100 Birr)\n\n"
                f"Select your bank / payment method:",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=withdraw_menu()
            )

        elif call.data.startswith("wd_"):
            method_map = {
                "wd_abyssinia": "አቢሲኒያ ባንክ",
                "wd_cbe": "ኮሜርሻል ባንክ ኦፍ ኢትዮጵያ (CBE)",
                "wd_telebirr": "ቴሌብር (Telebirr)",
                "wd_binance": "ባይናንስ UID / USDT",
            }
            method = method_map.get(call.data, "Bank / Account")
            withdraw_state[uid] = {"method": method}
            recharge_state.pop(uid, None)

            bot.edit_message_text(
                f"Withdraw — {method}\n"
                f"Min: {MIN_WITHDRAW_COINS:,} Coins (1M)\n\n"
                f"Enter your Account/UID number, Full Name, and Coin amount, then send (Submit):",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=back_only_markup()
            )

        elif call.data == "profile":
            cur.execute("SELECT name, coins, diamonds, vip, vip_expires_at FROM users WHERE id=?", (uid,))
            row = cur.fetchone()
            p_name = row[0] if row else name
            coins = get_user_coins(uid)
            diamonds = get_user_diamonds(uid)
            vip_lvl, exp_at = get_active_vip(uid)
            badge_str = VIP_TIERS[vip_lvl]["badge"] if vip_lvl in VIP_TIERS else "None"
            days_left = max(0, (exp_at - int(time.time())) // ONE_DAY_SEC) if vip_lvl > 0 else 0
            bot.edit_message_text(
                f"YOUR PROFILE\n\n"
                f"Name: {p_name}\n"
                f"ID: {uid}\n"
                f"Coins: {fmt_bal(uid, coins)}\n"
                f"Diamonds: {fmt_diamonds(uid, diamonds)}\n"
                f"VIP Badge: {badge_str}\n"
                f"VIP Validity: {days_left} days left",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=back_only_markup()
            )

        elif call.data == "vip":
            lines = [
                "VIP CLUB (VIP 1 - VIP 8)",
                "• Duration: 30 days",
                "• Daily return: 30% of VIP coin cost\n",
            ]
            for lvl in range(1, 9):
                info = VIP_TIERS[lvl]
                daily_ret = int(round(info["cost"] * 0.30))
                lines.append(
                    f"{info['badge']} — Cost: {info['cost']:,} | Daily (30%): +{daily_ret:,}"
                )
            lines.append(f"\nCurrent VIP: {active_vip if active_vip else 'None'}")
            lines.append("Select a VIP tier below to buy:")

            bot.edit_message_text(
                "\n".join(lines),
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=vip_menu(active_vip)
            )

        elif call.data.startswith("buy_vip_"):
            try:
                lvl = int(call.data.replace("buy_vip_", ""))
            except ValueError:
                bot.answer_callback_query(call.id, "Invalid VIP tier.")
                return

            if lvl not in VIP_TIERS:
                bot.answer_callback_query(call.id, "Invalid VIP tier.")
                return

            info = VIP_TIERS[lvl]
            cost = info["cost"]
            badge = info["badge"]
            daily_ret = int(round(cost * 0.30))
            new_exp = int(time.time()) + THIRTY_DAYS_SEC

            if is_admin(uid):
                cur.execute(
                    "UPDATE users SET vip=?, vip_expires_at=? WHERE id=?",
                    (lvl, new_exp, uid)
                )
                db.commit()
                bot.answer_callback_query(call.id, f"{badge} activated (30 days)!")
                bot.edit_message_text(
                    f"{badge} Activated for 30 days (Admin)\n"
                    f"Daily Bonus (30%): +{daily_ret:,} Coins/day",
                    chat_id=uid,
                    message_id=call.message.message_id,
                    reply_markup=vip_menu(lvl)
                )
                return

            cur.execute("SELECT coins FROM users WHERE id=?", (uid,))
            row = cur.fetchone()
            user_coins = row[0] if row else 1000

            if user_coins < cost:
                bot.answer_callback_query(
                    call.id,
                    f"Need {cost:,} Coins (Balance: {user_coins:,}).",
                    show_alert=True
                )
                return

            cur.execute(
                "UPDATE users SET coins = coins - ?, vip = ?, vip_expires_at = ? WHERE id=?",
                (cost, lvl, new_exp, uid)
            )
            db.commit()

            cur.execute("SELECT coins FROM users WHERE id=?", (uid,))
            rem_coins = cur.fetchone()[0]
            bot.answer_callback_query(call.id, f"{badge} activated for 30 days!")
            bot.edit_message_text(
                f"Purchased {badge} (Valid for 30 days)\n"
                f"Daily Bonus (30%): +{daily_ret:,} Coins every 24h\n"
                f"Remaining Balance: {rem_coins:,} Coins",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=vip_menu(lvl)
            )

        elif call.data == "bonus":
            now = int(time.time())
            cur.execute("SELECT last_bonus_at FROM users WHERE id=?", (uid,))
            row = cur.fetchone()
            last_bonus = row[0] if row and row[0] else 0

            if not is_admin(uid) and last_bonus > 0 and (now - last_bonus) < ONE_DAY_SEC:
                rem_hours = max(1, (ONE_DAY_SEC - (now - last_bonus)) // 3600)
                bot.answer_callback_query(
                    call.id,
                    f"Daily bonus already claimed. Try in ~{rem_hours}h.",
                    show_alert=True
                )
                return

            if active_vip in VIP_TIERS:
                vip_cost = VIP_TIERS[active_vip]["cost"]
                reward = int(round(vip_cost * 0.30))
                reason = f"VIP {active_vip} Daily 30% Return"
            else:
                reward = 100
                reason = "Standard Daily Bonus"

            if not is_admin(uid):
                cur.execute(
                    "UPDATE users SET coins = coins + ?, last_bonus_at = ? WHERE id=?",
                    (reward, now, uid)
                )
                db.commit()
            else:
                cur.execute("UPDATE users SET last_bonus_at = ? WHERE id=?", (now, uid))
                db.commit()

            new_bal = get_user_coins(uid)
            bot.answer_callback_query(call.id, f"+{reward:,} Coins!")
            bot.edit_message_text(
                f"DAILY BONUS\n\n"
                f"Type: {reason}\n"
                f"Received: +{reward:,} Coins\n"
                f"Balance: {fmt_bal(uid, new_bal)}",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=back_only_markup()
            )

        elif call.data == "top":
            cur.execute("SELECT name, coins, vip FROM users ORDER BY coins DESC LIMIT 10")
            rows = cur.fetchall()
            text = "TOP PLAYERS\n\n"
            for i, row in enumerate(rows, 1):
                v_lvl = row[2] or 0
                v_tag = f" [{VIP_TIERS[v_lvl]['badge']}]" if v_lvl in VIP_TIERS else ""
                text += f"{i}. {row[0]}{v_tag} — {row[1]:,} Coins\n"
            bot.edit_message_text(
                text,
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=back_only_markup()
            )

        elif call.data == "support":
            bot.edit_message_text(
                "Support: Contact Admin for assistance.",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=back_only_markup()
            )

        elif call.data == "admin_send" and is_admin(uid):
            admin_state[uid] = {"step": "awaiting_uid"}
            bot.edit_message_text(
                "Send Coins\n\nEnter User ID:",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=back_only_markup()
            )

        elif call.data == "adm_submit_send" and is_admin(uid):
            st = admin_state.get(uid)
            if not st or st.get("step") != "confirm_send":
                bot.answer_callback_query(call.id, "No pending transfer.")
                return

            target_uid = st["target_uid"]
            amt = st["amount"]
            admin_state.pop(uid, None)

            new_bal = add_coins_silently(target_uid, amt)
            bot.edit_message_text(
                f"Sent {amt:,} coins to {target_uid}.\nNew balance: {new_bal:,}",
                chat_id=uid,
                message_id=call.message.message_id,
                reply_markup=menu(uid)
            )

        bot.answer_callback_query(call.id)
    except Exception as e:
        print(f"Error in callback: {e}")


@bot.message_handler(content_types=["photo"])
def handle_photo(message):
    try:
        uid = message.from_user.id
        name = message.from_user.first_name or "Player"
        username = message.from_user.username or "no_username"

        st = recharge_state.get(uid)
        if st and st.get("step") == "awaiting_photo":
            pkg = st.get("package", "Recharge")
            photo_id = message.photo[-1].file_id
            st["photo_id"] = photo_id
            st["step"] = "confirm_submit"

            caption = (
                f"NEW RECHARGE REQUEST\n\n"
                f"Name: {name} (@{username})\n"
                f"User ID: {uid}\n"
                f"Package: {pkg}"
            )
            try:
                bot.send_photo(ADMIN_ID, photo_id, caption=caption)
            except Exception as e:
                print(f"Error sending photo to admin: {e}")

            recharge_state.pop(uid, None)
            bot.send_message(
                uid,
                "Photo received and submitted privately to Admin.",
                reply_markup=recharge_submit_markup()
            )
    except Exception as e:
        print(f"Error in handle_photo: {e}")


@bot.message_handler(func=lambda m: True)
def handle_text(message):
    try:
        uid = message.from_user.id
        name = message.from_user.first_name or "Player"
        username = message.from_user.username or "no_username"
        txt = (message.text or "").strip()

        if is_admin(uid) and uid in admin_state:
            st = admin_state[uid]
            if st.get("step") == "awaiting_uid":
                if not txt.isdigit():
                    bot.send_message(uid, "Enter a valid numeric User ID:", reply_markup=back_only_markup())
                    return
                st["target_uid"] = int(txt)
                st["step"] = "awaiting_amount"
                bot.send_message(
                    uid,
                    f"User ID: {st['target_uid']}\nEnter coin amount (e.g. 1000000 or 1M or 100K):",
                    reply_markup=back_only_markup()
                )
                return

            if st.get("step") == "awaiting_amount":
                amt = parse_coin_amount(txt)
                if not amt:
                    bot.send_message(uid, "Enter a valid coin amount (e.g. 1M or 1000000):", reply_markup=back_only_markup())
                    return
                st["amount"] = amt
                st["step"] = "confirm_send"
                bot.send_message(
                    uid,
                    f"Ready to send:\nUser ID: {st['target_uid']}\nCoins: {amt:,}",
                    reply_markup=admin_confirm_markup()
                )
                return

        wd = withdraw_state.get(uid)
        if wd:
            method = wd.get("method", "Unknown")
            withdraw_state.pop(uid, None)

            wd_msg = (
                f"NEW WITHDRAW REQUEST\n\n"
                f"Name: {name} (@{username})\n"
                f"User ID: {uid}\n"
                f"Method: {method}\n"
                f"Details: {txt}"
            )
            try:
                bot.send_message(ADMIN_ID, wd_msg)
            except Exception as e:
                print(f"Error sending withdraw to admin: {e}")

            bot.send_message(
                uid,
                "Withdrawal request submitted privately to Admin.",
                reply_markup=menu(uid)
            )
            return
    except Exception as e:
        print(f"Error in handle_text: {e}")


print("ETHIO CASINO BOT STARTED!")
bot.infinity_polling(skip_pending=True)
