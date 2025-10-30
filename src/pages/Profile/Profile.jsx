import { Avatar, Box, Button, Card, Tab, Tabs } from "@mui/material";
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import PostCard from "../../components/Post/PostCard";
import UserReelCard from "../../components/Reels/UserReelCard";
import { useSelector } from "react-redux";

const tabs = [
    {value: 'post', name: 'Post'},
    {value: 'reels', name: 'Reels'},
    {value: 'saved', name: 'Saved'},
    {value: 'repost', name: 'Repost'}
]
const posts = [1, 1, 1, 1];
const reels = [1, 1, 1, 1];
const savedPost = [1, 1, 1];
const Profile = () => {
    const { id } = useParams();
    const [open, setOpen] = useState(false);
    const handleOpenProfileModal = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const [value, setValue] = React.useState('post');
    const {auth} = useSelector(store=>store);
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    return (
        <Card className="my-10 w-[70%]">

            <div className="rounded-md">
                <div className="h-[15rem]">
                    <img
                        className="w-full h-full rounded-t-md"
                        src="https://cdn.pixabay.com/photo/2022/10/18/06/57/cat-7529439_1280.jpg" />
                </div>
            </div>
            <div className="px-5 flex justify-between items-start mt-5 h-[5rem]">
                <Avatar className="transform -translate-y-24" sx={{ width: "10rem", height: "10rem" }} src="https://cdn.pixabay.com/photo/2025/03/04/06/03/bird-9445431_1280.jpg" />
                {true ? <Button sx={{ borderRadius: "20px" }} variant="outlined">Edit Profile</Button> : <Button sx={{ borderRadius: "20px" }} variant="outlined">Follow</Button>}
            </div>
            <div className="p-5">
                <div>
                    <h1 className="py-1 font-bold text-xl">Code with huy</h1>
                    <p>@codewithhuy</p>
                </div>
                <div className="flex gap-2 items-center py-3">
                    <span>41 post</span>
                    <span>35 followers</span>
                    <span>5 followings</span>
                </div>
                <div>
                    <p>Lorem ipsum dolor sit amet consectetur</p>
                </div>
            </div>
            <section>
                <Box sx={{ width: '100%', borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        aria-label="wrapped label tabs example"
                    >
                        {tabs.map((item) => <Tab value={item.value} label={item.name} wrapped/>)}
                    </Tabs>
                </Box>
                <div className="flex justify-center">
                    {value === "post" ? (
                        <div className="space-y-5 w-[70%] my-10">
                            {posts.map((item) => (<div className="border border-slate-100 rounded-md">
                                <PostCard/>
                            </div>
                            ))}
                        </div>
                    ) : value==="reels" ? <div className="flex justify-center flex-wrap gap-2 my-10">
                            {reels.map((item)=><UserReelCard />)}
                        </div> :value==="reels"? <div className="flex justify-center flex-wrap gap-2 my-10">
                            {reels.map((item)=><UserReelCard />)}
                        </div>:value === "saved" ? (
                        <div className="space-y-5 w-[70%] my-10">
                            {savedPost.map((item) => (<div className="border border-slate-100 rounded-md">
                                <PostCard/>
                            </div>
                            ))}
                        </div>
                    )  : (
                        <div>Repost</div>
                    )}
                </div>
            </section>

        </Card>
    );
}

export default Profile;