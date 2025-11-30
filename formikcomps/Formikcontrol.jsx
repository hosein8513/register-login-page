import React from 'react';
import Input from './Input';
import Radio from './Radio';
import Date from './Date';
import File from './File'
const Formikcontrol = (props) => {
    switch(props.control){
    case "input":
        return (
        <div className='flex flex-col justify-center items-center w-full'>
        <Input {...props}/>
        </div>)
        case "radio":
          return (
        <div className='flex justify-center items-center w-full'>
        <Radio {...props}/>
        </div>)
        case "date":
           return (
        <div className='flex justify-center items-center w-full'>
        <Date {...props}/>
        </div>)
        case "file":
          return(
           <div className='flex justify-center items-center w-full'>
        <File {...props}/>
        </div>)
        default:
          return null
  }
};

export default Formikcontrol;