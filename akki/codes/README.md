# FeedConnect---food donation management system 🍲🤝🐾

**FeedConnect** is a comprehensive web platform designed to bridge the gap between food donors, NGOs, and animal welfare organizations. Our mission is to minimize food waste by ensuring surplus food reaches those who need it most, while seamlessly redirecting expired or unsellable food to animal feeders.

## 🚀 Features

- **Food Donation Management**: Donors can easily post surplus food, specifying the type of food, quantity, pickup location, and expiry time.
- **Time-Based Donation Flow**: 
  - **Fresh Food for NGOs**: Donated food is exclusively available to registered NGOs while it is still fresh and suitable for human consumption.
  - **Automated Re-routing**: Once the food's expiry time passes, the donation post is automatically transferred from the NGO feed to the Animal Feeder feed.
- **Real-Time Expiry Tracking**: Dynamic countdown timers display the exact time remaining before a donation expires.
- **User Authentication**: Secure login and registration for three distinct user roles: Donors, NGOs, and Animal Feeders.
- **Interactive Dashboards**: Dedicated interfaces for each role to manage donations, accept food, and view transaction history.

## 💻 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (with Mongoose ORM)

## ️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/feedconnect.git
   cd feedconnect
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file in the root directory and add your MongoDB connection string and port:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   ```

4. **Start the application:**
   ```bash
   npm start
   ```

5. **Access the platform:**
   Open your browser and navigate to `http://localhost:3000`

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the project, please fork the repository and submit a pull request with your changes.

## 📄 License

This project is licensed under the MIT License.
