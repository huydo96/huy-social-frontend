import { Avatar } from "@mui/material";
import React from "react";

const StoryCircle = () => {
    return (
        <div>
            <div className="flex flex-col items-center p-5 rounded-b-md">
                <Avatar
                    sx={{ width: "5rem", height: "5rem" }}
                    src="https://cdn.pixabay.com/photo/2025/07/21/18/26/mountain-9726891_1280.jpg"
                    className="flex flex-col items-center mr-4 cursor-pointer"
                >
                </Avatar>
                <p>codewith...</p>
            </div>
        </div>
    );
}

export default StoryCircle;