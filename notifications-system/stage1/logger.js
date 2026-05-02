const axios = require("axios");

async function Log(stack, level, pkg, message, token) {
  try {
    await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack: stack,
        level: level,
        package: pkg,
        message: message
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      }
    );
  } catch (err) {
    console.error("Logging failed:", err.response?.data || err.message);
  }
}

module.exports = Log;