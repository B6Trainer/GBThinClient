import React, {useRef, useState, useEffect} from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import Button from '@mui/material/Button';
import { AVATAR_LIST } from './ElementsConstants';


import UploadFileIcon from '@mui/icons-material/UploadFile';
import { Avatar } from '@mui/material';


export default function StandardImageList(props) {

  const [avatar, setAvatar] = useState();


  const submitAvatar = () => {
    
		if(avatar){
	  	if(props?.selectAvatar){
        props.selectAvatar(avatar);
      }
    }

    if( props.closeFunction){
      props.closeFunction();
    }
		
	};

  return (

    <>
    
            <ImageList sx={{ width: 500, height: 450 }} cols={3} rowHeight={164}>
              {AVATAR_LIST.map((item) => (
                <ImageListItem key={item.img}>

                    {
                      (item.title === avatar)?
                      (
                        <Avatar
                          alt={item.title}
                          src={item.img}
                          onClick={() => setAvatar(item.title)}
                          sx={{
                            width: 150,
                            height: 150,
                            border: 3,
                            borderColor: 'primary.light',
                            borderStyle: 'dotted',
                            boxShadow: (theme) =>
                              `0px 0px 0px 4px ${theme.palette.background.paper} ,0px 0px 0px 6px ${theme.palette.primary[300]}`,
                          }}
                        />
                      )
                      :
                      (
                        <Avatar alt={item.title}
                              src={item.img}
                              onClick={() => setAvatar(item.title)}
                              sx={{
                                width: 120,
                                height: 120,
                                border: 2,
                                borderColor: 'primary.light',
                                borderStyle: 'dotted',                                                    
                                boxShadow: (theme) =>
                                  `0px 0px 0px 2px ${theme.palette.background.paper} ,0px 0px 0px 2px ${theme.palette.primary[100]}`,
                              }}
                        />

                      )

                    }



                </ImageListItem>
              ))}
            </ImageList>

    				<Button disableElevation variant="contained" onClick={submitAvatar}
								endIcon={<UploadFileIcon />}
								sx={{float: 'right',}}								
							>
								Select Avatar
							</Button>
    </>


  );
}

