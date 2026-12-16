const { pool } = require("../database")

const getSearchResults = async (req, res) => {
    try {
        const { search_query } = req.params;

        const [posts] = await pool.query(`
            SELECT 
                posts.id, 
                posts.user_id, 
                posts.description, 
                posts.imageUrl, 
                posts.likes, 
                posts.resource_type,
                users.profile_pic_url, 
                users.full_name 
            FROM posts 
            JOIN users ON posts.user_id = users.id 
            WHERE LOWER(posts.description) LIKE LOWER(?);
        `, [`%${search_query}%`]);

        const [users] = await pool.query(`
            SELECT * FROM users 
            WHERE LOWER(full_name) LIKE LOWER(?);
        `, [`%${search_query}%`]);

        res.json([posts, users]);

    } catch (error) {
        console.log(error.message);
        res.status(500).json({ error: error.message });
    }
};

module.exports = {getSearchResults}