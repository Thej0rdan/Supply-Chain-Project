import { Inngest } from "inngest";
import dbConnect from "./db";
import User from "@/models/User";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "SupplyChain-next" });

//Inngest Function to save user data to a database
export const saveUserData = inngest.createFunction(
    {
        id: "sync-user-from-clerk",
    },
    {event: "clerk/user.created"},
    async({event}) => {
        const {id, first_name, last_name, email_addresses, profile_image_url} = event.data;
        const userData = {
            _id: id,
            name: first_name + " " + last_name,
            email: email_addresses[0].email_address,
            imageUrl: profile_image_url || "",
        };
        await dbConnect();
        await User.create(userData);
    }
);

// Inngest Function to update user data in the database
export const updateUserData = inngest.createFunction(
    {
        id: "update-user-from-clerk",
    },
    {event: "clerk/user.updated"},
    async({event}) => {
        const {id, first_name, last_name, email_addresses, profile_image_url} = event.data;
        const userData = {
            name: first_name + " " + last_name,
            email: email_addresses[0].email_address,
            imageUrl: profile_image_url || "",
        };
        await dbConnect();
        await User.findByIdAndUpdate(id,userData);
    }
);

// Inngest Function to delete user data from the database
export const deleteUserData = inngest.createFunction(
    {
        id: "delete-user-from-clerk",
    },
    {event: "clerk/user.deleted"},
    async({event}) => {
        const {id} = event.data;
        await dbConnect();
        await User.findByIdAndDelete(id);
    }
);