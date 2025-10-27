import React from 'react';
import QRCode from 'qrcode.react';

const QRCodeGenerator = (props) => {
  const value = props.encodeValue; // The value you want to encode
  const size = (props.size)?props.size:128;
  return (

      <QRCode value={value} size={size} fgColor="#000010" bgColor="#ffffff" />

  );
};

export default QRCodeGenerator;
