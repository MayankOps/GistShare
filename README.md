## 🚀 Overview

**GistShare** is a lightweight web app for creating and sharing code snippets or notes. Create a paste without an account, choose how long it remains available, and share it using a generated link or a memorable custom URL.

Whether you want to share a quick fix or a short note, **GistShare** lets you focus on your content, not setup.

## ✨ Features

- 🚩 **Create & Share:** Save code snippets or notes and share them without signing up.
- 🔗 **Custom URLs:** Choose an optional URL slug, such as `my-project-notes`. Slugs are lowercased, spaces and punctuation become hyphens, and duplicate slugs are rejected. Leave the field blank for a generated ID.
- ⏳ **Paste Expiration:** Keep a paste indefinitely or let it expire after 10 minutes, 1 hour, or 1 day.
- 🔍 **Find a Paste:** Open a paste using its generated ID or custom URL slug.
- 📋 **Copy and Delete:** Copy the share link or paste contents, or delete a paste.
- 🎨 **Responsive Glass UI:** A responsive interface with animated pages for missing and expired pastes.
- ⚡ **Lightweight Stack:** Built with Node.js, Express, EJS, and MongoDB.

## 🗂 Project Structure

| Directory/File    | Description                                      |
|-------------------|------------------------------------------------|
| `models/`         | Database schemas and data models for Gists etc |
| `routes/`         | Express route handlers for API and UI routes   |
| `views/`          | EJS templates powering the frontend UI          |
| `public/`         | Static assets: CSS, JavaScript, images           |
| `server.js`       | Main Express server entry point                  |
| `.env`            | Configuration of environment variables           |
| `package.json`    | Project metadata, dependencies, and scripts       |

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (22.x, 24.x, or 26+)
- npm (comes with Node.js) or Yarn

### Installation Steps

```bash
# Clone the repository
git clone https://github.com/MayankOps/GistShare.git
cd GistShare

# Install dependencies
npm install

# Prepare environment variables
cp .env.example .env

# Edit .env to add your database URI and other settings

# Start the server
npm start
```

### Access

Open [http://localhost:3000](http://localhost:3000) in your browser and start sharing code snippets instantly!

## 🛠 Usage

### Creating a Paste

1. Enter your code or note in the paste editor.
2. Optionally enter a custom URL slug. For example, `My Project Notes` becomes `/paste/my-project-notes`. Slugs can be up to 60 characters; if left blank, GistShare generates an ID.
3. Choose whether the paste lasts forever, 10 minutes, 1 hour, or 1 day.
4. Click **Create paste**. The app opens the paste and displays its share link.

### Opening and Managing a Paste

- Enter a paste ID or custom URL slug in **Find your paste** to open it.
- Use **Copy share link** or **Copy contents** on the paste page to copy either value.
- Select **Delete paste** to remove a paste.
- If a link does not exist, GistShare displays a 404 page. Expired pastes display a separate expired page.

## 🖼️ Screenshots

<img src="https://github.com/user-attachments/assets/362e4271-4010-4560-bc4a-b48d57bd297b" alt="GistShare Homepage" style="max-width: 650px; width: 100%; display: block; margin-bottom: 15px;" />

<img src="https://github.com/user-attachments/assets/73231f75-c89c-4838-b39c-55bfefd95b0a" alt="Gist Creation Page" style="max-width: 650px; width: 100%; display: block;" />



## 💬 Frequently Asked Questions (FAQ)

**Q: Is GistShare free to use?**  
A: Yes! GistShare is fully open source and free under the MIT License.

**Q: Do I need an account to create or share snippets?**  
A: No account is required.

**Q: How do custom URLs work?**  
A: Enter a custom slug when creating a paste. It is converted to lowercase, with spaces and punctuation replaced by hyphens. If the slug is already in use, choose another one.

**Q: What happens when a paste expires?**  
A: Its link displays an expired-paste page, and the paste is no longer available.

**Q: How do I contribute?**  
A: Please read the [Contributing](#contributing) section below for guidelines on submitting feedback, bug fixes, and features.

## 👥 Contributing

Contributions are welcome and encouraged!  

- Fork this repository.  
- Create a feature branch: `git checkout -b feature/my-feature`  
- Commit your changes: `git commit -m 'Add some feature'`  
- Push to the branch: `git push origin feature/my-feature`  
- Open a pull request.

Please review the project’s best practices and code of conduct before submitting.

## 🧑‍💻 Author & Maintainer

**Maintainer:** [Mayank Patil](https://github.com/MayankOps)  
**Contact:** [‎contactmayank@aol.com]  
Connect on [LinkedIn](https://linkedin.com/in/mayankops)


Feel free to reach out for collaboration, feature requests, or just to say hi!

## 📜 License

This project is licensed under the **MIT License**. See the [LICENSE](./LICENSE) file for details.

## 🌟 Show Your Support!

If you find GistShare useful or inspiring:  
⭐ Star the repo!  
🗣 Share with your developer network!  
🍴 Fork to contribute your improvements!


  Simplicity. Speed. Collaboration.Share better with GistShare.
  
  Fork & Star &nbsp; | &nbsp; Run & Paste &nbsp; | &nbsp; Share & Shine!


