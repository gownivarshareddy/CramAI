import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { getProfile } from "../services/authService";


const AuthContext = createContext();





export function AuthProvider({ children }) {



  const [user,setUser] = useState(()=>{


    try{


      const savedUser =
        localStorage.getItem("user");



      return savedUser
        ? JSON.parse(savedUser)
        : null;



    }
    catch(error){


      console.error(
        "User storage error:",
        error
      );


      localStorage.removeItem("user");


      return null;


    }


  });







  const [loading,setLoading] =
    useState(true);








  useEffect(()=>{


    const verifyUser = async()=>{


      const token =
        localStorage.getItem("token");



      if(!token){


        setLoading(false);

        return;


      }







      try{


        const response =
          await getProfile();



        if(response.success){


          setUser(
            response.user
          );



          localStorage.setItem(

            "user",

            JSON.stringify(response.user)

          );


        }



      }
      catch(error){



        console.error(
          "Authentication failed:",
          error
        );



        localStorage.removeItem(
          "token"
        );


        localStorage.removeItem(
          "user"
        );


        setUser(null);



      }
      finally{


        setLoading(false);


      }


    };



    verifyUser();



  },[]);









  const login = (
    userData,
    token
  )=>{



    localStorage.setItem(
      "token",
      token
    );



    localStorage.setItem(

      "user",

      JSON.stringify(userData)

    );



    setUser(
      userData
    );



  };









  const logout = ()=>{



    localStorage.removeItem(
      "token"
    );


    localStorage.removeItem(
      "user"
    );


    localStorage.removeItem(
      "studyData"
    );



    setUser(null);



  };









  return (

    <AuthContext.Provider

      value={{

        user,

        setUser,


        login,


        logout,


        loading,


      }}

    >

      {children}

    </AuthContext.Provider>


  );


}









export function useAuth(){



  const context =
    useContext(
      AuthContext
    );



  if(!context){


    throw new Error(
      "useAuth must be used inside AuthProvider"
    );


  }



  return context;



}