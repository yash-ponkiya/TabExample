import React, { createContext, useState } from 'react';

export const UserContext = createContext<any>(null);

const UserProvider = ({ children }: any) => {
  const [name, setName] = useState('Yash');
  const [email, setEmail] = useState();
  const [phone, setPhone] = useState();
  const [place, setPlace] = useState();
  const user = {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    place,
    setPlace
  };

  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
