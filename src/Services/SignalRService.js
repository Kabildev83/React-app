import * as signalR from "@microsoft/signalr";

class SignalRService {
  constructor() {
    this.connection = null;
    this.messageHandlers = [];
  }

  startConnection = async () => {

    // clear old handlers to prevent duplicates
    this.messageHandlers = [];

    this.connection = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:7115/chatHub")
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    this.connection.on("ReceiveTelegramMessage", (user, message) => {
      this.messageHandlers.forEach(handler => {
        handler({ user, message });
      });
    });

    try {
      await this.connection.start();
      console.log("SignalR connected");
    } catch (err) {
      console.error("SignalR connection failed:", err);
    }
  };

  onMessage = (callback) => {
    this.messageHandlers.push(callback);
  };

  stopConnection = async () => {
    if (this.connection) {
      await this.connection.stop();
      this.connection = null;
    }
  };

  sendMessage = async (user,message) => {
    if(this.connection)
      await this.connection.invoke("SendMessage",user, message);
  }
}

export default new SignalRService();