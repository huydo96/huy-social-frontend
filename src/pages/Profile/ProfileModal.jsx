import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Avatar, IconButton, TextField } from '@mui/material';
import { useDispatch } from 'react-redux';
import { Formik, useFormik } from 'formik';
import CloseIcon from '@mui/icons-material/Close';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function BasicModal({open, handleClose}) {
  const dispatch = useDispatch();

  const handleSubmit = (values)=>{
    console.log("values ", values)
  }

  const formik = useFormik({
    initialValues:{
        firstName:"",
        lastName:""
    },
    onSubmit:(values)=>{
        console.log("values ",values)
        dispatch(useProfileAction(values))
    }
  })

  return (
    <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <form onSubmit={formik.handleSubmit}>
            <div className='flex items-center justify-between'>
                <div className='flex items-center space-x-3'>
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                    <p>Edit Profile</p>
                </div>
                <Button type='submit'>Save</Button>
            </div>
            <div>
                <div className='h-[15rem]'>
                    <img className='w-full h-full rounded-t-md' 
                        src="https://cdn.pixabay.com/photo/2022/10/18/06/57/cat-7529439_1280.jpg" alt="" 
                    />
                </div>
                <div className='pl-5'>
                    <Avatar className='transform -translate-y-24'
                        sx={{width: "10rem", height: "10rem"}}
                        src="https://cdn.pixabay.com/photo/2025/03/04/06/03/bird-9445431_1280.jpg"
                    />
                </div>
            </div>
            <div className='space-y-3'>
                <TextField fullWidth
                id='firstName'
                name='firstName'
                label='firstName'
                value={formik.values.firstName}
                onChange={formik.handleChange} />
                <TextField
                id='lastName'
                name='lastName'
                label='lastName'
                value={formik.values.lastName}
                onChange={formik.handleChange} />
            </div>
          </form>
        </Box>
      </Modal>
    </div>
  );
}
