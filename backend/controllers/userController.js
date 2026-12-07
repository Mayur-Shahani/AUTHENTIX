const User = require("../models/User");

const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Failed to get profile" });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch users" });
    }
};

const updateUser = async (req, res) => {
    try {
        const { fullName, email, role } = req.body;

        if (role && !["Admin", "User"].includes(role)) {
            return res.status(400).json({ message: "Invalid role" });
        }
        const isAdmin = req.user.role === "Admin";
        const isOwner = req.user.id === req.params.id;

        if (!isAdmin && !isOwner) {
            return res.status(403).json({ message: "Access denied" });
        }

        if (role && !isAdmin) {
            return res.status(403).json({ message: "Only Admin can change roles" });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (email) {
            const existingUser = await User.findOne({
                email: email.toLowerCase(),
                _id: { $ne: user._id }
            });

            if (existingUser) {
                return res.status(409).json({ message: "Email already in use" });
            }

            user.email = email.toLowerCase();
        }

        if (fullName) user.fullName = fullName;
        if (role && isAdmin) user.role = role;

        await user.save();

        res.status(200).json({
            message: "User updated successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Failed to update user" });
    }
};

const deleteUser = async (req, res) => {
    try {
        if (req.user.id === req.params.id) {
            return res.status(400).json({ message: "You cannot delete your own account here" });
        }

        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete user" });
    }
};

module.exports = { getProfile, getAllUsers, updateUser, deleteUser };

