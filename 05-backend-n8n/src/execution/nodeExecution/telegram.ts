import { pool } from "../../config/dbConfig.js";
import TelegramBot from "node-telegram-bot-api";

// send the input of this node to the user
interface Input {
  incomingMap: Map<string, any>;
  output: Record<string, any>;
  node: any;
}

export const telegramMessage = async ({ incomingMap, output, node }: Input) => {
  const credId = node.data.credentialId;
  if (!credId) {
    return "credentialId is missing";
  }

  try {
    const parents = incomingMap.get(node.id) || [];
    if (parents.length === 0) {
      return "no message found";
    }

    let messages = parents.map((p: string) => output.get(p)).join(" ");
    if (messages.length === 0) {
      return "can't send empty message";
    }

    const { rows } = await pool.query(
      `SELECT * FROM credential_schema.credential WHERE id = $1`,
      [credId]
    );

    if (rows.length === 0) {
      console.log("credentials not found");
      return "credentials not found";
    }

    const token = rows[0].data.accessToken;
    const chatId = rows[0].data.chatId;
    const bot = new TelegramBot(token);

    await bot.sendMessage(chatId, messages.trim());

    return `Telegram message sent successfully: ${messages}`;
  } catch (error) {
    console.error(
      "error sending telegram message due to invalid credentials",
      error
    );
    return "invalid credentials for sending message or message not found";
  }
};
