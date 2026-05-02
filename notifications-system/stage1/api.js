const axios = require("axios");
const Log = require("./logger");

async function getNotifications(token) {
  try {
    await Log("backend", "info", "service", "Fetching notifications", token);

    const res = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    return res.data.notifications;

  } catch (err) {
    await Log("backend", "error", "api", "Failed to fetch notifications", token);
    throw err;
  }
}

module.exports = { getNotifications };