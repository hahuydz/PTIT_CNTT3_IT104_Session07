"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let postIdCounter = 1;
let commentIdCounter = 1;
class Comment {
    id;
    userId;
    content;
    replies;
    constructor(userId, content) {
        this.id = commentIdCounter++;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }
    addReply(reply) {
        this.replies.push(reply);
    }
}
class Post {
    id;
    likes;
    comments;
    userId;
    content;
    constructor(userId, content) {
        this.id = postIdCounter++;
        this.likes = [];
        this.comments = [];
        this.userId = userId;
        this.content = content;
    }
    addLike(userId) {
        if (!this.likes.includes(userId)) {
            this.likes.push(userId);
        }
    }
    addComment(comment) {
        this.comments.push(comment);
    }
}
class User {
    id;
    posts;
    followers;
    constructor(id) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }
    createPost(content) {
        const post = new Post(this.id, content);
        this.posts.push(post);
        return post;
    }
    comment(post, commentContent) {
        const newComment = new Comment(this.id, commentContent);
        post.addComment(newComment);
    }
    follow(user) {
        if (!this.followers.includes(user) && user.id !== this.id) {
            this.followers.push(user);
        }
    }
    likePost(post) {
        post.addLike(this.id);
    }
    viewFeed() {
        console.log(`--- News Feed của User ${this.id} ---`);
        this.followers.forEach(user => {
            user.posts.forEach(post => {
                console.log(`User ${post.userId} đăng: "${post.content}" | Likes: ${post.likes.length}`);
            });
        });
    }
}
// =================== Test ===================
const user1 = new User(1);
const user2 = new User(2);
const user3 = new User(3);
// User 1 theo dõi User 2 và User 3
user1.follow(user2);
user1.follow(user3);
// User 2 tạo bài đăng
const postA = user2.createPost("Hôm nay trời đẹp quá!");
const postB = user3.createPost("TypeScript thật là thú vị!");
// User 1 thích và bình luận vào bài của User 2
user1.likePost(postA);
user1.comment(postA, "Chuẩn rồi!");
// Xem news feed của User 1
user1.viewFeed();
//# sourceMappingURL=bai9.js.map