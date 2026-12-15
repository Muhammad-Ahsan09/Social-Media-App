const dotenv = require("dotenv")
dotenv.config()

const express = require("express")
const { signup, login, logout } = require("./controllers/auth-controllers")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const { uploadPost, getPosts, likePost, getLikedPosts, unlikePost, getPost, getUserPosts, deletePost } = require("./controllers/posts-contoller")
const multer = require("multer")
const path = require("path")
const { getUserData, getFriendSuggestions, isSignedIn, updateProfileImage, sendFollowRequest, getFriendRequests, acceptFriendRequest, getFriends, unfriendUser, checkSentFriendRequest } = require("./controllers/user-controllers")
const {getChat, sendMessage} = require("./controllers/chat-controllers")
const { getSearchResults } = require("./controllers/search-controllers")
const { postComment, getComments } = require("./controllers/comment-controllers")
const {app, server} = require("./socket/socket")
const { default: authRouter } = require("./routes/auth-routes")
const { default: postsRouter } = require("./routes/posts-routes")
const { default: momentsRouter } = require("./routes/moments-routes")
const { journeyRouter } = require("./routes/journey-routes")
const { default: authMiddleware } = require("./middlewares/authmiddleware")
const sceneRouter = require("./routes/scenes-router")




const storage = multer.memoryStorage()

const upload = multer({storage})

app.use(cors({
    origin: ["https://social-media-app-d66c.vercel.app",
        "http://localhost:5173"
    ], 

    credentials: true
}))

app.use(express.json())
app.use(cookieParser())
app.use(express.static("public"))


app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Solace API | Server Status</title>
    </head>

    <body style="
      margin: 0;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #f1f5f3;
      font-family: Arial, sans-serif;
      color: #294c46;
    ">

      <div style="
        text-align: center;
        background: white;
        padding: 45px 60px;
        border-radius: 16px;
        box-shadow: 0 8px 30px rgba(0,0,0,0.06);
        max-width: 400px;
      ">

        <div style="
          display: inline-block;
          background: #e4f7ed;
          color: #16834a;
          padding: 8px 16px;
          border-radius: 30px;
          font-size: 13px;
          font-weight: bold;
          margin-bottom: 20px;
        ">
          ● SERVER ONLINE
        </div>

        <h1 style="
          margin: 0 0 12px;
          font-size: 32px;
        ">
          Solace BACKEND
        </h1>

        <p style="
          color: #64748b;
          font-size: 15px;
          line-height: 1.6;
          margin: 0;
        ">
          Your backend server is up and running.
          All systems are ready to handle requests.
        </p>

        <div style="
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #edf0ee;
          font-size: 12px;
          color: #94a3b8;
        ">
          Powered by Node.js & Express
        </div>

      </div>

    </body>
    </html>
  `);
});


app.use("/api/auth", authRouter)
app.use("/api/posts", postsRouter)
app.use("/api/moments", momentsRouter)
app.use("/api/journeys", journeyRouter)
app.use("/api/scenes", sceneRouter)




app.get("/api/users/:userid", getUserData)
app.get("/api/issignedin", isSignedIn)

app.get("/api/friendsuggestions/:userid", getFriendSuggestions)

app.post("/api/friend_requests/:sender_id/:reciever_id", sendFollowRequest)

app.get("/api/userposts/:userid", getUserPosts)



app.patch("/api/friend_request/:sender_id/:reciever_id", acceptFriendRequest)
app.delete("/api/friends/:user1_id/:user2_id", unfriendUser)

app.get("/api/friend_requests/:userid", getFriendRequests)

app.get("/api/friends/:userid", getFriends)
app.get("/api/sent_friend_request/:senderid/:recieverid", checkSentFriendRequest)

app.get("/api/chats/:friend_id/:current_user_id", getChat)
app.post("/api/chats/:friend_id", sendMessage)
app.post("/api/comments/:user_id/:post_id", postComment)
app.get("/api/comments/:post_id", getComments)


app.get("/api/liked_posts/:userid", getLikedPosts)

app.get("/api/search/:search_query", getSearchResults)

app.patch("/api/profile_image/:userid", upload.single("profileImage") ,updateProfileImage)
// upload.single("profileImage"), 

const PORT = process.env.PORT || 8000

server.listen(PORT,  () => {
    console.log("sever started at port " + PORT)
})