const express = require('express');
const User = require('./user.model');
const generateToken = require('../middleware/generateToken');
// const verifyToken = require('../middleware/verifyToken');
const router = express.Router();



// Register
router.post('/register', async(req, res) => {
    try {
        const { username, email, password } = req.body
            // console.log(req.body)
        const user = new User({ email, username, password });
        await user.save();
        res.status(201).send({ message: "User registered successfully" })
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).send({ error: "Something went wrong during registration." });

    }
})

// // login user
router.post('/login', async(req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).send({ message: "User not found" })
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).send({ message: "password not match" })
        }
        const token = await generateToken(user._id);
        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            samsite: 'None'

        })

        res.status(200).send({
            message: "Logged is successfully",
            token,
            user: {
                _id: user._id,
                email: user.email,
                username: user.username,
                role: user.role,
                profileImage: user.profileImage,
                bio: user.bio,
                profession: user.profession
            }
        })
    } catch (error) {
        console.error("Error logged in user", error);
        res.status(500).send({ message: "Error logged inuser" })
    }

})


// logout user
router.post('/logout', (req, res) => {
    res.clearCookie('token');
    res.status(200).send({ message: ' Logged out successfully ' })

})


// delete user
router.delete('/users/:id', async(req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).send({ message: 'user not found' })
        }
        res.status(200).send({ message: 'user deleted successfully' })
    } catch (error) {
        console.error("Error deleting in user", error);
        res.status(500).send({ message: "Error logged inuser" })
    }
})

// get all users
router.get('/users', async(req, res) => {
    try {
        const users = await User.find({}, 'id email role').sort({ createdAt: -1 });
        res.status(200).send(users)
    } catch (error) {
        console.error("Eroor fecting users", error);
        res.status(500).send({ message: "Error fecting user" })

    }

})


// update user role
router.put('/users/:id', async(req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;
        const user = await User.findByIdAndUpdate(id, { role }, { new: true });
        if (!user) {
            return res.status(404).send({ message: 'user not found' })
        }
        res.status(200).send({ message: 'User role updated successfully' })
    } catch (error) {
        console.error("Eroor updating user role", error);
        res.status(500).send({ message: "Error updating user role" })

    }
})

// edit or update profile
router.patch('/edit-profile', async(req, res) => {
    try {
        const { userId, username, profileImage, bio, profession } = req.body;
        if (!userId) {
            return res.status(404).send({ message: 'user Id is required' })
        }
        const user = await User.findById(userId);
        // console.log(user)
        if (!user) {
            return res.status(404).send({ message: 'user not found' })
        }
        // update profile
        if (username !== undefined) user.username = username;
        if (profileImage !== undefined) user.profileImage = profileImage;
        if (bio !== undefined) user.bio = bio;
        if (profession !== undefined) user.profession = profession;

        await user.save();
        res.status(200).send({
            message: 'profile updated successfully',
            user: {
                _id: user._id,
                email: user.email,
                username: user.username,
                role: user.role,
                profileImage: user.profileImage,
                bio: user.bio,
                profession: user.profession
            }
        })

    } catch (error) {
        console.error("Eroor updating user profile", error);
        res.status(500).send({ message: "Error updating user profile" })
    }
})


module.exports = router;